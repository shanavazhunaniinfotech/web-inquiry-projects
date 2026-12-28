--!strict
-- The rules of the story: choices, trust, clues and endings. No Roblox services in here,
-- so it can be tested on its own. Only the server runs it. Players cannot change their own trust.

local Engine = {}

export type State = {
	version: number,
	name: string,
	scene: string,
	step: number,
	trust: { [string]: number },
	flags: { [string]: boolean },
	clues: { string },
	extrasDone: { [string]: boolean },
	endings: { string },
	ending: string?,
}

export type Talk = {
	id: string,
	main: boolean,
	talk: any,
	label: string,
	i: number,
	waiting: { any }?,
}

Engine.VERSION = 1

function Engine.newGame(Story: any, name: string, endings: { string }?): State
	return {
		version = Engine.VERSION,
		name = name,
		scene = Story.START,
		step = 1,
		trust = { mum = 0, juno = 0, cal = 0 },
		flags = {},
		clues = {},
		extrasDone = {},
		endings = endings or {},
		ending = nil,
	}
end

function Engine.meets(state: State, need: any): boolean
	if not need then
		return true
	end
	for key, value in need do
		if key == "flag" then
			if not state.flags[value] then
				return false
			end
		elseif (state.trust[key] or 0) < value then
			return false
		end
	end
	return true
end

function Engine.goal(Story: any, state: State): any
	return Story.SCENES[state.scene].steps[state.step]
end

function Engine.peopleIn(Story: any, state: State): { [string]: { number } }
	local scene = Story.SCENES[state.scene]
	local people = table.clone(scene.people)
	for flag, spots in scene.moved or {} do
		if state.flags[flag] then
			for id, at in spots do
				people[id] = at
			end
		end
	end
	return people
end

local function addOnce(list: { string }, id: string)
	if not table.find(list, id) then
		table.insert(list, id)
	end
end

-- Opens a conversation, or returns nil when this person has nothing to say right now.
function Engine.open(Story: any, state: State, id: string): Talk?
	local goal = Engine.goal(Story, state)
	if goal and goal.at == id then
		return { id = id, main = true, talk = Story.TALKS[goal.talk], label = "start", i = 1 }
	end
	local extra = Story.SCENES[state.scene].extras[id]
	if extra and not state.extrasDone[state.scene .. id] then
		return { id = id, main = false, talk = Story.TALKS[extra], label = "start", i = 1 }
	end
	return nil
end

local function jump(talk: Talk, label: string)
	talk.label = label
	talk.i = 1
end

local function finish(Story: any, state: State, talk: Talk): any
	local newScene = false
	if talk.main then
		state.step += 1
		local nextScene = Story.SCENES[state.scene].next
		if not Engine.goal(Story, state) and nextScene then
			state.scene = nextScene
			state.step = 1
			newScene = true
		end
	else
		state.extrasDone[state.scene .. talk.id] = true
	end
	return { kind = "done", newScene = newScene }
end

-- Returns the next thing to show: line, choices, event, ending or done.
function Engine.next(Story: any, state: State, talk: Talk): any
	if talk.waiting then
		return { kind = "choices", choices = talk.waiting }
	end
	while true do
		local node = talk.talk[talk.label][talk.i]
		talk.i += 1
		if not node then
			return finish(Story, state, talk)
		end
		if node.clue then
			addOnce(state.clues, node.clue)
		end
		if node["if"] then
			jump(talk, if Engine.meets(state, node["if"]) then node.go else node["else"])
		elseif node.go then
			jump(talk, node.go)
		elseif node.setflag then
			state.flags[node.setflag] = true
		elseif node.event then
			return { kind = "event", event = node.event }
		elseif node.ending then
			state.ending = node.ending
			addOnce(state.endings, node.ending)
			return { kind = "ending", ending = node.ending }
		elseif node.choices then
			local list = {}
			for index, choice in node.choices do
				local open = Engine.meets(state, choice.need)
				list[index] = { t = choice.t, open = open, why = if open then nil else choice.why, source = choice }
			end
			talk.waiting = list
			return { kind = "choices", choices = list }
		else
			-- A function replacement keeps a "%" in someone's name from breaking the text.
			local text = string.gsub(node.t, "{name}", function()
				return state.name
			end)
			return { kind = "line", who = node.w, text = text, clue = node.clue }
		end
	end
end

-- Picks a choice. Returns the trust changes, or nil when the choice is not allowed.
function Engine.choose(state: State, talk: Talk, index: number): { [string]: number }?
	local picked = talk.waiting and talk.waiting[index]
	if not picked or not picked.open then
		return nil
	end
	local choice = picked.source
	for who, amount in choice.fx or {} do
		state.trust[who] = (state.trust[who] or 0) + amount
	end
	if choice.flag then
		state.flags[choice.flag] = true
	end
	if choice.clue then
		addOnce(state.clues, choice.clue)
	end
	talk.waiting = nil
	jump(talk, choice.go)
	return choice.fx or {}
end

return Engine
