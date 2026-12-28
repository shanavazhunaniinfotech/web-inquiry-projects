--!strict
-- Shows the story to one player: people, light, talking, choices and goals.
-- People are made on each player's own screen, because two players can be on different days.
local Lighting = game:GetService("Lighting")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local Workspace = game:GetService("Workspace")

local player = Players.LocalPlayer
local Shared = ReplicatedStorage:WaitForChild("Shared")
local Story = require(Shared:WaitForChild("Story")) :: any
local Engine = require(Shared:WaitForChild("StoryEngine")) :: any
local act = ReplicatedStorage:WaitForChild("Act") :: RemoteEvent
local show = ReplicatedStorage:WaitForChild("Show") :: RemoteEvent
local town = Workspace:WaitForChild("Town")

local INK = Color3.fromHex("16242d")
local CREAM = Color3.fromHex("fff8e6")
local YELLOW = Color3.fromHex("ffc93c")

---------- light
local LIGHT: { [string]: { clock: number, brightness: number, ambient: string, lamps: boolean } } = {
	morning = { clock = 8.4, brightness = 2.4, ambient = "8f9aa0", lamps = false },
	afternoon = { clock = 15.5, brightness = 2.6, ambient = "8f9aa0", lamps = false },
	golden = { clock = 17.3, brightness = 2.4, ambient = "9a8878", lamps = false },
	night = { clock = 21.1, brightness = 1, ambient = "46586e", lamps = true },
	blackout = { clock = 21.2, brightness = 0.4, ambient = "1b2836", lamps = false },
}

local function glow(folder: string, on: boolean, colour: string)
	for _, item in town:WaitForChild(folder):GetChildren() do
		if item:IsA("BasePart") then
			if item:GetAttribute("DayColour") == nil then
				item:SetAttribute("DayColour", item.Color)
			end
			item.Material = if on then Enum.Material.Neon else Enum.Material.SmoothPlastic
			item.Color = if on then Color3.fromHex(colour) else item:GetAttribute("DayColour") :: Color3
		end
	end
end

local function setLight(name: string)
	local light = LIGHT[name]
	local out = name == "blackout"
	Lighting.ClockTime = light.clock
	Lighting.Brightness = light.brightness
	Lighting.OutdoorAmbient = Color3.fromHex(light.ambient)
	glow("Windows", light.lamps, "ffc860")
	glow("Lamps", light.lamps, "ffd873")
	glow("DrownedLights", out, "ffcf6b")
	for _, item in town:WaitForChild("DrownedLights"):GetChildren() do
		(item :: BasePart).Transparency = if out then 0 else 1
	end
	for _, item in town:WaitForChild("LampLights"):GetDescendants() do
		if item:IsA("PointLight") then
			item.Enabled = light.lamps
		end
	end
	local water = town:WaitForChild("Water"):FindFirstChild("Water") :: BasePart
	water.Transparency = if out then 0.6 else 0.08
end

local function setClock(text: string)
	for _, item in town:WaitForChild("ClockText"):GetDescendants() do
		if item:IsA("TextLabel") then
			item.Text = text
		end
	end
end

---------- people
local peopleFolder = Instance.new("Folder")
peopleFolder.Name = "StoryPeople"
peopleFolder.Parent = Workspace

local function groundAt(x: number, z: number): number
	local params = RaycastParams.new()
	params.FilterType = Enum.RaycastFilterType.Include
	params.FilterDescendantsInstances = { town:WaitForChild("Blocks") }
	params.RespectCanCollide = true
	-- Start at head height so roofs and awnings are ignored.
	local hit = Workspace:Raycast(Vector3.new(x, 6, z), Vector3.new(0, -12, 0), params)
	return if hit then hit.Position.Y else 0
end

