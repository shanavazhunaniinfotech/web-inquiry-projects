--!strict
-- Runs each player's story on the server and saves it.
local DataStoreService = game:GetService("DataStoreService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Shared = ReplicatedStorage:WaitForChild("Shared")
local Story = require(Shared:WaitForChild("Story")) :: any
local Engine = require(Shared:WaitForChild("StoryEngine")) :: any

local TALK_DISTANCE = 18 -- a little more than the prompt distance, to allow for lag
local STORE_NAME = "TenPastNine_v1"

local act = Instance.new("RemoteEvent")
act.Name = "Act"
act.Parent = ReplicatedStorage
local show = Instance.new("RemoteEvent")
show.Name = "Show"
show.Parent = ReplicatedStorage

type Session = {
	state: any, -- the story as it is now
	saved: any, -- the story after the last finished conversation. This is what gets saved.
	lastEvening: any?, -- used by "Replay the last evening"
	talk: any?,
	canSave: boolean,
	lastAct: number,
}
local sessions: { [Player]: Session } = {}

local function copy(value: any): any
	if type(value) ~= "table" then
		return value
	end
	local result = {}
	for key, item in value do
		result[key] = copy(item)
	end
	return result
end

local store: DataStore? = nil
do
	local ok, result = pcall(function()
		return DataStoreService:GetDataStore(STORE_NAME)
	end)
	if ok then
		store = result
	else
		warn("Saving is off. Publish the place and allow Studio access to API services to test it.", result)
	end
end

local function load(player: Player): (any?, boolean)
	local current = store
	if not current then
		return nil, false
	end
	for attempt = 1, 3 do
		local ok, result = pcall(function()
			return current:GetAsync("player_" .. player.UserId)
		end)
		if ok then
			return result, true
		end
		warn("Could not load progress, try " .. attempt, result)
		task.wait(attempt)
	end
	return nil, false -- never save over progress we failed to read
end

local function save(player: Player)
	local session = sessions[player]
	local current = store
	if not session or not session.canSave or not current then
		return
	end
	local data = { state = copy(session.saved), lastEvening = copy(session.lastEvening) }
	local ok, result = pcall(function()
		current:SetAsync("player_" .. player.UserId, data, { player.UserId })
	end)
	if not ok then
		warn("Could not save progress for " .. player.Name, result)
	end
end

local function usable(data: any): boolean
	return type(data) == "table"
		and type(data.state) == "table"
		and data.state.version == Engine.VERSION
		and Story.SCENES[data.state.scene] ~= nil
end

local function moveToScene(player: Player, session: Session)
	local character = player.Character
	if character then
		local at = Story.SCENES[session.state.scene].spawn
		character:PivotTo(CFrame.new(at[1], 4, at[2]) * CFrame.Angles(0, math.rad(at[3] + 180), 0))
	end
end

local function sendState(player: Player, newScene: boolean)
	local session = sessions[player]
	if session then
		show:FireClient(player, { kind = "state", state = session.state, newScene = newScene })
	end
end

local function enterScene(player: Player, session: Session)
	if session.state.scene == "ninten" and session.state.step == 1 then
		session.lastEvening = copy(session.state)
	end
	moveToScene(player, session)
	sendState(player, true)
end

local function step(player: Player, session: Session)
	local found = Engine.next(Story, session.state, session.talk)
	if found.kind == "choices" then
		local list = {}
		for index, choice in found.choices do
			list[index] = { text = string.gsub(choice.t, "{name}", function()
				return session.state.name
			end), open = choice.open, why = choice.why }
		end
		show:FireClient(player, { kind = "choices", choices = list })
	elseif found.kind == "done" then
		session.talk = nil
		session.saved = copy(session.state)
		show:FireClient(player, found)
		if found.newScene then
			enterScene(player, session)
			task.spawn(save, player)
		else
			sendState(player, false)
		end
	elseif found.kind == "ending" then
		local endings = copy(session.state.endings)
		session.talk = nil
		session.saved = Engine.newGame(Story, session.state.name, endings)
		if session.lastEvening then
			session.lastEvening.endings = copy(endings)
		end
		show:FireClient(player, { kind = "ending", ending = found.ending, endings = endings })
		task.spawn(save, player)
	else
		show:FireClient(player, found)
	end
end

local function isNear(player: Player, session: Session, id: string): boolean
	local character = player.Character
	local root = character and character:FindFirstChild("HumanoidRootPart")
	local prop = Story.PROPS[id]
	local at = if prop then prop.at else Engine.peopleIn(Story, session.state)[id]
	if not root or not root:IsA("BasePart") or not at then
		return false
	end
	return (Vector2.new(root.Position.X, root.Position.Z) - Vector2.new(at[1], at[2])).Magnitude <= TALK_DISTANCE
end

act.OnServerEvent:Connect(function(player: Player, what: any, value: any)
	local session = sessions[player]
	if not session or type(what) ~= "string" then
		return
	end
	local now = os.clock()
	if now - session.lastAct < 0.08 then
		return
	end
	session.lastAct = now

	if what == "talk" and type(value) == "string" and not session.talk and not session.state.ending then
		if isNear(player, session, value) then
			session.talk = Engine.open(Story, session.state, value)
			if session.talk then
				show:FireClient(player, { kind = "open", with = value })
				step(player, session)
			end
		end
	elseif what == "next" and session.talk and not session.talk.waiting then
		step(player, session)
	elseif what == "choose" and type(value) == "number" and session.talk then
		local changes = Engine.choose(session.state, session.talk, value)
		if changes then
			show:FireClient(player, { kind = "trust", changes = changes })
			step(player, session)
		end
	elseif what == "again" and session.state.ending then
		local evening = session.lastEvening
		session.state = if evening then copy(evening) else copy(session.saved)
		session.saved = copy(session.state)
		enterScene(player, session)
	elseif what == "fresh" and session.state.ending then
		session.state = copy(session.saved)
		enterScene(player, session)
	elseif what == "ready" and not session.talk then
		moveToScene(player, session)
		sendState(player, true)
	end
end)

local function join(player: Player)
	local data, canSave = load(player)
	if player.Parent ~= Players then
		return -- left while loading
	end
	local fine = usable(data)
	local state = if fine then (data :: any).state else Engine.newGame(Story, player.DisplayName)
	state.name = player.DisplayName
	sessions[player] = {
		state = state,
		saved = copy(state),
		lastEvening = if fine then (data :: any).lastEvening else nil,
		talk = nil,
		canSave = canSave,
		lastAct = 0,
	}
	player.CharacterAdded:Connect(function()
		task.wait(0.2)
		local session = sessions[player]
		if session then
			moveToScene(player, session)
		end
	end)
	show:FireClient(player, { kind = "loaded" })
end

Players.PlayerAdded:Connect(join)
for _, player in Players:GetPlayers() do
	task.spawn(join, player)
end
Players.PlayerRemoving:Connect(function(player)
	save(player)
	sessions[player] = nil
end)
game:BindToClose(function()
	local waiting = 0
	for player in sessions do
		waiting += 1
		task.spawn(function()
			save(player)
			waiting -= 1
		end)
	end
	local start = os.clock()
	while waiting > 0 and os.clock() - start < 20 do
		task.wait(0.1)
	end
end)
