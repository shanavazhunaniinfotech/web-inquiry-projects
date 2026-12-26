--!strict
-- Made from story.js by tools/generate.mjs. Change the story there, then run it again.
local Story: any = {
	START = "sunday",
	CAST = {
		mum = {
			name = "Mum",
			full = "Mara",
			role = "Your mum",
			skin = "#c98d62",
			hair = "#3a2218",
			hairStyle = "long",
			shirt = "#d9553f",
			pants = "#2f3d52",
			h = 1,
		},
		toby = {
			name = "Toby",
			full = "Toby",
			role = "Your little brother",
			skin = "#c98d62",
			hair = "#4a2c1c",
			hairStyle = "short",
			shirt = "#f2b52b",
			pants = "#3f6c8f",
			h = 0.72,
		},
		juno = {
			name = "Juno",
			full = "Juno",
			role = "The girl next door",
			skin = "#7d4d32",
			hair = "#161213",
			hairStyle = "puffs",
			shirt = "#6a4fc0",
			pants = "#23262e",
			h = 0.96,
		},
		cal = {
			name = "Cal",
			full = "Cal",
			role = "The mayor's son",
			skin = "#f0c39d",
			hair = "#d8a03a",
			hairStyle = "quiff",
			shirt = "#ffffff",
			pants = "#8b2f3a",
			h = 1,
		},
		pearl = {
			name = "Pearl",
			full = "Pearl",
			role = "Runs the diner",
			skin = "#e2ab86",
			hair = "#e9e6df",
			hairStyle = "bun",
			shirt = "#2a9d8f",
			pants = "#2a9d8f",
			h = 0.95,
		},
	},
	PROPS = {
		board = {
			name = "Notice board",
			at = { -17, 15 },
		},
		pier = {
			name = "End of the pier",
			at = { 6, 110 },
		},
	},
	CLUES = {
		never = {
			name = "Mum's first visit",
			text = "Mum says she has never set foot in Dunmere before today.",
		},
		minute = {
			name = "Ten past nine",
			text = "Every night at 9:10 the whole town turns its lights off for one minute.",
		},
		spire = {
			name = "The spire",
			text = "There is a church spire standing in the middle of the lake.",
		},
		notice = {
			name = "The notice",
			text = "The lights-out rule has been on the board since 1998. Nobody has signed it.",
		},
		switch = {
			name = "One switch",
			text = "It is one switch for the whole town, and Cal's dad has the key.",
		},
		photo = {
			name = "The photograph",
			text = "Mum is in a photo at Pearl's, on the pier, in summer 1998.",
		},
		wren = {
			name = "Wren",
			text = "The other girl in the photo is called Wren. Pearl will not say more.",
		},
	},
	ENDINGS = {
		lake = {
			name = "Twenty-four",
			line = "You counted the windows under the water. One of them is yours.",
			how = "Go to the lake with a friend who trusts you.",
		},
		porch = {
			name = "The front step",
			line = "Mum told you the truth, or as much of it as she has.",
			how = "Stay home with a mum who trusts you.",
		},
		alone = {
			name = "One minute, alone",
			line = "You saw something. You have nobody to tell.",
			how = "Reach ten past nine without enough trust.",
		},
		knock = {
			name = "Our knock",
			line = "Three, then two. Somebody down there knocked back.",
			how = "Hidden. Bring everyone together.",
		},
	},
	SCENES = {
		sunday = {
			day = "Sunday",
			time = "4:40 PM",
			title = "Moving day",
			light = "afternoon",
			next = "monday",
			spawn = { -58, 34, 270 },
			people = {
				mum = { -73, 42, 90 },
				juno = { -74, -22, 90 },
				toby = { -84, 66, 120 },
				pearl = { 74, 31, 0 },
				cal = { 58, -52, 0 },
			},
			steps = {
				{
					goal = "Talk to Mum by the moving van",
					at = "mum",
					talk = "boxes",
				},
				{
					goal = "Say hello to the girl next door",
					at = "juno",
					talk = "fence",
				},
			},
			extras = {
				toby = "toby",
				board = "board",
				pier = "pier",
			},
		},
		monday = {
			day = "Monday",
			time = "8:20 AM",
			title = "First day",
			light = "morning",
			next = "pearls",
			spawn = { 44, -34, 45 },
			people = {
				cal = { 70, -44, 330 },
				juno = { 101, -42, 0 },
				mum = { -73, 42, 90 },
				toby = { 94, -34, 250 },
				pearl = { 74, 31, 0 },
			},
			steps = {
				{
					goal = "Go to the school steps",
					at = "cal",
					talk = "steps",
				},
				{
					goal = "Find Juno at the bench",
					at = "juno",
					talk = "bench",
				},
			},
			extras = {
				board = "board",
				pier = "pier",
			},
		},
		pearls = {
			day = "Monday",
			time = "3:45 PM",
			title = "Pearl's",
			light = "golden",
			next = "ninten",
			spawn = { 44, 48, 110 },
			people = {
				pearl = { 74, 31, 0 },
				juno = { 96, 44, 270 },
				cal = { 18, -14, 200 },
				mum = { -73, 42, 90 },
				toby = { -84, 66, 120 },
			},
			steps = {
				{
					goal = "Order something at Pearl's",
					at = "pearl",
					talk = "diner",
				},
				{
					goal = "Talk to Juno outside",
					at = "juno",
					talk = "saw",
				},
			},
			extras = {
				board = "board",
				pier = "pier",
			},
		},
		ninten = {
			day = "Monday",
			time = "9:06 PM",
			title = "Lights out",
			light = "night",
			spawn = { -54, 34, 270 },
			people = {
				mum = { -79, 34, 90 },
				juno = { 6, 104, 0 },
			},
			moved = {
				both = {
					mum = { -1, 103, 20 },
				},
			},
			steps = {
				{
					goal = "Mum is on the front step",
					at = "mum",
					talk = "porch",
				},
				{
					goal = "Meet Juno on the pier before 9:10",
					at = "juno",
					talk = "count",
				},
			},
			extras = {},
		},
	},
	TALKS = {
		boxes = {
			start = {
				{
					w = "mum",
					t = "There you are. That's the last of the big things.",
				},
				{
					w = "mum",
					t = "Toby has already found something to climb. I could use one child who listens.",
				},
				{
					choices = {
						{
							t = "I'll take the heavy box.",
							fx = {
								mum = 1,
							},
							go = "help",
						},
						{
							t = "Why here, Mum? Why this town?",
							go = "why",
						},
						{
							t = "I wish we'd stayed with Dad.",
							fx = {
								mum = -1,
							},
							go = "dad",
						},
					},
				},
			},
			help = {
				{
					w = "mum",
					t = "Careful, that one's all plates. Thank you, {name}. Really.",
				},
				{
					go = "lie",
				},
			},
			why = {
				{
					w = "mum",
					t = "It's cheap and it's quiet. That's two good reasons.",
				},
				{
					go = "lie",
				},
			},
			dad = {
				{
					w = "mum",
					t = "I know. He'll come when the job lets him. That's what he said.",
				},
				{
					go = "lie",
				},
			},
			lie = {
				{
					w = "mum",
					t = "I've never set foot in Dunmere before today. But I think it could be good for us.",
					clue = "never",
				},
				{
					w = "mum",
					t = "Go and say hello next door. There is a girl over there pretending not to watch us.",
				},
			},
		},
		fence = {
			start = {
				{
					w = "juno",
					t = "You took number fourteen. It's been empty since before I was born.",
				},
				{
					choices = {
						{
							t = "I'm {name}. I don't know anyone yet.",
							fx = {
								juno = 1,
							},
							go = "hi",
						},
						{
							t = "Is it haunted or something?",
							go = "haunt",
						},
						{
							t = "We won't be here long.",
							fx = {
								juno = -1,
							},
							go = "long",
						},
					},
				},
			},
			hi = {
				{
					w = "juno",
					t = "Juno. Now you know one of us. It's a small town, so that's a good start.",
				},
				{
					go = "rule",
				},
			},
			haunt = {
				{
					w = "juno",
					t = "Worse. The boiler is from 1971. I'm Juno.",
				},
				{
					go = "rule",
				},
			},
			long = {
				{
					w = "juno",
					t = "That's what the last new kid said. He runs the post office now.",
				},
				{
					go = "rule",
				},
			},
			rule = {
				{
					w = "juno",
					t = "One thing. At ten past nine, everybody here turns their lights off. The whole town. Just for a minute.",
					clue = "minute",
				},
				{
					choices = {
						{
							t = "Okay. Ten past nine.",
							fx = {
								juno = 1,
							},
							go = "ok",
						},
						{
							t = "Why would anyone do that?",
							go = "whyrule",
						},
					},
				},
			},
			ok = {
				{
					w = "juno",
					t = "You didn't laugh. Most people laugh.",
				},
			},
			whyrule = {
				{
					w = "juno",
					t = "Ask a grown-up. Then watch how fast they change the subject.",
				},
			},
		},
		toby = {
			start = {
				{
					w = "toby",
					t = "I'm looking for our old house. I think it's behind that hill.",
				},
				{
					choices = {
						{
							t = "Look for it with him.",
							fx = {
								mum = 1,
							},
							go = "stay",
						},
						{
							t = "It's four hours away, Toby.",
							go = "far",
						},
					},
				},
			},
			stay = {
				{
					w = "toby",
					t = "There's a church in the lake. Did you see? Who puts a church in a lake?",
				},
				{
					w = "n",
					t = "Mum watches the two of you from the van. She looks a little less tired.",
				},
			},
			far = {
				{
					w = "toby",
					t = "I know. I was just checking.",
				},
			},
		},
		board = {
			start = {
				{
					w = "n",
					t = "LIGHTS OUT, 9:10 PM. ONE MINUTE. EVERY NIGHT. THANK YOU.",
				},
				{
					w = "n",
					t = "The paper is new, but the notice is dated October 1998. Nobody has signed it.",
					clue = "notice",
				},
			},
		},
		pier = {
			start = {
				{
					w = "n",
					t = "Far out in the lake, the top of a church spire stands straight up out of the water.",
					clue = "spire",
				},
				{
					w = "n",
					t = "The bell is still in it. There isn't any wind, but the rope is moving.",
				},
			},
		},
		steps = {
			start = {
				{
					w = "cal",
					t = "New kid. Fourteen Wick Lane, right? My dad is the mayor, so I hear everything.",
				},
				{
					w = "cal",
					t = "Sit with us at lunch. Just don't bring Juno. She makes things up about the lake.",
				},
				{
					choices = {
						{
							t = "If Juno can't sit there, I won't either.",
							fx = {
								juno = 1,
								cal = -1,
							},
							flag = "defended",
							go = "def",
						},
						{
							t = "What does she make up?",
							fx = {
								cal = 1,
							},
							go = "what",
						},
						{
							t = "Sure. Lunch sounds good.",
							fx = {
								cal = 1,
								juno = -1,
							},
							go = "sure",
						},
					},
				},
			},
			def = {
				{
					w = "cal",
					t = "Wow. Okay. You've known her for one day.",
				},
			},
			what = {
				{
					w = "cal",
					t = "That somebody turns the lights on down there. It's one switch, by the way. My dad has the key.",
					clue = "switch",
				},
				{
					w = "cal",
					t = "He never says who asked him to.",
				},
			},
			sure = {
				{
					w = "cal",
					t = "Good. You can tell us why your mum came back.",
				},
				{
					w = "n",
					t = "Came back?",
				},
			},
		},
		bench = {
			start = {
				{
					["if"] = {
						flag = "defended",
					},
					go = "heard",
					["else"] = "cold",
				},
			},
			heard = {
				{
					w = "juno",
					t = "I heard what you said to Cal. Nobody has done that before.",
				},
				{
					go = "ask",
				},
			},
			cold = {
				{
					w = "juno",
					t = "Let me guess. He told you I make things up.",
				},
				{
					go = "ask",
				},
			},
			ask = {
				{
					w = "juno",
					t = "Come to Pearl's after school. There's a photo behind the counter you need to see.",
				},
				{
					choices = {
						{
							t = "I'll be there.",
							fx = {
								juno = 1,
							},
							go = "there",
						},
						{
							t = "Can't you just tell me?",
							go = "tell",
						},
					},
				},
			},
			there = {
				{
					w = "juno",
					t = "Bring money. She only gives free drinks to people she feels sorry for.",
				},
			},
			tell = {
				{
					w = "juno",
					t = "If I tell you, you'll think I made it up. So go and look.",
				},
			},
		},
		diner = {
			start = {
				{
					w = "pearl",
					t = "Hot chocolate, extra cinnamon, no cream. Sit, sit.",
				},
				{
					w = "me",
					t = "I didn't order yet.",
				},
				{
					w = "pearl",
					t = "No. But that's how your mother always had it.",
				},
				{
					w = "n",
					t = "Behind her is a photo of two girls on a pier. One is your mum. The frame says: Dunmere, summer 1998.",
					clue = "photo",
				},
				{
					choices = {
						{
							t = "Who's the other girl?",
							clue = "wren",
							go = "who",
						},
						{
							t = "Can I borrow that photo?",
							flag = "photo",
							go = "borrow",
						},
						{
							t = "Say nothing. Finish the drink.",
							go = "quiet",
						},
					},
				},
			},
			who = {
				{
					w = "pearl",
					t = "That's Wren. And the rest is for your mother to tell you, love.",
				},
				{
					choices = {
						{
							t = "Then let me show her the photo.",
							flag = "photo",
							go = "borrow",
						},
						{
							t = "Okay. I'll ask her.",
							go = "quiet",
						},
					},
				},
			},
			borrow = {
				{
					w = "pearl",
					t = "Bring it back to me. It's the only one that stayed dry.",
				},
			},
			quiet = {
				{
					w = "pearl",
					t = "It's on the house. Welcome home.",
				},
				{
					w = "n",
					t = "You are nearly sure she meant to say something else.",
				},
			},
		},
		saw = {
			start = {
				{
					w = "juno",
					t = "You saw it, then.",
				},
				{
					choices = {
						{
							t = "Mum told me she had never been here.",
							fx = {
								juno = 1,
							},
							go = "lied",
						},
						{
							t = "It's probably somebody else.",
							fx = {
								juno = -1,
							},
							go = "else",
						},
					},
				},
			},
			lied = {
				{
					w = "juno",
					t = "Then she's lying, or she's scared. My gran does both.",
				},
				{
					go = "tonight",
				},
			},
			["else"] = {
				{
					w = "juno",
					t = "It's her. You've got the same chin.",
				},
				{
					go = "tonight",
				},
			},
			tonight = {
				{
					w = "juno",
					t = "I'll be on the pier tonight at ten past nine. You can come. You should come.",
				},
			},
		},
		porch = {
			start = {
				{
					w = "mum",
					t = "You're late. There's a plate for you on the stove.",
				},
				{
					choices = {
						{
							t = "Put the photo down on the step.",
							need = {
								flag = "photo",
							},
							why = "You did not take the photo",
							fx = {
								mum = 1,
							},
							go = "photo",
						},
						{
							t = "Are you all right, Mum?",
							fx = {
								mum = 1,
							},
							go = "ok",
						},
						{
							t = "You lied to me.",
							fx = {
								mum = -1,
							},
							go = "lied",
						},
					},
				},
			},
			photo = {
				{
					w = "n",
					t = "She looks at it for a long time.",
				},
				{
					w = "mum",
					t = "I was going to tell you. Every day this week, I was going to tell you.",
				},
				{
					go = "last",
				},
			},
			ok = {
				{
					w = "mum",
					t = "Not today. Ask me again tomorrow, though. I like being asked.",
				},
				{
					go = "last",
				},
			},
			lied = {
				{
					w = "mum",
					t = "Yes.",
				},
				{
					w = "n",
					t = "She doesn't say anything else.",
				},
				{
					go = "last",
				},
			},
			last = {
				{
					w = "n",
					t = "The clock in the square says 9:08. Down by the water, a torch blinks twice.",
				},
				{
					choices = {
						{
							t = "Go to the lake.",
							go = "go",
						},
						{
							t = "Stay here with Mum.",
							go = "stay",
						},
						{
							t = "Ask Mum to come to the lake with you.",
							need = {
								mum = 2,
								juno = 2,
								flag = "photo",
							},
							why = "Needs the photo, and trust from both Mum and Juno",
							flag = "both",
							go = "both",
						},
					},
				},
			},
			go = {
				{
					["if"] = {
						juno = 2,
					},
					go = "golake",
					["else"] = "late",
				},
			},
			golake = {
				{
					w = "mum",
					t = "Take a coat. And {name}? Count them for me.",
				},
				{
					setflag = "lake",
				},
			},
			both = {
				{
					w = "mum",
					t = "I haven't stood on that pier for twenty-eight years.",
				},
				{
					w = "mum",
					t = "Hold my hand, then. Let me be the one who is scared.",
				},
			},
			late = {
				{
					w = "n",
					t = "You get as far as the gate. The torch blinks once more, then goes out. Juno did not think you would come.",
				},
				{
					go = "alone",
				},
			},
			stay = {
				{
					["if"] = {
						mum = 2,
					},
					go = "sit",
					["else"] = "bed",
				},
			},
			bed = {
				{
					w = "mum",
					t = "It's late. Go to bed, {name}.",
				},
				{
					go = "alone",
				},
			},
			sit = {
				{
					w = "mum",
					t = "Sit with me, then. It's only a minute.",
				},
				{
					event = "blackout",
				},
				{
					w = "n",
					t = "Every window in Dunmere goes dark. Then, under the water, other windows come on.",
				},
				{
					w = "mum",
					t = "I grew up down there. Fourteen Wick Lane. The first one.",
				},
				{
					w = "mum",
					t = "The night they let the water in, my sister went back to ring the bell, so nobody would sleep through it.",
				},
				{
					w = "mum",
					t = "Everybody heard her. Everybody got out.",
				},
				{
					w = "me",
					t = "And Wren?",
					clue = "wren",
				},
				{
					w = "mum",
					t = "That's the part nobody here will tell me. That's why we moved.",
				},
				{
					ending = "porch",
				},
			},
			alone = {
				{
					event = "blackout",
				},
				{
					w = "n",
					t = "Every window in Dunmere goes dark. Somewhere over the water, a bell rings.",
				},
				{
					w = "n",
					t = "Mum is out in the road. She isn't looking at you. She is looking at the lake, and she is counting.",
				},
				{
					w = "mum",
					t = "Twenty-four.",
				},
				{
					w = "n",
					t = "The lights come back on. She walks past you into the house, as if she had only been putting the bins out.",
				},
				{
					ending = "alone",
				},
			},
		},
		count = {
			start = {
				{
					["if"] = {
						flag = "both",
					},
					go = "three",
					["else"] = "two",
				},
			},
			two = {
				{
					w = "juno",
					t = "You came. Quick, look at the water. Three, two, one.",
				},
				{
					event = "blackout",
				},
				{
					w = "n",
					t = "Every window in Dunmere goes dark. Then, under the water, other windows come on.",
				},
				{
					w = "juno",
					t = "That's the old town. They flooded it in 1998 to make the lake.",
				},
				{
					w = "juno",
					t = "I count them every night. Twenty-three houses. It is always twenty-three.",
				},
				{
					w = "juno",
					t = "{name}. There are twenty-four.",
				},
				{
					w = "n",
					t = "The new light is in a house with a blue front door. It is the same blue as yours.",
				},
				{
					ending = "lake",
				},
			},
			three = {
				{
					w = "juno",
					t = "You brought your mum?",
				},
				{
					w = "mum",
					t = "I brought myself, thank you. Is it still ten past?",
				},
				{
					event = "blackout",
				},
				{
					w = "n",
					t = "Every window in Dunmere goes dark. Then, under the water, other windows come on.",
				},
				{
					w = "mum",
					t = "When we were small, Wren and I had a knock. Three, then two. It meant: let me in, it is only me.",
					clue = "wren",
				},
				{
					event = "knock",
				},
				{
					w = "n",
					t = "Out in the lake the bell rings three times. Then twice.",
				},
				{
					w = "juno",
					t = "It has never done that before.",
				},
				{
					w = "mum",
					t = "Hello, Wren.",
				},
				{
					ending = "knock",
				},
			},
		},
	},
}

return Story