local function makePerson(id: string): Model
	local look = Story.CAST[id]
	local scale = look.h
	local model = Instance.new("Model")
	model.Name = look.name
	local function block(name: string, size: Vector3, at: Vector3, colour: string): Part
		local part = Instance.new("Part")
		part.Name = name
		part.Anchored = true
		part.CanCollide = name == "Torso"
		part.Material = Enum.Material.SmoothPlastic
		part.Size = size * scale
		part.CFrame = CFrame.new(at * scale)
		part.Color = Color3.fromHex(colour)
		part.Parent = model
		return part
	end
	local torso = block("Torso", Vector3.new(2, 2, 1), Vector3.new(0, 3, 0), look.shirt)
	for _, side in { -1, 1 } do
		block("Leg", Vector3.new(0.96, 2, 0.96), Vector3.new(side * 0.5, 1, 0), look.pants)
		block("Sleeve", Vector3.new(0.94, 1.2, 0.98), Vector3.new(side * 1.5, 3.4, 0), look.shirt)
		block("Hand", Vector3.new(0.86, 0.8, 0.9), Vector3.new(side * 1.5, 2.4, 0), look.skin)
	end
	local head = block("Head", Vector3.new(1.5, 1.5, 1.4), Vector3.new(0, 4.78, 0), look.skin)
	block("Hair", Vector3.new(1.66, 0.42, 1.56), Vector3.new(0, 5.58, -0.02), look.hair)
	block("Hair", Vector3.new(1.66, 1.2, 0.4), Vector3.new(0, 5, -0.62), look.hair)
	if look.hairStyle == "puffs" then
		for _, side in { -1, 1 } do
			block("Hair", Vector3.new(0.8, 1.05, 0.95), Vector3.new(side * 1.2, 4.92, -0.32), look.hair)
		end
	elseif look.hairStyle == "bun" then
		block("Hair", Vector3.new(0.8, 0.75, 0.8), Vector3.new(0, 6.05, -0.35), look.hair)
	elseif look.hairStyle == "quiff" then
		block("Hair", Vector3.new(1.4, 0.5, 0.6), Vector3.new(0, 5.92, 0.42), look.hair)
	elseif look.hairStyle == "long" then
		block("Hair", Vector3.new(1.7, 1.9, 0.4), Vector3.new(0, 4.35, -0.68), look.hair)
	end

	local face = Instance.new("SurfaceGui")
	face.Face = Enum.NormalId.Back -- people are built facing +Z
	face.CanvasSize = Vector2.new(128, 128)
	face.Parent = head
	local function mark(x: number, y: number, w: number, h: number)
		local frame = Instance.new("Frame")
		frame.Position = UDim2.fromOffset(x, y)
		frame.Size = UDim2.fromOffset(w, h)
		frame.BackgroundColor3 = Color3.fromHex("20181a")
		frame.BorderSizePixel = 0
		frame.Parent = face
		local corner = Instance.new("UICorner")
		corner.CornerRadius = UDim.new(0, 5)
		corner.Parent = frame
	end
	mark(38, 50, 11, 22)
	mark(80, 50, 11, 22)
	mark(52, 90, 24, 5)

	model.PrimaryPart = torso
	model.WorldPivot = CFrame.new()
	return model
end

local talking = false
local prompts: { ProximityPrompt } = {}

local function addPrompt(parent: Instance, id: string, name: string, action: string)
	local prompt = Instance.new("ProximityPrompt")
	prompt.ObjectText = name
	prompt.ActionText = action
	prompt.MaxActivationDistance = 13
	prompt.RequiresLineOfSight = false
	prompt.Triggered:Connect(function()
		if not talking then
			act:FireServer("talk", id)
		end
	end)
	prompt.Parent = parent
	table.insert(prompts, prompt)
end

---------- screen
local gui = Instance.new("ScreenGui")
gui.Name = "StoryGui"
gui.ResetOnSpawn = false
gui.IgnoreGuiInset = true
gui.Parent = player:WaitForChild("PlayerGui")

local function rounded(item: GuiObject, radius: number)
	local corner = Instance.new("UICorner")
	corner.CornerRadius = UDim.new(0, radius)
	corner.Parent = item
end

local function text(parent: Instance, size: number, colour: Color3, bold: boolean): TextLabel
	local label = Instance.new("TextLabel")
	label.BackgroundTransparency = 1
	label.Font = if bold then Enum.Font.FredokaOne else Enum.Font.GothamMedium
	label.TextSize = size
	label.TextColor3 = colour
	label.TextWrapped = true
	label.TextXAlignment = Enum.TextXAlignment.Left
	label.TextYAlignment = Enum.TextYAlignment.Top
	label.Parent = parent
	return label
end

local goalCard = Instance.new("Frame")
goalCard.AnchorPoint = Vector2.new(0.5, 0)
goalCard.Position = UDim2.new(0.5, 0, 0, 50)
goalCard.Size = UDim2.fromOffset(330, 66)
goalCard.BackgroundColor3 = CREAM
goalCard.Visible = false
goalCard.Parent = gui
rounded(goalCard, 14)
local whenLabel = text(goalCard, 14, Color3.fromHex("51616b"), false)
whenLabel.Position = UDim2.fromOffset(16, 10)
whenLabel.Size = UDim2.new(1, -32, 0, 16)
local goalLabel = text(goalCard, 19, INK, true)
goalLabel.Position = UDim2.fromOffset(16, 30)
goalLabel.Size = UDim2.new(1, -32, 0, 24)
goalLabel.TextScaled = true

