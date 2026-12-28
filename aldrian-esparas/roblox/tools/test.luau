-- Plays every path through the story. Run: luau tools/test.luau
local Story = require("../src/shared/Story") :: any
local Engine = require("../src/shared/StoryEngine") :: any
local counts: { [string]: number } = {}
local runs = 0
local function play(seq: { number }, extras: boolean): { number }
	local state = Engine.newGame(Story, "Al%1")
	local k, open = 0, {}
	local function run(id: string)
		local talk = assert(Engine.open(Story, state, id), "nothing to say: " .. id)
		while true do
			local r = Engine.next(Story, state, talk)
			if r.kind == "choices" then
				local list = {}
				for i, c in r.choices do
					if c.open then table.insert(list, i) else assert(Engine.choose(state, talk, i) == nil, "locked choice worked") end
				end
				k += 1
				table.insert(open, #list)
				assert(Engine.choose(state, talk, list[seq[k] or 1]))
			elseif r.kind == "done" or r.kind == "ending" then
				return
			end
		end
	end
	while not state.ending do
		if extras then
			for id in Story.SCENES[state.scene].extras do
				if Engine.open(Story, state, id) then run(id) end
			end
		end
		run(Engine.goal(Story, state).at)
	end
	runs += 1
	counts[state.ending] = (counts[state.ending] or 0) + 1
	return open
end
for _, extras in { false, true } do
	local stack: { { number } } = { {} }
	while #stack > 0 do
		local seq = table.remove(stack) :: { number }
		local open = play(seq, extras)
		for i = #seq + 1, #open do
			for j = 2, open[i] do
				local new = table.clone(seq)
				for _ = #seq + 1, i - 1 do table.insert(new, 1) end
				table.insert(new, j)
				table.insert(stack, new)
			end
		end
	end
end
print(runs .. " paths", counts.lake, counts.porch, counts.alone, counts.knock)
assert(counts.lake and counts.porch and counts.alone and counts.knock, "an ending cannot be reached")