local card = Instance.new("Frame")
card.AnchorPoint = Vector2.new(0.5, 1)
card.Position = UDim2.new(0.5, 0, 1, -24)
card.Size = UDim2.new(0.92, 0, 0, 0)
card.AutomaticSize = Enum.AutomaticSize.Y
card.BackgroundColor3 = CREAM
card.Visible = false
card.Parent = gui
rounded(card, 18)
local limit = Instance.new("UISizeConstraint")
limit.MaxSize = Vector2.new(760, math.huge)
limit.Parent = card
local pad = Instance.new("UIPadding")
pad.PaddingTop = UDim.new(0, 18)
pad.PaddingBottom = UDim.new(0, 18)
pad.PaddingLeft = UDim.new(0, 24)
pad.PaddingRight = UDim.new(0, 24)
pad.Parent = card
local layout = Instance.new("UIListLayout")
layout.Padding = UDim.new(0, 8)
layout.SortOrder = Enum.SortOrder.LayoutOrder
layout.Parent = card
local nameLabel = text(card, 24, INK, true)
nameLabel.Size = UDim2.new(1, 0, 0, 26)
nameLabel.LayoutOrder = 1
local lineLabel = text(card, 20, INK, false)
lineLabel.Size = UDim2.new(1, 0, 0, 0)
lineLabel.AutomaticSize = Enum.AutomaticSize.Y
lineLabel.LayoutOrder = 2

local buttons: { TextButton } = {}
local function clearButtons()
	for _, button in buttons do
		button:Destroy()
	end
	table.clear(buttons)
end
local function addButton(label: string, enabled: boolean, order: number, onClick: () -> ())
	local button = Instance.new("TextButton")
	button.Size = UDim2.new(1, 0, 0, 46)
	button.LayoutOrder = 10 + order
	button.BackgroundColor3 = if enabled then YELLOW else Color3.fromHex("efe3c6")
	button.AutoButtonColor = enabled
	button.Active = enabled
	button.Font = Enum.Font.GothamBold
	button.TextSize = 17
	button.TextWrapped = true
	button.TextColor3 = if enabled then INK else Color3.fromHex("51616b")
	button.Text = label
	button.Parent = card
	rounded(button, 12)
	table.insert(buttons, button)
	if enabled then
		button.Activated:Connect(function()
			clearButtons() -- one press only
			onClick()
		end)
	end
end

local toast = text(gui, 18, CREAM, true)
toast.AnchorPoint = Vector2.new(0.5, 0)
toast.Position = UDim2.new(0.5, 0, 0, 126)
toast.Size = UDim2.fromOffset(330, 40)
toast.BackgroundTransparency = 0
toast.BackgroundColor3 = INK
toast.TextXAlignment = Enum.TextXAlignment.Center
toast.TextYAlignment = Enum.TextYAlignment.Center
toast.Visible = false
rounded(toast, 12)
local toastId = 0
local function say(message: string)
	toastId += 1
	local mine = toastId
	toast.Text = message
	toast.Visible = true
	task.delay(3, function()
		if toastId == mine then
			toast.Visible = false
		end
	end)
end

local cover = Instance.new("Frame")
cover.Size = UDim2.fromScale(1, 1)
cover.BackgroundColor3 = INK
cover.ZIndex = 20
cover.Parent = gui
local coverText = text(cover, 60, YELLOW, true)
coverText.Size = UDim2.fromScale(1, 1)
coverText.TextXAlignment = Enum.TextXAlignment.Center
coverText.TextYAlignment = Enum.TextYAlignment.Center
coverText.ZIndex = 21
coverText.Text = "Ten Past Nine"
local function lift()
	TweenService:Create(cover, TweenInfo.new(0.6), { BackgroundTransparency = 1 }):Play()
	TweenService:Create(coverText, TweenInfo.new(0.6), { TextTransparency = 1 }):Play()
end

local marker = Instance.new("BillboardGui")
marker.Size = UDim2.fromOffset(34, 34)
marker.AlwaysOnTop = true
marker.StudsOffsetWorldSpace = Vector3.new(0, 5, 0)
marker.Parent = gui
local dot = Instance.new("Frame")
dot.Size = UDim2.fromScale(0.6, 0.6)
dot.AnchorPoint = Vector2.new(0.5, 0.5)
dot.Position = UDim2.fromScale(0.5, 0.5)
dot.Rotation = 45
dot.BackgroundColor3 = YELLOW
dot.BorderSizePixel = 0
dot.Parent = marker

---------- a new state from the server
local function hold(on: boolean)
	talking = on
	for _, prompt in prompts do
		prompt.Enabled = not on
	end
	local character = player.Character
	local root = character and character:FindFirstChild("HumanoidRootPart")
	if root and root:IsA("BasePart") then
		root.Anchored = on
	end
end

local function drawState(state: any, newScene: boolean)
	local scene = Story.SCENES[state.scene]
	peopleFolder:ClearAllChildren()
	table.clear(prompts)
	local targets: { [string]: BasePart } = {}
	for id, at in Engine.peopleIn(Story, state) do
		local model = makePerson(id)
		model:PivotTo(CFrame.new(at[1], groundAt(at[1], at[2]), at[2]) * CFrame.Angles(0, math.rad(at[3]), 0))
		model.Parent = peopleFolder
		targets[id] = model.PrimaryPart :: BasePart
	end
	for id, prop in Story.PROPS do
		local spot = Instance.new("Part")
		spot.Name = id
		spot.Anchored = true
		spot.CanCollide = false
		spot.Transparency = 1
		spot.Size = Vector3.one
		spot.Position = Vector3.new(prop.at[1], 4, prop.at[2])
		spot.Parent = peopleFolder
		targets[id] = spot
	end
	for id, part in targets do
		if Engine.open(Story, state, id) then
			local prop = Story.PROPS[id]
			addPrompt(part, id, if prop then prop.name else Story.CAST[id].name, if prop then "Look" else "Talk")
		end
	end
	local goal = Engine.goal(Story, state)
	goalCard.Visible = goal ~= nil
	whenLabel.Text = scene.day .. ", " .. scene.time
	goalLabel.Text = if goal then goal.goal else ""
	marker.Adornee = if goal then targets[goal.at] else nil
	if newScene then
		setLight(scene.light)
		setClock(string.match(scene.time, "%d+:%d+") or "")
		coverText.Text = scene.title
		cover.BackgroundTransparency = 0
		coverText.TextTransparency = 0
		task.delay(1.4, lift)
	end
end

local typing = 0
local function typeLine(message: string)
	typing += 1
	local mine = typing
	lineLabel.Text = message
	lineLabel.MaxVisibleGraphemes = 0
	task.spawn(function()
		for count = 1, utf8.len(message) or #message do
			if typing ~= mine then
				return
			end
			lineLabel.MaxVisibleGraphemes = count
			task.wait(0.018)
		end
		lineLabel.MaxVisibleGraphemes = -1
	end)
end

local handle: { [string]: (any) -> () } = {}
handle.loaded = function()
	act:FireServer("ready")
end
handle.state = function(message)
	hold(false)
	card.Visible = false
	drawState(message.state, message.newScene)
end
handle.open = function()
	hold(true)
	goalCard.Visible = false
	card.Visible = true
end
handle.line = function(message)
	clearButtons()
	nameLabel.Text = if message.who == "n" then "" elseif message.who == "me" then player.DisplayName else Story.CAST[message.who].name
	nameLabel.Visible = message.who ~= "n"
	typeLine(message.text)
	if message.clue then
		say("New clue: " .. Story.CLUES[message.clue].name)
	end
	addButton("Next", true, 1, function()
		act:FireServer("next")
	end)
end
handle.choices = function(message)
	clearButtons()
	for index, choice in message.choices do
		local label: string = tostring(choice.text)
		if not choice.open then
			label ..= "  (" .. tostring(choice.why or "Locked") .. ")"
		end
		addButton(label, choice.open, index, function()
			act:FireServer("choose", index)
		end)
	end
end
handle.trust = function(message)
	for who, amount in message.changes do
		local result = if amount > 0 then "trusts you more" else "will remember that"
		say(`{Story.CAST[who].name} {result}`)
	end
end
handle.event = function(message)
	if message.event == "blackout" then
		card.Visible = false
		setClock("9:10")
		setLight("blackout")
		local camera = Workspace.CurrentCamera
		if camera then
			camera.CameraType = Enum.CameraType.Scriptable
			TweenService:Create(camera, TweenInfo.new(1.5), { CFrame = CFrame.lookAt(Vector3.new(3, 14, 84), Vector3.new(12, -3, 145)) }):Play()
		end
		task.wait(2.6)
		card.Visible = true
	end
	act:FireServer("next")
end
handle.ending = function(message)
	local ending = Story.ENDINGS[message.ending]
	local total = 0
	for _ in Story.ENDINGS do
		total += 1
	end
	clearButtons()
	card.Visible = true
	nameLabel.Visible = true
	nameLabel.Text = ending.name
	local found: { string } = message.endings
	typeLine(`{ending.line}\nEndings found: {#found} of {total}`)
	local function leave(what: string)
		local camera = Workspace.CurrentCamera
		if camera then
			camera.CameraType = Enum.CameraType.Custom
		end
		act:FireServer(what)
	end
	addButton("Replay the last evening", true, 1, function()
		leave("again")
	end)
	addButton("Start from moving day", true, 2, function()
		leave("fresh")
	end)
end

show.OnClientEvent:Connect(function(message: any)
	local run = handle[message.kind]
	if run then
		run(message)
	end
end)
