// The first option is the answer. Display order is randomized for each attempt.
/* Stretches of time within a period, in order, for the course map: each module names its unit. */
const COURSE_UNITS = [
  {
    "id": "beginnings",
    "period": "Ancient",
    "title": "The first philosophers",
    "when": "c. 700–440 BCE",
    "intro": "In three places, in the same few centuries, people began to ask what lies beneath everything and how to live, and to answer with reasons: the Upanishad teachers in northern India, Greek thinkers on the coast of what is now Turkey and in southern Italy, and Confucius in China."
  },
  {
    "id": "athens",
    "period": "Ancient",
    "title": "The Buddha, Socrates and their contemporaries",
    "when": "c. 480–347 BCE",
    "intro": "In northern India the Buddha asks what a self is. In Greece, Leucippus and Democritus answer Parmenides with atoms and the void. In Athens, paid teachers called Sophists ask whether justice is only convention, Socrates questions everyone who claims to know, and Plato builds a whole philosophy out of his questions."
  },
  {
    "id": "aristotle",
    "period": "Ancient",
    "title": "Aristotle, Mencius and the Daoists",
    "when": "c. 384–289 BCE",
    "intro": "In Athens, Aristotle looks for explanation inside things themselves and asks how character is formed. In China, Mencius argues that human nature is good, while the Daodejing and the Zhuangzi answer the Confucians with a philosophy of not forcing."
  },
  {
    "id": "hellenistic",
    "period": "Ancient",
    "title": "Schools for living: Cynics, Epicureans, Stoics and Sceptics",
    "when": "c. 400 BCE – 210 CE",
    "intro": "In the age of Alexander and after it, Greek philosophy turns to the question of how to live. Diogenes the Cynic lives by nature against custom, Epicurus teaches the pleasures of a simple life, the Stoics teach that only virtue is good, and the Sceptics find calm by suspending judgment."
  }
];
const COURSE = [
  {
    "id": "foundations",
    "period": "Foundations",
    "title": "What is philosophy?",
    "tags": [
      "Metaphysics",
      "Epistemology",
      "Ethics",
      "Politics",
      "Aesthetics",
      "Mind",
      "Language"
    ],
    "book": "classic-russell-problems",
    "sec": 2,
    "anchor": "let us concentrate attention on the table",
    "citation": "Bertrand Russell, The Problems of Philosophy, chapter I",
    "read": "Read the opening of chapter I, from the table example through Russell’s discussion of its colour. Stop when he turns to texture. As you go, sort his sentences into two piles: how the table looks from somewhere, and what the table is.",
    "sources": [
      [
        "OpenStax · An Overview of Contemporary Philosophy",
        "https://openstax.org/books/introduction-philosophy/pages/1-4-an-overview-of-contemporary-philosophy"
      ],
      [
        "Bertrand Russell · The Problems of Philosophy, chapter I",
        "https://standardebooks.org/ebooks/bertrand-russell/the-problems-of-philosophy/text/chapter-1"
      ]
    ],
    "terms": [
      "metaphysics",
      "epistemology"
    ],
    "sections": [
      [
        "The question that looks easy",
        "In 1912 Bertrand Russell opened a short book for general readers with a question: “Is there any knowledge in the world which is so certain that no reasonable man could doubt it?” It sounds like it should have a quick answer. You know your own name. You know the sun rose this morning, and that two and two make four. Russell spends the rest of The Problems of Philosophy showing how hard it is to say what makes any of that certain, and readers have argued with his answers ever since.",
        "That is a fair sample of how philosophy works. It takes things we rely on every day, such as knowledge, fairness, causes and the meanings of words, and asks what they are and what entitles us to them. Most questions get settled by looking: whether it rained, what the timetable says, who arrived first. A philosophical question is one that survives after all the looking is done.",
        "Here is a small case. Two groups want the last free practice room at a community centre. One group asked first. The other has just lost its only rehearsal space. Everyone agrees on the timeline, so checking the records will settle nothing. The dispute is about which fact should count. What answers it, if anything does, is a principle, a general rule about what makes a claim fair, together with reasons for preferring that principle to its rivals. Giving and testing reasons of that kind is most of what philosophers do."
      ],
      [
        "What exists, and how we know",
        "Philosophy has traditionally been divided into branches by the kind of question asked. Metaphysics asks what exists and what makes a thing the thing it is. Epistemology asks what knowledge is and what justifies a belief.",
        "The Greek biographer Plutarch tells of a ship the Athenians kept for generations in honour of the hero Theseus. As its timbers rotted, they replaced them with new ones, and philosophers began to use the ship as an example: was it still the same ship? Suppose every original plank is gone. Is this Theseus’ ship, or a replica that happens to sit in the same dock? That is a metaphysical question, about identity. A complete repair log would leave it open, because the log tells you what happened and the question is what that history amounts to.",
        "Now ask something else about the same ship: how does anyone know it is the one Theseus sailed? Perhaps the story is a legend, or each tour guide repeats what the last one said. You are asking what entitles you to believe a claim. That is epistemology. One object can carry both questions. The first asks what the ship is; the second asks how anyone could know."
      ],
      [
        "How to act, and how to live together",
        "Ethics asks how we ought to act and how we should live. Political philosophy asks what gives anyone the right to rule, what justice requires, and how people with different aims can share a society.",
        "Suppose you promised to help a friend move house on Saturday, and that morning a neighbour asks you to drive her to the hospital. You can know every fact about the situation and still have to decide which claim on you is stronger. Ethics studies questions like that: what makes a promise binding, whether urgent need outranks a commitment, and why. A survey of what most people would do describes behaviour. It leaves open what anyone should do.",
        "Political questions apply the same pressure to institutions. Who should decide the rules a town lives by? If a majority will always outvote the same minority, does the vote still give the rules authority over that minority? Ethics and politics meet whenever a principle about how to treat people becomes a principle for designing institutions. That is why Plato’s Republic, which you will meet in the Ancient period, is a book about the good life and a book about the ideal city at once."
      ],
      [
        "Art, minds and words",
        "Aesthetics studies art and beauty, and what we are doing when we judge them. Two listeners hear the same slow performance of a song. One finds it haunting; the other finds it dragging. Each can point to things in the music, a held note or a late entry, and ask the other to listen again. Those are reasons, and reasons can be weighed. Applause would tell you the performance was popular; it would take a further argument to show that popularity tracks artistic merit.",
        "Philosophy of mind asks what minds are and how they relate to bodies. Imagine a neuroscientist who could map everything happening in your brain while you taste coffee. Would that map tell her what the coffee tastes like to you? Philosophers disagree sharply about the answer, and the disagreement goes to the centre of what a mind is.",
        "Philosophy of language asks how words come to mean anything, and what we do with them. When a judge says “I sentence you to five years,” she is doing something with words: she changes someone’s legal situation by speaking. Philosophers call utterances like this speech acts. The same sentence can be a promise, a warning or a joke depending on who says it and where, and working out what fixes the difference is a philosophical problem in its own right."
      ],
      [
        "Your first close reading",
        "Russell’s book is on your shelf, and its first chapter is the reading for this module. He begins with the table he is sitting at. To the eye it is oblong, brown and shiny; to the touch it is smooth, cool and hard. Then he notices that its colour changes with where he stands. Parts that reflect the light look much brighter than the rest, even white, and if he moves, the bright patches move with him.",
        "So which of these is the table’s real colour? Every observer in the room sees something slightly different, and no position has a better claim than the others. From this Russell draws a distinction that runs through his whole book: between appearance, what things seem to be from a given point of view, and reality, what they are. How we get from the first to the second is where his inquiry begins.",
        "As you read, keep two kinds of sentence apart. Some report how the table looks from somewhere. Others claim what the table is like, whoever is looking. Notice what extra reason you would need to move from the first kind to the second. That gap is Russell’s problem, and it returns, in different words, in almost every period of this course.",
        "Russell’s question will be settled, if it can be settled at all, by argument. Before the course turns to its first philosophers, in India, Greece and China, the next module gives you the tools: how to find an argument in a passage, how to test it, and how to read it fairly."
      ]
    ],
    "refs": [
      [
        [
          "OpenStax · Introduction to Philosophy, An Overview of Contemporary Philosophy",
          "https://openstax.org/books/introduction-philosophy/pages/1-4-an-overview-of-contemporary-philosophy"
        ],
        [
          "Bertrand Russell · The Problems of Philosophy, chapter I",
          "https://standardebooks.org/ebooks/bertrand-russell/the-problems-of-philosophy/text/chapter-1"
        ]
      ],
      [
        [
          "OpenStax · Introduction to Philosophy, An Overview of Contemporary Philosophy",
          "https://openstax.org/books/introduction-philosophy/pages/1-4-an-overview-of-contemporary-philosophy"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Identity Over Time",
          "https://plato.stanford.edu/entries/identity-time/"
        ]
      ],
      [
        [
          "OpenStax · Introduction to Philosophy, An Overview of Contemporary Philosophy",
          "https://openstax.org/books/introduction-philosophy/pages/1-4-an-overview-of-contemporary-philosophy"
        ]
      ],
      [
        [
          "OpenStax · Introduction to Philosophy, An Overview of Contemporary Philosophy",
          "https://openstax.org/books/introduction-philosophy/pages/1-4-an-overview-of-contemporary-philosophy"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Consciousness",
          "https://plato.stanford.edu/entries/consciousness/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Speech Acts",
          "https://plato.stanford.edu/entries/speech-acts/"
        ]
      ],
      [
        [
          "Bertrand Russell · The Problems of Philosophy, chapter I",
          "https://standardebooks.org/ebooks/bertrand-russell/the-problems-of-philosophy/text/chapter-1"
        ]
      ]
    ]
  },
  {
    "id": "arguments",
    "period": "Foundations",
    "title": "How do arguments work?",
    "tags": [
      "Logic",
      "Argument",
      "Reading"
    ],
    "book": "classic-descartes-meditations",
    "sec": 11,
    "anchor": "I am in the habit of sleeping",
    "citation": "René Descartes, Meditations on First Philosophy, Meditation I, trans. John Veitch",
    "read": "Read the First Meditation from the paragraph that begins “Though this be true” to the one that says two and three make five. Write the dream argument as numbered steps, mark any premise you supply yourself, and decide which premise you would push on.",
    "sources": [
      [
        "forall x: Calgary · Arguments and validity",
        "https://forallx.openlogicproject.org/"
      ],
      [
        "Internet Encyclopedia of Philosophy · Timothy Shanahan, Deductive and Inductive Arguments",
        "https://iep.utm.edu/deductive-inductive-arguments/"
      ],
      [
        "Internet Encyclopedia of Philosophy · Bradley Dowden, Fallacies",
        "https://iep.utm.edu/fallacy/"
      ],
      [
        "Trudy Govier · Problems in Argument Analysis and Evaluation, chapter 7, A New Approach to Charity",
        "https://ecampusontario.pressbooks.pub/wsia062018/chapter/7/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Lex Newman, Descartes’ Epistemology, §3.1",
        "https://plato.stanford.edu/entries/descartes-epistemology/"
      ]
    ],
    "terms": [
      "validity",
      "soundness",
      "deduction",
      "induction",
      "affirming-consequent",
      "denying-antecedent"
    ],
    "sections": [
      [
        "Premises and conclusions",
        "Every branch runs on argument, and logic is the study of argument itself. In the philosopher’s sense, an argument is a set of claims in which some, the premises, are offered as reasons to accept another, the conclusion. Raised voices are optional.",
        "Arguments in real writing are rarely laid out neatly, so the first skill is reconstruction: finding the conclusion and listing the reasons in plain words. Take this sentence: “The orchestra should get the room, since it has nowhere else to practise.” The conclusion is that the orchestra should get the room. The stated premise is that it has nowhere else to practise. A link is missing, a premise that connects the two: when other things are equal, a group with no alternative deserves priority. Arguments often leave their most controversial step unstated, and writing it down shows you exactly where to push.",
        "When you reconstruct an argument, mark any premise you supplied yourself, so you never put words in an author’s mouth. Then check what each sentence is doing. Some sentences explain how a person came to believe something without giving anyone else a reason to believe it, and those do not count as premises."
      ],
      [
        "Valid, true and sound",
        "An argument is valid when its premises could not all be true while its conclusion is false. Validity concerns the link between premises and conclusion. It says nothing about whether the premises are actually true. An argument that is valid and has true premises is called sound.",
        "Here is an example. Everything in this room is made of wood. The lamp is in this room. So the lamp is made of wood. That argument is valid: if the first two claims were true, the third would have to be. Now look at the lamp and find that it is steel. The argument is still valid; it is unsound, because the first premise is false. Checking the reasoning and checking the facts are two separate jobs.",
        "To show that an argument is invalid, describe one possible situation in which the premises are true and the conclusion is false. One counterexample is enough. Consider: every moving performance gets applause; this performance got applause; so it was moving. The inference fails, because an audience can applaud a dull performance out of politeness. Some arguments aim lower than certainty. A forecast built from past weather claims only that rain is likely. Ask first how strong a conclusion the author claims, then whether the reasons deliver that much."
      ],
      [
        "Forms that hold and forms that fail",
        "Many arguments are valid because of their shape, their form, whatever they happen to be about. Take this one: if it rained last night, the street is wet; it rained last night; so the street is wet. Logicians call this pattern modus ponens: if P then Q; P; so Q. In “if P then Q”, P is called the antecedent and Q the consequent. Any argument with that shape is valid, whatever P and Q stand for. A second valid pattern, modus tollens, runs the other way: if P then Q; not Q; so not P. If it rained, the street is wet; the street is dry; so it did not rain.",
        "Two patterns look almost the same and fail. Affirming the consequent runs: if P then Q; Q; so P. The street is wet, so it rained? A burst water main or a street-cleaning truck would wet it too. Denying the antecedent runs: if P then Q; not P; so not Q. It did not rain, so the street is dry? The street-cleaning truck again. Both are formal fallacies: mistakes you can see from the form alone, before you know anything about streets.",
        "The applause argument in the last section had the first of these broken shapes: if a performance is moving, it gets applause; this one got applause; so it was moving. Knowing the forms gives you a shortcut. When the only shape you can find in an argument is a broken one, you can usually build a counterexample by imagining another way the second claim could have come true. Here, politeness does it."
      ],
      [
        "Deduction and induction",
        "The forms in the last section aim at certainty: if the premises are true, the conclusion must be. Many good arguments aim lower. For a long time every swan Europeans had seen was white, and they took it that all swans are white. Then, in the seventeenth century, Dutch sailors saw black swans in Western Australia. The premises were true and the conclusion false, and the reasoning was still reasonable for its time. Such arguments are judged by strength: an argument is strong when its premises make its conclusion likely, and weak when they do not.",
        "A strong argument with true premises is called cogent, the counterpart of a sound argument. Strength comes in degrees, and new information can weaken an argument without making any premise false: add that the observers had looked only in Europe, and the swan argument looks much weaker. Validity behaves differently. Adding premises never makes a valid argument invalid, because the old premises still guarantee the conclusion.",
        "Philosophers disagree about where the line between deductive and inductive arguments falls. Some go by what the person arguing intends, others by how much support the premises actually give. Timothy Shanahan, surveying these accounts in the Internet Encyclopedia of Philosophy, finds problems with each and suggests that we do better to drop the classification and simply ask of any argument whether it is valid, and if it is not, how strong it is. For reading, the questions come to the same thing: how much does the author claim, and do the reasons deliver that much?"
      ],
      [
        "Reading charitably",
        "Real arguments come with gaps, and you will often have a choice about how to fill them. The principle of charity says that when a passage allows several readings, you should choose the one that makes the argument strongest. The reason is practical as well as fair. Refuting a weak version of a view that nobody holds teaches you nothing about the view.",
        "Charity has limits. The philosopher Trudy Govier, who has written widely on how arguments are analysed, warns that a strong principle of charity gives the reader too much licence to change what was actually said, and can cover up real carelessness. She defends a moderate version: use charity when the wording, the context and the logical pattern leave several readings equally open. If an author says something clearly and without qualification, quietly rewriting it into a safer claim is a misreading.",
        "In practice, reconstruction runs in four steps. State the conclusion in your own words. List the premises the author states. Add the fewest and most plausible premises that make the argument valid or strong, and mark them as yours. Then test each premise in turn, since that is where a valid argument stands or falls."
      ],
      [
        "A real argument: Descartes’ dream",
        "René Descartes’ Meditations on First Philosophy, published in 1641, is on your shelf in John Veitch’s translation. In the First Meditation Descartes sets out to doubt every belief he can find any reason to doubt, so that whatever survives can serve as a foundation. Then he thinks of dreams. He has often dreamt that he was dressed and sitting by the fire when he was in fact lying undressed in bed, and he writes that “there exist no certain marks by which the state of waking can ever be distinguished from sleep.”",
        "Here is one reconstruction. First: if there is no sure mark by which waking can be told from dreaming, I cannot be certain that what my senses show me now is real. Second: there is no sure mark by which waking can be told from dreaming. So I cannot be certain that what my senses show me now is real. Premise 1 is ours: Descartes never states it in these words, but the argument needs it. The argument has the form modus ponens, so it is valid; the work lies in the premises. Lex Newman, in the Stanford Encyclopedia of Philosophy, points out that the second premise rests on the claim that dreams can seem just like waking life. He also discusses an objection: comparing dreams with waking life seems to require telling them apart. Newman argues, from a passage in the Sixth Meditation, that Descartes escapes it by putting the premise in terms of what we think is waking or dreaming.",
        "Notice what the argument leaves standing. Descartes observes that “whether I am awake or dreaming, it remains true that two and three make five.” The dream doubt reaches beliefs that depend on the senses, and leaves simple arithmetic alone; to doubt arithmetic, Descartes needs a stronger doubt, which begins in the next paragraph.",
        "With these tools you can go back to the beginning. Some 2,700 years ago, in northern India, teachers began asking what lies beneath everything, the one who asks included, and answered with reasons others could question. A century or so later, Greek thinkers on the coast of what is now Turkey began asking what the world is made of. The next unit starts with both."
      ]
    ],
    "refs": [
      [
        [
          "forall x: Calgary · Arguments and validity",
          "https://forallx.openlogicproject.org/"
        ]
      ],
      [
        [
          "forall x: Calgary · Arguments and validity",
          "https://forallx.openlogicproject.org/"
        ]
      ],
      [
        [
          "Internet Encyclopedia of Philosophy · Timothy Shanahan, Deductive and Inductive Arguments",
          "https://iep.utm.edu/deductive-inductive-arguments/"
        ],
        [
          "Internet Encyclopedia of Philosophy · Bradley Dowden, Fallacies",
          "https://iep.utm.edu/fallacy/"
        ]
      ],
      [
        [
          "Internet Encyclopedia of Philosophy · Timothy Shanahan, Deductive and Inductive Arguments",
          "https://iep.utm.edu/deductive-inductive-arguments/"
        ]
      ],
      [
        [
          "Trudy Govier · Problems in Argument Analysis and Evaluation, chapter 7, A New Approach to Charity",
          "https://ecampusontario.pressbooks.pub/wsia062018/chapter/7/"
        ]
      ],
      [
        [
          "René Descartes · Meditations on First Philosophy, Meditation I, trans. John Veitch",
          "https://standardebooks.org/ebooks/rene-descartes/philosophical-works/john-veitch"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Lex Newman, Descartes’ Epistemology, §3.1",
          "https://plato.stanford.edu/entries/descartes-epistemology/"
        ]
      ]
    ]
  },
  {
    "id": "upanishads",
    "title": "The Upanishads: the self and everything",
    "tags": [
      "Indian",
      "Metaphysics",
      "Mind",
      "Epistemology"
    ],
    "period": "Ancient",
    "book": "course-upanishads",
    "sec": 2,
    "anchor": "Place this salt in water",
    "citation": "Chandogya Upanishad VI.12–13, trans. F. Max Müller",
    "read": "Read the father’s two demonstrations, the seed and the salt, in Müller’s translation. For each, write down what the son can see, what he cannot, and what the father concludes from the difference.",
    "terms": [],
    "sources": [
      [
        "Internet Encyclopedia of Philosophy · Brian Black, The Upaniṣads",
        "https://iep.utm.edu/upanisad/"
      ],
      [
        "The Upanishads, Part 1, trans. F. Max Müller (1879)",
        "https://www.sacred-texts.com/hin/sbe01/index.htm"
      ],
      [
        "The Upanishads, Part 2, trans. F. Max Müller (1884)",
        "https://www.sacred-texts.com/hin/sbe15/index.htm"
      ],
      [
        "Internet Encyclopedia of Philosophy · Shyam Ranganathan, Rāmānuja",
        "https://iep.utm.edu/ramanuja/"
      ],
      [
        "Patrick Olivelle · The Early Upaniṣads (Oxford, 1998)",
        "https://search.worldcat.org/en/title/38910098"
      ],
      [
        "Internet Encyclopedia of Philosophy · Valerie Stoker, Madhva",
        "https://iep.utm.edu/madhva/"
      ]
    ],
    "sections": [
      [
        "A son comes home too proud",
        "One of the oldest philosophical dialogues from India begins at home. Svetaketu left home at twelve to study the Vedas, the ancient hymns and ritual texts that a Brahmin family was expected to know. He came back at twenty-four having learned them all, and, as the text puts it, ‘conceited, considering himself well-read, and stern’. His father, Uddalaka Aruni, asks him one question.",
        {
          "k": "passage",
          "x": "3. His father said to him: ‘Svetaketu, as you are so conceited, considering yourself so well-read, and so stern, my dear, have you ever asked for that instruction by which we hear what cannot be heard, by which we perceive what cannot be perceived, by which we know what cannot be known?’\n\n4. ‘What is that instruction, Sir?’ he asked.\n\nThe father replied: ‘My dear, as by one clod of clay all that is made of clay is known, the difference being only a name, arising from speech, but the truth being that all is clay;",
          "cite": "Chandogya Upanishad VI.1.3–4, trans. F. Max Müller (1879)",
          "book": "course-upanishads",
          "sec": 1,
          "anchor": "have you ever asked for that instruction"
        },
        "Svetaketu has memorized a great deal. Uddalaka wants the one thing that, once known, makes everything else known. The examples point the way. A pot, a bowl and a brick look different and carry different names, yet know clay and you know what all of them are. The father calls the differences a matter of name, arising from speech. What the things are made of is the truth about them.",
        {
          "k": "think",
          "q": "Uddalaka’s examples suggest a method. If you wanted to know what everything is made of, what would you look for first?",
          "a": "His examples move from many products to the one material they share. Look for what stays the same across the differences: the clay in the pot, the bowl and the brick.\n\nGreek thinkers on the coast of what is now Turkey, a century or two later, asked a similar question, and also answered it by looking for an underlying stuff. That is the next module."
        },
        "The text that tells this story is the Chandogya Upanishad. The Upanishads are the last layer of the Vedas, the sacred literature of ancient India. The two oldest, the Brihadaranyaka and the Chandogya, are generally dated between about 700 and 500 BCE, earlier than the Buddha, and at least partly earlier than the first Greek philosophers. They were composed and handed down orally, in Sanskrit, probably by many authors, and they collect many voices: dialogues, debates and the teachings of named sages."
      ],
      [
        "The seed and the salt",
        "Uddalaka teaches through demonstrations. Two of them are the reading for this module, and they repay slow reading.",
        {
          "k": "passage",
          "x": "1. ‘Fetch me from thence a fruit of the Nyagrodha tree.’\n\n‘Here is one, Sir.’ ‘Break it.’\n\n‘It is broken, Sir.’\n\n‘What do you see there?’\n\n‘These seeds, almost infinitesimal.’\n\n‘Break one of them.’\n\n‘It is broken, Sir.’\n\n‘What do you see there?’\n\n‘Not anything, Sir.’\n\n2. The father said: ‘My son, that subtile essence which you do not perceive there, of that very essence this great Nyagrodha tree exists.",
          "cite": "Chandogya Upanishad VI.12.1–2, trans. F. Max Müller (1879)",
          "book": "course-upanishads",
          "sec": 2,
          "anchor": "Fetch me from thence"
        },
        {
          "k": "passage",
          "x": "1. ‘Place this salt in water, and then wait on me in the morning.’\n\nThe son did as he was commanded.\n\nThe father said to him: ‘Bring me the salt, which you placed in the water last night.’\n\nThe son having looked for it, found it not, for, of course, it was melted.\n\n2. The father said: ‘Taste it from the surface of the water. How is it?’\n\nThe son replied: ‘It is salt.’\n\n‘Taste it from the middle. How is it?’\n\nThe son replied: ‘It is salt.’\n\n‘Taste it from the bottom. How is it?’\n\nThe son replied ‘It is salt.’",
          "cite": "Chandogya Upanishad VI.13.1–2, trans. F. Max Müller (1879)",
          "book": "course-upanishads",
          "sec": 2,
          "anchor": "Place this salt in water"
        },
        "Look at how each demonstration works. In the first, Svetaketu breaks open a seed of the nyagrodha, the Indian banyan, and sees nothing inside, yet from that invisible something a tree grows wide enough to shade a village. In the second, the salt has vanished from sight, and every sip tells him it is there. In both, something real is present that the eye cannot find. The father calls it the subtile essence, the Sat, which Müller translates as the True.",
        {
          "k": "steps",
          "t": "The salt argument, step by step",
          "x": [
            "The salt cannot be seen in the water.",
            "Yet the water tastes of salt at the top, in the middle and at the bottom.",
            "So the salt is present throughout the water, though invisible.",
            "The finest essence of the world is like the salt."
          ],
          "c": "It is present in everything, you included, though no one can see it."
        },
        "Notice that step 4 carries the weight. The salt shows that something unseen can be present everywhere in a thing; it cannot show, by itself, that the world has such an essence. Uddalaka is teaching by analogy. An analogy shows what a claim means, and whether the claim is true needs further support. Much of the later Indian tradition is an argument about what that support could be."
      ],
      [
        "You are that",
        "Each demonstration ends with the same refrain: ‘That which is the subtile essence, in it all that exists has its self. It is the True. It is the Self, and thou, O Svetaketu, art it.’ In Sanskrit the last words are tat tvam asi, you are that. The refrain comes nine times in the father’s teaching, and the phrase became the most famous sentence in Indian philosophy.",
        {
          "k": "passage",
          "x": "3. ‘That which is the subtile essence, in it all that exists has its self. It is the True. It is the Self, and thou, O Svetaketu, art it.’\n\n‘Please, Sir, inform me still more,’ said the son.\n\n‘Be it so, my child,’ the father replied.",
          "cite": "Chandogya Upanishad VI.13.3, trans. F. Max Müller (1879)",
          "book": "course-upanishads",
          "sec": 2,
          "anchor": "Here also, in this body"
        },
        "What does it mean? The most influential answer came more than a thousand years later, in the eighth century CE, from Shankara, the great teacher of the Advaita, or non-dual, school of Vedanta. Shankara took the sentence as a strict identity: your true self, atman, is one and the same as brahman, the reality underlying everything. On his reading, the sense that you are a separate individual is the deepest mistake a person can make.",
        "Other readers took the relation differently. Later Vedanta teachers such as Ramanuja, who held that selves are real and distinct and yet belong to brahman as a body belongs to its soul, and Madhva, who held that the self depends on brahman while remaining distinct from it, built whole philosophies on those differences. Some modern scholars read the sentence more modestly still. Patrick Olivelle translates it ‘And that’s how you are, Svetaketu’: the son is made of the same fine essence as the salt water and the banyan. Brian Black, in the Internet Encyclopedia of Philosophy, reads it as linking the part to the whole, and notes that it was Shankara who took it as an identity of atman and brahman.",
        {
          "k": "think",
          "q": "Which reading would you choose, and what in the salt demonstration supports it?",
          "a": "The salt seems to favour the modest reading: salt water contains salt everywhere, and it is still water.\n\nAn Advaita reader would answer that the salt and the seed are images for a beginner, and that the refrain, repeated nine times, points past them. Notice what kind of dispute this is. Both sides argue from the wording and the context of the text, and both have to say what the images are for."
        }
      ],
      [
        "Why anything is dear",
        "The other oldest Upanishad, the Brihadaranyaka, is dominated by a sharper character, Yajnavalkya. He wins debates at the court of King Janaka of Videha, and he has two wives. As he prepares to leave home for the forest, he offers to divide his property between them. One of them, Maitreyi, asks a question that stops him.",
        {
          "k": "passage",
          "x": "2. Maitreyî said: ‘My Lord, if this whole earth, full of wealth, belonged to me, tell me, should I be immortal by it?’\n\n‘No,’ replied Yâgñavalkya; ‘like the life of rich people will be thy life. But there is no hope of immortality by wealth.’\n\n3. And Maitreyî said: ‘What should I do with that by which I do not become immortal? What my Lord knoweth (of immortality), tell that to me.’",
          "cite": "Brihadaranyaka Upanishad II.4.2–3, trans. F. Max Müller (1884)",
          "book": "course-upanishads",
          "sec": 3,
          "anchor": "if this whole earth"
        },
        "She has seen what wealth cannot do, and she asks him for what he knows. His answer opens with a list. Müller spells his name Yâgñavalkya and hers Maitreyî.",
        {
          "k": "passage",
          "x": "5. And he said: ‘Verily, a husband is not dear, that you may love the husband; but that you may love the Self, therefore a husband is dear.\n\n‘Verily, a wife is not dear, that you may love the wife; but that you may love the Self, therefore a wife is dear.\n\n‘Verily, sons are not dear, that you may love the sons; but that you may love the Self, therefore sons are dear.\n\n…\n\n‘Verily, everything is not dear that you may love everything; but that you may love the Self, therefore everything is dear.\n\n‘Verily, the Self is to be seen, to be heard, to be perceived, to be marked, O Maitreyî! When we see, hear, perceive, and know the Self, then all this is known.",
          "cite": "Brihadaranyaka Upanishad II.4.5, trans. F. Max Müller (1884), lines of the list left out where marked …",
          "book": "course-upanishads",
          "sec": 3,
          "anchor": "a husband is not dear"
        },
        "Read quickly, this sounds like a recommendation of selfishness: love your wife for your own sake. The rest of the passage points elsewhere. The Self Yajnavalkya means is the one he goes on to describe, the Self in which ‘all this’ is known, so that, as he says a few lines later, ‘all is that Self’. On this reading, whatever you love, you love because of the Self in it, and the one thing worth knowing is the Self behind every object of love."
      ],
      [
        "The knower cannot be known",
        "Then Yajnavalkya returns to the image of salt, and says something that bewilders his wife.",
        {
          "k": "passage",
          "x": "12. ‘As a lump of salt, when thrown into water, becomes dissolved into water, and could not be taken out again, but wherever we taste (the water) it is salt,--thus verily, O Maitreyî, does this great Being, endless, unlimited, consisting of nothing but knowledge, rise from out these elements, and vanish again in them. When he has departed, there is no more knowledge (name), I say, O Maitreyî.’ Thus spoke Yâgñavalkya.\n\n13. Then Maitreyî said: ‘Here thou hast bewildered me, Sir, when thou sayest that having departed, there is no more knowledge.’\n\nBut Yâgñavalkya replied: ‘O Maitreyî, I say nothing that is bewildering. This is enough, O beloved, for wisdom.\n\n‘For when there is as it were duality, then one sees the other, one smells the other, one hears the other, one salutes the other, one perceives the other, one knows the other; but when the Self only is all this, how should he smell another, how should he see another, how should he hear another, how should he salute another, how should he perceive another, how should he know another? How should he know Him by whom he knows all this? How, O beloved, should he know (himself), the Knower?’",
          "cite": "Brihadaranyaka Upanishad II.4.12–14, trans. F. Max Müller (1884)",
          "book": "course-upanishads",
          "sec": 3,
          "anchor": "As a lump of salt"
        },
        "The argument is short and strange, and it is one of the first in any tradition about the limits of self-knowledge. Seeing needs a seer and something seen; knowing needs a knower and something known. If the Self is what does all the knowing, it is always on the knower’s side. To know it as an object you would need a second knower behind it, and then the same question arises about that one.",
        {
          "k": "steps",
          "t": "The knower argument, step by step",
          "x": [
            "Whenever there is knowing, one thing knows another.",
            "The Self is that by which everything is known.",
            "If the Self were known as an object, something else would have to know it.",
            "There is no further knower behind the Self."
          ],
          "c": "The Self cannot be known as an object."
        },
        "Yajnavalkya makes the same point to a challenger at Janaka’s court, Ushasta, who asks him to point out the Self as plainly as one might point out a cow or a horse. His answer: you could not see the seer of sight.",
        {
          "k": "passage",
          "x": "Yâgñavalkya replied: ‘Thou couldst not see the (true) seer of sight, thou couldst not hear the (true) hearer of hearing, nor perceive the perceiver of perception, nor know the knower of knowledge. This is thy Self, who is within all.’",
          "cite": "Brihadaranyaka Upanishad III.4.2, trans. F. Max Müller (1884)",
          "book": "course-upanishads",
          "sec": 4,
          "anchor": "Thou couldst not see"
        },
        {
          "k": "think",
          "q": "Try it. Can you catch your own seeing as something you see? What do you find?",
          "a": "Most people find the things they see, the feel of their eyes, perhaps an image of themselves, and never the seeing itself. Yajnavalkya’s point is that the one who looks always stays behind the look."
        },
        "Philosophers keep returning to this puzzle. In the eighteenth century David Hume looked inward for his self and reported finding only perceptions, and Immanuel Kant argued that the ‘I’ that thinks is presupposed by experience and never appears in it as an object. Closer in time, the Upanishads and the Buddha will disagree over the same question: whether there is a Self to find at all. You will meet the Buddha in the next unit."
      ],
      [
        "Reasons, and women who ask for them",
        "Much of the Upanishads is ritual, praise and myth. These passages are philosophy because they argue. Uddalaka reasons from clay, seed and salt to a claim about everything. Yajnavalkya reasons from what knowing requires to a conclusion about the knower. Maitreyi presses him when his words seem to contradict themselves, and he has to answer. Women appear among the questioners: Maitreyi at home, and Gargi, who challenges Yajnavalkya in public debate at Janaka’s court.",
        {
          "k": "aside",
          "t": "Two ideas that last",
          "x": "Two ideas from these teachers run through the rest of Indian philosophy: that beneath the world’s variety there is one reality, brahman, and that the self, atman, is the key to knowing it. Later schools argue about how the two relate, and the Buddha, in a later module, denies that any lasting self can be found."
        },
        "A century or two later, far to the west, Greek thinkers in the port of Miletus were asking what everything is made of. That is the next module."
      ]
    ],
    "refs": [
      [
        [
          "Internet Encyclopedia of Philosophy · Brian Black, The Upaniṣads",
          "https://iep.utm.edu/upanisad/"
        ],
        [
          "The Upanishads, Part 1, trans. F. Max Müller (1879)",
          "https://www.sacred-texts.com/hin/sbe01/index.htm"
        ]
      ],
      [
        [
          "The Upanishads, Part 1, trans. F. Max Müller (1879)",
          "https://www.sacred-texts.com/hin/sbe01/index.htm"
        ],
        [
          "Internet Encyclopedia of Philosophy · Brian Black, The Upaniṣads",
          "https://iep.utm.edu/upanisad/"
        ]
      ],
      [
        [
          "Internet Encyclopedia of Philosophy · Brian Black, The Upaniṣads",
          "https://iep.utm.edu/upanisad/"
        ],
        [
          "The Upanishads, Part 1, trans. F. Max Müller (1879)",
          "https://www.sacred-texts.com/hin/sbe01/index.htm"
        ],
        [
          "Internet Encyclopedia of Philosophy · Shyam Ranganathan, Rāmānuja",
          "https://iep.utm.edu/ramanuja/"
        ],
        [
          "Patrick Olivelle · The Early Upaniṣads (Oxford, 1998)",
          "https://search.worldcat.org/en/title/38910098"
        ],
        [
          "Internet Encyclopedia of Philosophy · Valerie Stoker, Madhva",
          "https://iep.utm.edu/madhva/"
        ]
      ],
      [
        [
          "The Upanishads, Part 2, trans. F. Max Müller (1884)",
          "https://www.sacred-texts.com/hin/sbe15/index.htm"
        ],
        [
          "Internet Encyclopedia of Philosophy · Brian Black, The Upaniṣads",
          "https://iep.utm.edu/upanisad/"
        ]
      ],
      [
        [
          "The Upanishads, Part 2, trans. F. Max Müller (1884)",
          "https://www.sacred-texts.com/hin/sbe15/index.htm"
        ],
        [
          "Internet Encyclopedia of Philosophy · Brian Black, The Upaniṣads",
          "https://iep.utm.edu/upanisad/"
        ]
      ],
      [
        [
          "Internet Encyclopedia of Philosophy · Brian Black, The Upaniṣads",
          "https://iep.utm.edu/upanisad/"
        ]
      ]
    ],
    "unit": "beginnings",
    "short": "The Upanishads",
    "era": "c. 700–500 BCE",
    "year": -700,
    "region": "India",
    "place": "The Ganges plain, northern India",
    "people": [
      [
        "Uddalaka Aruni",
        "teacher in the Chandogya"
      ],
      [
        "Yajnavalkya",
        "teacher in the Brihadaranyaka"
      ],
      [
        "Maitreyi",
        "his wife, who questions him"
      ]
    ]
  },
  {
    "id": "milesians",
    "title": "Thales and Miletus: what is everything made of?",
    "tags": [
      "Greek",
      "Metaphysics",
      "Epistemology"
    ],
    "period": "Ancient",
    "book": "classic-aristotle-metaphysics",
    "sec": 1,
    "anchor": "Thales, the founder of this type",
    "citation": "Aristotle · Metaphysics I.3",
    "read": "Read Aristotle’s paragraph on Thales in Metaphysics I.3. Find the exact point where Aristotle stops reporting what Thales said and starts guessing why he said it.",
    "terms": [
      "metaphysics",
      "substance"
    ],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Presocratics",
        "https://plato.stanford.edu/entries/presocratics/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Aristotle Metaphysics",
        "https://plato.stanford.edu/entries/aristotle-metaphysics/"
      ]
    ],
    "sections": [
      [
        "The man who predicted an eclipse",
        "Early in the sixth century BCE, in the Greek port city of Miletus on the coast of what is now Turkey, a man named Thales is said to have predicted that the sun would go dark in the middle of the day. Herodotus, writing over a century later, reports that it happened during a battle between the Lydians and the Medes. Day turned to night, the armies stopped fighting, and the two sides made peace. Thales, Herodotus says, had told the Ionians in advance which year it would come. Historians still argue over whether anyone at the time could have made that prediction.",
        "Either way, Thales became the Greeks’ standard example of a wise man, and a standing joke too. Plato tells of him gazing up at the stars as he walked and falling into a well, while a servant girl laughed that he was so eager to know the heavens he could not see what lay at his feet. Aristotle tells the opposite kind of story. People mocked Thales for being poor, as if his poverty proved that philosophy was useless. So, reading the stars, he foresaw a large olive harvest, quietly rented every olive press in Miletus and Chios during the winter when they were cheap, and made a fortune when the harvest came. The point, Aristotle says, was to show that philosophers could be rich if they wanted to be.",
        "These stories were told long after Thales died, and nobody can check them. If Thales wrote anything, none of it survives. What made him matter to later philosophers was a single idea, which comes down to us through Aristotle.",
        {
          "k": "aside",
          "t": "In the same centuries",
          "x": "The Upanishad teachers of the last module worked in northern India in roughly these same centuries. Thales asked his question in a Greek trading port where merchants from Egypt, Phoenicia and the kingdoms of Asia Minor came and went, and later Greek writers liked to say he had studied in Egypt."
        }
      ],
      [
        "Before Thales: a family history of the world",
        "To see why that idea mattered, start with how Greeks explained the world before him. Around 700 BCE the poet Hesiod composed the Theogony, the birth of the gods. First came Chaos, a yawning gap; then Earth, Tartarus and Eros. Earth gave birth to Sky, and from them came generations of gods who quarrelled, overthrew one another and fought for power, until Zeus defeated the Titans and took his place as king.",
        "Hesiod explains the world as a family history. Things are arranged as they are because of who was born from whom and who defeated whom. That kind of explanation does real work. It tells you why Zeus rules and why Night and Earth have the places they do. It explains order through persons with desires and rivalries.",
        "The thinkers of Miletus asked a different kind of question: what underlying stuff do all things come from, and what do they turn back into? Later writers called what they were looking for the archē, a word that means both a beginning and a first principle. They kept the gods: Aristotle reports that Thales said all things are full of gods. The shape of the explanation changed: it now named a natural principle and offered reasons for it."
      ],
      [
        "Everything is water",
        "Aristotle, writing some two and a half centuries after Thales, looks back at the first philosophers in Book I of his Metaphysics. Most of them, he says, thought the only principles of things were material ones: a basic stuff that persists while its forms change. Thales, the founder of this kind of philosophy, said the principle is water. Aristotle adds that Thales also held that the earth rests on water.",
        {
          "k": "passage",
          "x": "Yet they do not all agree as to the number and the nature of these principles. Thales, the founder of this type of philosophy, says the principle is water (for which reason he declared that the earth rests on water), getting the notion perhaps from seeing that the nutriment of all things is moist, and that heat itself is generated from the moist and kept alive by it (and that from which they come to be is a principle of all things). He got his notion from this fact, and from the fact that the seeds of all things have a moist nature, and that water is the origin of the nature of moist things.",
          "cite": "Aristotle, Metaphysics I.3, trans. W. D. Ross",
          "book": "classic-aristotle-metaphysics",
          "sec": 1,
          "anchor": "Thales, the founder of this type"
        },
        "Then Aristotle does something worth watching closely. He offers reasons Thales might have had: the nourishment of all things is moist, heat itself seems to arise from moisture, and the seeds of all things are wet. Aristotle presents these as his own guesses. As far as we know, he had no book by Thales to consult, so the claim that Thales chose water is a report, and the reasons for the choice are Aristotle’s reconstruction.",
        "The guessed reasoning is still worth testing. Living things do depend on water: a seed without moisture never sprouts. To conclude that everything is water, though, you need a further premise, roughly that what living things need must also be what stones and fire are made of. That premise is far from obvious.",
        {
          "k": "steps",
          "t": "Aristotle’s guess at Thales’ reasoning",
          "x": [
            "The nourishment of all things is moist.",
            "The seeds of all things are moist.",
            "Supplied: what living things grow from and live on is what everything is made of."
          ],
          "c": "Water is the principle of all things."
        },
        {
          "k": "think",
          "q": "Which premise would you attack first, and with what example?",
          "a": "The supplied third premise is the weak point. Stones and fire do not grow or eat, so the fact that living things need water says nothing about them. Notice that the first two premises are reasonable observations, and the argument still fails: a valid-looking argument is only as good as its least plausible premise."
        },
        "The answer is wrong, and it changed the conversation anyway. Thales offered one natural principle to explain many things, with reasons anyone could inspect. That made it possible to disagree with him on the merits, and the next philosopher from Miletus did exactly that.",
        {
          "k": "aside",
          "t": "A soul in a stone",
          "x": "Aristotle reports one more saying of Thales, in his book On the Soul: that the magnet has a soul, because it moves iron. To Thales, it seems, whatever can move something has a kind of life in it. That fits the report that he said all things are full of gods."
        }
      ],
      [
        "Anaximander and the boundless",
        "Anaximander, a younger Milesian who may have been Thales’ pupil, is reported to have written the first Greek prose book about nature and to have drawn one of the first maps of the inhabited world. He also made a startling claim about the earth: it hangs in the middle of everything, supported by nothing. Aristotle explains the reasoning. Because the earth sits at the centre, at the same distance from everything around it, it has no more reason to move in one direction than in any other, so it stays put.",
        {
          "k": "passage",
          "x": "The earth swings free, held in its place by nothing. It stays where it is because of its equal distance from everything. Its shape is convex and round, and like a stone pillar. We are on one of the surfaces, and the other is on the opposite side.",
          "cite": "Hippolytus, Refutation I.6, trans. John Burnet (Early Greek Philosophy, chapter I)",
          "book": "classic-burnet-early",
          "sec": 5,
          "anchor": "The earth swings free"
        },
        {
          "k": "think",
          "q": "Why is Anaximander’s argument about the earth a step forward, even though his earth is shaped like a pillar?",
          "a": "Thales needed water to hold the earth up, and then something to hold the water up. Anaximander stops the regress with a reason: at the centre, the earth has no more reason to fall one way than another. He replaces a support with an argument from symmetry, and he implies there is no absolute up and down in the universe."
        },
        "Anaximander rejected Thales’ water, and an argument Aristotle reports without naming its author, usually taken to be Anaximander’s, suggests why. The world is full of opposites, hot and cold, wet and dry, and they keep encroaching on one another. If the source of everything were water, which is wet and cold, its qualities would long since have destroyed their opposites, fire among them. So the source must have none of those qualities. Anaximander called it the apeiron, the boundless or indefinite: an inexhaustible source, without limits and without any particular character, from which the opposites separate out.",
        {
          "k": "passage",
          "x": "Further, there cannot be a single, simple body which is infinite, either, as some hold, one distinct from the elements, which they then derive from it, nor without this qualification. For there are some who make this (i.e. a body distinct from the elements) the infinite, and not air or water, in order that the other things may not be destroyed by their infinity. They are in opposition one to another—air is cold, water moist, and fire hot—and therefore, if any one of them were infinite, the rest would have ceased to be by this time.",
          "cite": "Aristotle, Physics III.5, trans. John Burnet (Early Greek Philosophy, chapter I)",
          "book": "classic-burnet-early",
          "sec": 5,
          "anchor": "there cannot be a single, simple body which is infinite"
        },
        "One sentence of Anaximander survives, quoted many centuries later by the commentator Simplicius. Paraphrased, it says that things pay penalty and make amends to one another for their injustice, according to the ordering of time. Most scholars read it as describing the opposites taking turns: summer’s heat oversteps, and winter’s cold pays it back. The world stays in balance because no opposite wins for good.",
        {
          "k": "passage",
          "x": "And into that from which things take their rise they pass away once more, “as is ordained; for they make reparation and satisfaction to one another for their injustice according to the appointed time,” as he says in these somewhat poetical terms.",
          "cite": "Theophrastus, quoted by Simplicius, trans. John Burnet (Early Greek Philosophy, chapter I)",
          "book": "classic-burnet-early",
          "sec": 5,
          "anchor": "make reparation and satisfaction"
        },
        {
          "k": "aside",
          "t": "Human beings from fish",
          "x": "Anaximander also had a theory of where people came from. Human infants are helpless for years, so the first humans could not have survived as babies on their own. Later writers report his answer: the first humans grew inside fish-like creatures until they could look after themselves, and then came ashore. Burnet points out that this is one of the rare cases where an argument survives along with the conclusion."
        }
      ],
      [
        "Anaximenes and the mechanism of change",
        "The third Milesian, Anaximenes, named a familiar stuff as the source of everything: air. That can look like a step back from the boundless. His contribution was a mechanism. Anaximander had said the opposites separate out of the boundless without explaining how. Anaximenes said one process does all the work: air gets thinner or thicker.",
        "When air is thinned, it becomes fire. When it is condensed, it becomes wind; condensed further, cloud; then water; then earth; and finally stone. Every difference between kinds of thing becomes a difference in how tightly packed one stuff is.",
        {
          "k": "passage",
          "x": "When it is dilated so as to be rarer, it becomes fire; while winds, on the other hand, are condensed Air. Cloud is formed from Air by felting; and this, still further condensed, becomes water. Water, condensed still more, turns to earth; and when condensed as much as it can be, to stones.",
          "cite": "Hippolytus, Refutation I.7, trans. John Burnet (Early Greek Philosophy, chapter I)",
          "book": "classic-burnet-early",
          "sec": 5,
          "anchor": "When it is dilated so as to be rarer"
        },
        "Plutarch reports a piece of evidence Anaximenes offered. Breathe on your hand with your lips pressed together and the air feels cold; breathe with your mouth wide open and it feels warm. Compressed air is cold, relaxed air is warm, so density and temperature are linked. Try it. It is an early case of a philosopher pointing to something anyone can test in support of a theory of nature.",
        {
          "k": "passage",
          "x": "“Just as our soul, being air, holds us together, so do breath and air encompass the whole world.”",
          "cite": "Anaximenes, the one saying attributed to him, perhaps reworded by its reporter, as quoted in Burnet’s Early Greek Philosophy, chapter I",
          "book": "classic-burnet-early",
          "sec": 5,
          "anchor": "Just as our soul, being air"
        },
        {
          "k": "steps",
          "t": "From breath to a theory of everything",
          "x": [
            "Air from pursed lips feels cold; air from an open mouth feels warm.",
            "So compressed air is cold and relaxed air is warm.",
            "Different degrees of compression give air different qualities."
          ],
          "c": "One stuff, more or less compressed, could produce all the qualities and kinds of things in the world."
        }
      ],
      [
        "What the Milesians started",
        "All three answers are wrong. Nothing is made of water, a boundless stuff or condensed air. What they began has outlasted their answers. Each thinker looked for a single account of the world’s variety, explained it through natural processes, and gave reasons that others could examine. Each rejected the previous answer and kept the question. Disagreement became a way of making progress.",
        "It helps to know where all of this comes from. None of the Milesians’ own books survive. We know their views through later writers: Aristotle and his student Theophrastus, who collected earlier opinions, and commentators like Simplicius, who quoted them many centuries later. Scholars call the surviving quotations fragments and the reports of their views doxography, the recording of opinions. Reading early Greek philosophy always means asking who is reporting and why.",
        "Far to the east, in the same decades in which Anaximenes taught, a boy in the Chinese state of Lu was beginning a life of learning. His questions were about people: how to become good, and how to govern well. That is Confucius, the next module."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Presocratic Philosophy",
          "https://plato.stanford.edu/entries/presocratics/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Presocratic Philosophy",
          "https://plato.stanford.edu/entries/presocratics/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Aristotle’s Metaphysics",
          "https://plato.stanford.edu/entries/aristotle-metaphysics/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Presocratic Philosophy",
          "https://plato.stanford.edu/entries/presocratics/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Presocratic Philosophy",
          "https://plato.stanford.edu/entries/presocratics/"
        ],
        [
          "Internet Encyclopedia of Philosophy · Anaximander",
          "https://iep.utm.edu/anaximander/"
        ],
        [
          "John Burnet · Early Greek Philosophy, chapter I, The Milesian School",
          "https://www.gutenberg.org/ebooks/53693"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Presocratic Philosophy",
          "https://plato.stanford.edu/entries/presocratics/"
        ],
        [
          "John Burnet · Early Greek Philosophy, chapter I, The Milesian School",
          "https://www.gutenberg.org/ebooks/53693"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Presocratic Philosophy",
          "https://plato.stanford.edu/entries/presocratics/"
        ]
      ]
    ],
    "unit": "beginnings",
    "short": "Thales and Miletus",
    "era": "c. 585–525 BCE",
    "year": -585,
    "region": "Greece",
    "place": "Miletus, on the coast of what is now Turkey",
    "people": [
      [
        "Thales",
        "active 585 BCE"
      ],
      [
        "Anaximander",
        "c. 610–546 BCE"
      ],
      [
        "Anaximenes",
        "active c. 546 BCE"
      ]
    ]
  },
  {
    "id": "confucius",
    "title": "Confucius: learning to be humane",
    "tags": [
      "Chinese",
      "Ethics",
      "Politics",
      "Language"
    ],
    "period": "Ancient",
    "book": "course-analects",
    "sec": 6,
    "anchor": "What is necessary is to rectify names",
    "citation": "The Analects XIII.3 and XIII.18, trans. James Legge",
    "read": "Read Book XIII, chapters III and XVIII, in Legge’s translation. In the first, follow the chain Confucius draws from incorrect names to people who ‘do not know how to move hand or foot’. In the second, ask whose idea of uprightness each speaker holds, and what each would say about the other.",
    "terms": [],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Confucius",
        "https://plato.stanford.edu/entries/confucius/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Chinese Ethics",
        "https://plato.stanford.edu/entries/ethics-chinese/"
      ],
      [
        "The Analects, trans. James Legge (Project Gutenberg)",
        "https://www.gutenberg.org/ebooks/4094"
      ]
    ],
    "sections": [
      [
        "A teacher without a post",
        "In the decades when Anaximenes was teaching in Miletus, a boy named Kong Qiu was growing up in Lu, a small state in eastern China. Later generations called him Kongzi, Master Kong, and in the West he became Confucius. By the traditional dates he lived from 551 to 479 BCE, when the old royal house of Zhou had lost its real power and rival states competed by war and intrigue.",
        "Confucius wanted office, so that he could put good government into practice. He held office in Lu, though early sources disagree about how high he rose, and he spent years travelling between courts in search of a ruler who would take his advice. He never found one. He built a way of teaching. By the traditional account, his students and their students collected his sayings and conversations into the Analects, the book you will read from in this module. Some scholars think the text took its present shape centuries later.",
        {
          "k": "passage",
          "x": "The Master said, ‘At fifteen, I had my mind bent on learning.\n\n‘At thirty, I stood firm.\n\n‘At forty, I had no doubts.\n\n‘At fifty, I knew the decrees of Heaven.\n\n‘At sixty, my ear was an obedient organ for the reception of truth.\n\n‘At seventy, I could follow what my heart desired, without transgressing what was right.’",
          "cite": "The Analects II.4, trans. James Legge",
          "book": "course-analects",
          "sec": 2,
          "anchor": "At fifteen, I had my mind bent on learning"
        },
        "This is one of the few places where Confucius describes himself. Notice where the account ends. At seventy, what he wants and what is right have become the same thing. The whole of his ethics points toward that state: a person so well formed that doing right is no longer a struggle.",
        {
          "k": "passage",
          "x": "The Master said, ‘A transmitter and not a maker, believing in and loving the ancients, I venture to compare myself with our old P’ang.’",
          "cite": "The Analects VII.1, trans. James Legge",
          "book": "course-analects",
          "sec": 4,
          "anchor": "A transmitter and not a maker"
        },
        "Confucius presents himself as handing on the ways of the early Zhou rulers. Scholars point out that the transmitter changed what he transmitted, and the next sections show how."
      ],
      [
        "Learning, and knowing what you do not know",
        "The Analects opens with learning.",
        {
          "k": "passage",
          "x": "The Master said, ‘Is it not pleasant to learn with a constant perseverance and application?\n\n‘Is it not delightful to have friends coming from distant quarters?’\n\n‘Is he not a man of complete virtue, who feels no discomposure though men may take no note of him?’",
          "cite": "The Analects I.1, trans. James Legge",
          "book": "course-analects",
          "sec": 1,
          "anchor": "Is it not pleasant to learn"
        },
        "For Confucius, learning means study of the old texts and rites combined with constant reflection on your own conduct. Its aim is to become a better person, and its pleasure lies partly in the company of others who learn with you. The third line names a test: the learner keeps going when no one notices.",
        {
          "k": "passage",
          "x": "The Master said, ‘Yu, shall I teach you what knowledge is? When you know a thing, to hold that you know it; and when you do not know a thing, to allow that you do not know it;-- this is knowledge.’",
          "cite": "The Analects II.17, trans. James Legge",
          "book": "course-analects",
          "sec": 2,
          "anchor": "shall I teach you what knowledge is"
        },
        "Confucius defines knowledge partly as admitting what you do not know. On this account, knowing well includes an honest sense of where your knowledge ends, and a person who claims to know everything shows that he does not know what knowledge is.",
        {
          "k": "think",
          "q": "Confucius treats admitting what you do not know as part of knowledge. You will meet this idea again later in the course. Where?",
          "a": "In the module on Socrates you will meet a man who says he is wiser than others only because he does not think he knows what he does not know. Confucius and Socrates lived at opposite ends of Eurasia, a few generations apart, and give knowing your own ignorance a central place. They draw different lessons from it. Socrates questions others until they see their ignorance; Confucius sets his students to study."
        }
      ],
      [
        "Ren: becoming humane",
        "The central virtue of the Analects is ren. Translators struggle with it: humaneness, benevolence, goodness, perfect virtue. Legge uses several of these in different places, which can make it hard to see that one word lies behind them. Asked directly, Confucius gave a short answer.",
        {
          "k": "passage",
          "x": "Fan Ch’ih asked about benevolence. The Master said, ‘It is to love all men.’ He asked about knowledge. The Master said, ‘It is to know all men.’",
          "cite": "The Analects XII.22, trans. James Legge",
          "book": "course-analects",
          "sec": 5,
          "anchor": "asked about benevolence"
        },
        "Ren is care for others developed into a settled character. Asked for a single word to live by, Confucius chose shu, which Legge translates as reciprocity.",
        {
          "k": "passage",
          "x": "Tsze-kung asked, saying, ‘Is there one word which may serve as a rule of practice for all one’s life?’ The Master said, ‘Is not RECIPROCITY such a word? What you do not want done to yourself, do not do to others.’",
          "cite": "The Analects XV.23 (15.24 in some modern numberings), trans. James Legge",
          "book": "course-analects",
          "sec": 8,
          "anchor": "Is there one word which may serve as a rule"
        },
        "The rule resembles what Europeans later called the golden rule, phrased as a restriction: do not impose on others what you would not want. It asks for imagination. To follow it you have to picture yourself in the other person’s place, which is why Confucius ties it so closely to ren.",
        "The person who has developed ren is a junzi. Legge translates it ‘superior man’; others say ‘gentleman’ or ‘exemplary person’. The word once meant the son of a ruler, a matter of birth. Confucius made it a matter of character, open to anyone who learns."
      ],
      [
        "Li: why ritual matters",
        "The second key word is li, ritual propriety: the forms of sacrifice to ancestors, greeting a guest, mourning a parent, addressing a superior. Legge translates it ‘propriety’ or ‘the rules of propriety’. To modern readers, ritual can sound like empty etiquette. Confucius thought it was how humaneness takes shape in a life.",
        {
          "k": "passage",
          "x": "Yen Yuan asked about perfect virtue. The Master said, ‘To subdue one’s self and return to propriety, is perfect virtue. If a man can for one day subdue himself and return to propriety, all under heaven will ascribe perfect virtue to him. Is the practice of perfect virtue from a man himself, or is it from others?’\n\nYen Yuan said, ‘I beg to ask the steps of that process.’ The Master replied, ‘Look not at what is contrary to propriety; listen not to what is contrary to propriety; speak not what is contrary to propriety; make no movement which is contrary to propriety.’",
          "cite": "The Analects XII.1, trans. James Legge",
          "book": "course-analects",
          "sec": 5,
          "anchor": "return to propriety, is perfect virtue"
        },
        "Practising the forms attentively trains a person’s feelings, as scales train a musician’s hands. A bow to a guest, done with care, makes respect visible and teaches the one who bows to feel it. That is why the same passage asks whether perfect virtue comes from oneself or from others: the forms are shared, and the work of living them is one’s own.",
        {
          "k": "passage",
          "x": "The Master said, ‘If a man be without the virtues proper to humanity, what has he to do with the rites of propriety? If a man be without the virtues proper to humanity, what has he to do with music?’",
          "cite": "The Analects III.3, trans. James Legge",
          "book": "course-analects",
          "sec": 3,
          "anchor": "If a man be without the virtues proper to humanity"
        },
        "Ritual without ren is worthless, and Confucius said so sharply. Ren without ritual, on his view, lacks a form in which to show itself and to be learned. The two are meant to grow together."
      ],
      [
        "Names, roles and a stolen sheep",
        "Asked what he would do first if given a government to run, Confucius said he would rectify names, an answer that puzzled even his disciples.",
        {
          "k": "passage",
          "x": "The Master replied, ‘What is necessary is to rectify names.’\n\n‘So, indeed!’ said Tsze-lu. ‘You are wide of the mark! Why must there be such rectification?’\n\nThe Master said, ‘How uncultivated you are, Yu! A superior man, in regard to what he does not know, shows a cautious reserve.\n\n‘If names be not correct, language is not in accordance with the truth of things. If language be not in accordance with the truth of things, affairs cannot be carried on to success.\n\n‘When affairs cannot be carried on to success, proprieties and music will not flourish. When proprieties and music do not flourish, punishments will not be properly awarded. When punishments are not properly awarded, the people do not know how to move hand or foot.",
          "cite": "The Analects XIII.3, trans. James Legge",
          "book": "course-analects",
          "sec": 6,
          "anchor": "What is necessary is to rectify names"
        },
        {
          "k": "steps",
          "t": "From names to disorder",
          "x": [
            "If names do not fit things, what people say does not match how things are.",
            "If speech does not match things, affairs fail.",
            "If affairs fail, rites and music decline.",
            "If rites and music decline, punishments are misapplied."
          ],
          "c": "The people do not know how to act. Government starts with using words correctly."
        },
        "Names here include titles and roles. Asked about government by the Duke of Qi, Confucius answered that there is government ‘when the prince is prince, and the minister is minister; when the father is father, and the son is son’. A ruler who does not act as a ruler should, or a son who does not act as a son should, wears a name he does not live up to.",
        "Roles bring duties, and the duties can collide with law. One passage of the Analects makes a sharp test case.",
        {
          "k": "passage",
          "x": "The Duke of Sheh informed Confucius, saying, ‘Among us here there are those who may be styled upright in their conduct. If their father have stolen a sheep, they will bear witness to the fact.’\n\nConfucius said, ‘Among us, in our part of the country, those who are upright are different from this. The father conceals the misconduct of the son, and the son conceals the misconduct of the father. Uprightness is to be found in this.’",
          "cite": "The Analects XIII.18, trans. James Legge",
          "book": "course-analects",
          "sec": 6,
          "anchor": "If their father have stolen a sheep"
        },
        "Confucius locates uprightness in father and son covering for each other. Readers ever since have argued about this passage. Does Confucius think theft should go unpunished? Many interpreters say no: the passage concerns what a son owes his father, and leaves the state with its own work to do. It shows clearly how Confucian ethics differs from an ethics of impartial rules. Your duties depend on who you are to the other person. The disciple Youzi calls filial piety, xiao, the root of humaneness, and a son who testifies against his father has cut that root."
      ],
      [
        "Governing by example",
        "Confucius had a theory of government to match his ethics, and it rests on a claim about how people change.",
        {
          "k": "passage",
          "x": "The Master said, ‘If the people be led by laws, and uniformity sought to be given them by punishments, they will try to avoid the punishment, but have no sense of shame.\n\n‘If they be led by virtue, and uniformity sought to be given them by the rules of propriety, they will have the sense of shame, and moreover will become good.’",
          "cite": "The Analects II.3, trans. James Legge",
          "book": "course-analects",
          "sec": 2,
          "anchor": "If the people be led by laws"
        },
        {
          "k": "passage",
          "x": "Chi K’ang asked Confucius about government, saying, ‘What do you say to killing the unprincipled for the good of the principled?’ Confucius replied, ‘Sir, in carrying on your government, why should you use killing at all? Let your evinced desires be for what is good, and the people will be good. The relation between superiors and inferiors, is like that between the wind and the grass. The grass must bend, when the wind blows across it.’",
          "cite": "The Analects XII.19, trans. James Legge",
          "book": "course-analects",
          "sec": 5,
          "anchor": "Let your evinced desires be for what is good"
        },
        "Punishment teaches people how to avoid being caught. Example and custom change what they want to do. The ruler’s character spreads through the people the way wind moves through grass. Critics, then and now, ask whether this is realistic. A later Chinese school, the Legalists, answered that clear laws and certain punishments work better than any ruler’s example.",
        {
          "k": "think",
          "q": "Is Confucius right that punishment teaches people to avoid being caught, while example teaches them to be good? Think of a rule you follow because you agree with it, and one you follow only because of a penalty.",
          "a": "Most people find that rules they have taken to heart are kept when no one is watching, and penalty-backed rules are kept when someone is. That supports Confucius’s claim about shame. It leaves open his further claim, that a ruler’s example can do the work for a whole state."
        },
        "One more saying shows the edges of his kindness. Asked whether injury should be repaid with kindness, Confucius answered: ‘With what then will you recompense kindness? Recompense injury with justice, and recompense kindness with kindness.’ The Daodejing, which you meet in a later unit, takes the other side. The next Greek thinker, Heraclitus, was working in Ephesus in the years of Confucius’s old age, on a very different question: what holds the world together."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Confucius",
          "https://plato.stanford.edu/entries/confucius/"
        ],
        [
          "The Analects, trans. James Legge (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/4094"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Confucius",
          "https://plato.stanford.edu/entries/confucius/"
        ],
        [
          "The Analects, trans. James Legge (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/4094"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Confucius",
          "https://plato.stanford.edu/entries/confucius/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Chinese Ethics",
          "https://plato.stanford.edu/entries/ethics-chinese/"
        ],
        [
          "The Analects, trans. James Legge (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/4094"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Confucius",
          "https://plato.stanford.edu/entries/confucius/"
        ],
        [
          "The Analects, trans. James Legge (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/4094"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Confucius",
          "https://plato.stanford.edu/entries/confucius/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Chinese Ethics",
          "https://plato.stanford.edu/entries/ethics-chinese/"
        ],
        [
          "The Analects, trans. James Legge (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/4094"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Confucius",
          "https://plato.stanford.edu/entries/confucius/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Chinese Ethics",
          "https://plato.stanford.edu/entries/ethics-chinese/"
        ],
        [
          "The Analects, trans. James Legge (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/4094"
        ]
      ]
    ],
    "unit": "beginnings",
    "short": "Confucius",
    "era": "trad. 551–479 BCE",
    "year": -551,
    "region": "China",
    "place": "The state of Lu, in what is now Shandong",
    "people": [
      [
        "Kong Qiu, known as Confucius",
        "551–479 BCE"
      ]
    ]
  },
  {
    "id": "heraclitus",
    "title": "Heraclitus: the world as fire and river",
    "tags": [
      "Greek",
      "Metaphysics",
      "Epistemology"
    ],
    "period": "Ancient",
    "book": "classic-burnet-early",
    "sec": 7,
    "anchor": "You cannot step twice into the same rivers",
    "citation": "Heraclitus, fragments, trans. John Burnet (Early Greek Philosophy, chapter III)",
    "read": "Read the river fragment in Burnet’s translation, numbered 41, 42. Burnet runs two ancient quotations together: “you cannot step twice into the same rivers”, close to the version Plato made famous and which Graham takes to be a later paraphrase, and “fresh waters are ever flowing in upon you”, from the fragment Graham accepts. Burnet leaves out that fragment’s opening words, which say the waters flow on those who step into the same rivers; put them back, then ask which half lets the river stay the same river.",
    "terms": [],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Daniel W. Graham, Heraclitus",
        "https://plato.stanford.edu/entries/heraclitus/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Presocratic Philosophy",
        "https://plato.stanford.edu/entries/presocratics/"
      ],
      [
        "John Burnet · Early Greek Philosophy, chapter III, Herakleitos of Ephesos",
        "https://www.gutenberg.org/ebooks/53693"
      ]
    ],
    "sections": [
      [
        "The riddler of Ephesus",
        "Around 500 BCE, in Ephesus, a wealthy city a short way up the coast from Miletus, Heraclitus wrote a book so compressed and paradoxical that later Greeks nicknamed him the Obscure. What survives is more than a hundred short sayings, quoted by other writers, and they read like riddles. The road up and the road down are one and the same. Sea water is the purest and the foulest: fish can drink it and live, while for people it is undrinkable and deadly. War is the father of all things.",
        "Ancient biographers add colour that cannot be checked: that he came from a leading family and gave up an inherited office to his brother, and that he deposited his book in the great temple of Artemis at Ephesus. The book itself seems to have opened with a complaint about his listeners.",
        {
          "k": "passage",
          "x": "Though this Word is true evermore, yet men are as unable to understand it when they hear it for the first time as before they have heard it at all. For, though all things come to pass in accordance with this Word, men seem as if they had no experience of them, when they make trial of words and deeds such as I set forth, dividing each thing according to its nature and showing how it truly is. But other men know not what they are doing when awake, even as they forget what they do in sleep.",
          "cite": "Heraclitus, fragment 2 in Burnet’s numbering (B1 in Diels–Kranz), trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 7,
          "anchor": "is true evermore, yet men are as unable"
        },
        "Burnet’s ‘Word’ translates logos, which can mean a word, an account, a reckoning or a proportion. Behind the riddles is a serious claim. Heraclitus says there is a logos, an account or underlying order, which holds for everything, and that most people fail to grasp it even after hearing it, like sleepers who each live in a private world.",
        {
          "k": "passage",
          "x": "It is wise to hearken, not to me, but to my Word, and to confess that all things are one.",
          "cite": "Heraclitus, fragment 1 in Burnet’s numbering (B50 in Diels–Kranz), trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 7,
          "anchor": "It is wise to hearken"
        }
      ],
      [
        "One and the same",
        "The order Heraclitus has in mind is one of opposites bound together. His examples come in several kinds, and it helps to sort them.",
        {
          "k": "passage",
          "x": "The sea is the purest and the impurest water. Fish can drink it, and it is good for them; to men it is undrinkable and destructive.",
          "cite": "Heraclitus, fragment 52 in Burnet’s numbering (B61 in Diels–Kranz), trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 7,
          "anchor": "The sea is the purest"
        },
        {
          "k": "passage",
          "x": "The way up and the way down is one and the same.",
          "cite": "Heraclitus, fragment 69 in Burnet’s numbering (B60 in Diels–Kranz), trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 7,
          "anchor": "The way up and the way down"
        },
        {
          "k": "passage",
          "x": "Men do not know how what is at variance agrees with itself. It is an attunement of opposite tensions, like that of the bow and the lyre.",
          "cite": "Heraclitus, fragment 45 in Burnet’s numbering (B51 in Diels–Kranz), trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 7,
          "anchor": "Men do not know how what is at variance"
        },
        "In the first, one thing has opposite properties for different creatures: sea water is good for fish and deadly for people. In the second, one thing is described in opposite ways from different points of view: a road up a hill is the road down it. The third goes deepest. A strung bow or lyre holds together because its parts pull against one another; slacken the string and the instrument stops working. On this picture, opposition is what holds a thing together.",
        {
          "k": "think",
          "q": "Find a pair of opposites in your own day that belong to one thing. Which of Heraclitus’ three kinds is it?",
          "a": "A staircase you climb in the morning and descend at night is the road up and the road down. Medicine that heals in one dose and harms in ten is the sea water. A tug-of-war that stays still while both teams pull hard is the bow: its stillness is made of opposing efforts.\n\nThe third kind is the philosophically interesting one, because it makes stability itself depend on conflict."
        }
      ],
      [
        "An ever-living fire",
        "The Milesians had asked what single stuff underlies change. On Aristotle’s reading, Heraclitus’ candidate was fire.",
        {
          "k": "passage",
          "x": "This world, which is the same for all, no one of gods or men has made; but it was ever, is now, and ever shall be an ever-living Fire, with measures kindling, and measures going out.",
          "cite": "Heraclitus, fragment 20 in Burnet’s numbering (B30 in Diels–Kranz), trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 7,
          "anchor": "which is the same for all, no one of gods"
        },
        {
          "k": "passage",
          "x": "All things are an exchange for Fire, and Fire for all things, even as wares for gold and gold for wares.",
          "cite": "Heraclitus, fragment 22 in Burnet’s numbering (B90 in Diels–Kranz), trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 7,
          "anchor": "All things are an exchange for Fire"
        },
        "Heraclitus himself called the world an ever-living fire, kindled in measures and going out in measures. Fire is a good emblem for his view. A flame looks like one steady thing, yet it exists only by consuming fuel and giving off smoke every moment. Its stability is a pattern in constant exchange. The comparison with gold adds the idea of measure: in trade, goods change hands, and the value is conserved.",
        "Hot and cold, day and night, life and death depend on one another. Take away the struggle between them and the world would fall apart, so strife keeps things in being. Heraclitus said so in his own sharp way.",
        {
          "k": "passage",
          "x": "War is the father of all and the king of all; and some he has made gods and some men, some bond and some free.",
          "cite": "Heraclitus, fragment 44 in Burnet’s numbering (B53 in Diels–Kranz), trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 7,
          "anchor": "War is the father of all"
        },
        {
          "k": "passage",
          "x": "Homer was wrong in saying: “Would that strife might perish from among gods and men!” He did not see that he was praying for the destruction of the universe; for, if his prayer were heard, all things would pass away....",
          "cite": "Heraclitus, fragment 43 in Burnet’s numbering (a report in Aristotle’s Eudemian Ethics, A22 in Diels–Kranz), trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 7,
          "anchor": "Homer was wrong in saying"
        }
      ],
      [
        "Stepping into rivers",
        "Heraclitus’ most famous saying is that you cannot step into the same river twice. That exact line may never have been his. Plato reports it as Heraclitus’ view, adding that all things pass and nothing stays. Many scholars, including Daniel Graham in the Stanford Encyclopedia, think the genuine fragment is a different sentence, which says that as people step into the same rivers, different waters flow past them.",
        {
          "k": "passage",
          "x": "You cannot step twice into the same rivers; for fresh waters are ever flowing in upon you.",
          "cite": "Heraclitus, fragment 41, 42 in Burnet’s numbering (B91 joined to part of B12 in Diels–Kranz), trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 7,
          "anchor": "You cannot step twice into the same rivers"
        },
        "The difference matters. Plato’s version says the river is never the same, so nothing is stable. The other version says the rivers are the same, while the waters keep changing. Read that way, it makes a subtler point: a river stays one river because its water keeps moving. Stop the flow and you have a pond, or a dry bed. The identity of the river depends on change in its parts.",
        {
          "k": "steps",
          "t": "The river on Graham’s reading",
          "x": [
            "People step into the same rivers.",
            "Different waters keep flowing past them.",
            "If the waters stopped flowing, what remained would be a pond or a dry bed, and no river."
          ],
          "c": "The river is the same river because its waters change."
        },
        "Plato’s reading had followers. Aristotle tells of Cratylus, an admirer of Heraclitus, who went further than his master: you cannot step into the same river even once, he said, and in the end he would only move his finger, since anything he said would already be out of date.",
        "This is also a lesson in how to read ancient philosophy. Heraclitus’ words survive only inside other people’s books. Some writers quoted him; others paraphrased him in their own vocabulary, and the paraphrases can drift. A fragment is a quotation preserved by a later author; a testimony is a report about what someone thought. Before arguing with Heraclitus, it is worth asking which of the two you are holding."
      ],
      [
        "What it takes to understand",
        "If the world’s order is hidden in plain sight, how does anyone come to see it? Heraclitus is scornful of those who pile up information.",
        {
          "k": "passage",
          "x": "The learning of many things teacheth not understanding, else would it have taught Hesiod and Pythagoras, and again Xenophanes and Hekataios.",
          "cite": "Heraclitus, fragment 16 in Burnet’s numbering (B40 in Diels–Kranz), trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 7,
          "anchor": "The learning of many things"
        },
        {
          "k": "passage",
          "x": "Nature loves to hide.",
          "cite": "Heraclitus, fragment 10 in Burnet’s numbering (B123 in Diels–Kranz), trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 7,
          "anchor": "Nature loves to hide"
        },
        {
          "k": "passage",
          "x": "The waking have one common world, but the sleeping turn aside each into a world of his own.",
          "cite": "Heraclitus, fragment 95 in Burnet’s numbering (B89 in Diels–Kranz), trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 7,
          "anchor": "The waking have one common world"
        },
        "Put together, these sayings make a theory of knowledge in miniature. Understanding means grasping the pattern that connects the facts, and the pattern does not announce itself. The truth is common, open to anyone awake, yet people retreat into private opinions as if dreaming. Heraclitus also turns the question inward. ‘I have sought for myself,’ he says in another fragment, and in a third, ‘Man’s character is his fate.’",
        {
          "k": "think",
          "q": "Heraclitus criticises Pythagoras for learning many things without understanding. What would show that someone understands a subject?",
          "a": "One test is whether they can say how the facts hang together, and use that to handle a case they have never seen. That is close to what Heraclitus means by grasping the logos: seeing the one account that holds for all the particular things."
        }
      ],
      [
        "A challenge to the next thinker",
        "Heraclitus left Greek philosophy with a picture of a world that holds together through change: identity as a stable pattern in constant flow, opposites bound in tension, a common order most people sleep through. The next Greek thinker in this unit, Parmenides, argues almost the reverse. Real being, he says, cannot change at all.",
        "Parmenides complains about ‘two-headed’ mortals for whom things are and are not, the same and not the same. Some scholars have heard Heraclitus in that complaint; others doubt that Parmenides had any one thinker in mind. Either way, the two of them define the problem the rest of Greek philosophy has to solve: how anything can change and still be what it is."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Daniel W. Graham, Heraclitus",
          "https://plato.stanford.edu/entries/heraclitus/"
        ],
        [
          "John Burnet · Early Greek Philosophy, chapter III, Herakleitos of Ephesos",
          "https://www.gutenberg.org/ebooks/53693"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Daniel W. Graham, Heraclitus",
          "https://plato.stanford.edu/entries/heraclitus/"
        ],
        [
          "John Burnet · Early Greek Philosophy, chapter III, Herakleitos of Ephesos",
          "https://www.gutenberg.org/ebooks/53693"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Daniel W. Graham, Heraclitus",
          "https://plato.stanford.edu/entries/heraclitus/"
        ],
        [
          "John Burnet · Early Greek Philosophy, chapter III, Herakleitos of Ephesos",
          "https://www.gutenberg.org/ebooks/53693"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Daniel W. Graham, Heraclitus",
          "https://plato.stanford.edu/entries/heraclitus/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Presocratic Philosophy",
          "https://plato.stanford.edu/entries/presocratics/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Daniel W. Graham, Heraclitus",
          "https://plato.stanford.edu/entries/heraclitus/"
        ],
        [
          "John Burnet · Early Greek Philosophy, chapter III, Herakleitos of Ephesos",
          "https://www.gutenberg.org/ebooks/53693"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Daniel W. Graham, Heraclitus",
          "https://plato.stanford.edu/entries/heraclitus/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Presocratic Philosophy",
          "https://plato.stanford.edu/entries/presocratics/"
        ]
      ]
    ],
    "unit": "beginnings",
    "short": "Heraclitus",
    "era": "c. 500 BCE",
    "year": -500,
    "region": "Greece",
    "place": "Ephesus, a short way up the coast from Miletus",
    "people": [
      [
        "Heraclitus",
        "active c. 500 BCE"
      ]
    ]
  },
  {
    "id": "parmenides",
    "title": "Parmenides and Zeno: can anything change?",
    "tags": [
      "Greek",
      "Metaphysics",
      "Logic"
    ],
    "period": "Ancient",
    "book": "classic-burnet-early",
    "sec": 8,
    "anchor": "One path only is left for us to speak of",
    "citation": "Parmenides, fragment 8, trans. John Burnet (Early Greek Philosophy, chapter IV)",
    "read": "Read fragment 8 of Parmenides’ poem in Burnet’s translation, from “One path only is left for us to speak of” to the rounded sphere. Mark each property the goddess proves of what is (uncreated, indivisible, immovable, complete) and, beside each, the reason she gives.",
    "terms": [],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · John Palmer, Parmenides",
        "https://plato.stanford.edu/entries/parmenides/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Nick Huggett, Zeno’s Paradoxes",
        "https://plato.stanford.edu/entries/paradox-zeno/"
      ],
      [
        "John Burnet · Early Greek Philosophy, chapter IV, Parmenides of Elea",
        "https://www.gutenberg.org/ebooks/53693"
      ],
      [
        "Aristotle · Physics VI.9, trans. R. P. Hardie and R. K. Gaye",
        "https://classics.mit.edu/Aristotle/physics.6.vi.html"
      ]
    ],
    "sections": [
      [
        "A goddess and a chariot",
        "Parmenides lived at Elea, a Greek colony in southern Italy, in the early fifth century BCE. He wrote philosophy in the form of an epic poem. In its opening, a young man rides a chariot through the gates of night and day to meet a goddess, who promises to teach him the unshaken truth and also the opinions of mortals, in which there is no true reliance.",
        {
          "k": "passage",
          "x": "The car that bears me carried me as far as ever my heart desired, since it brought me and set me on the renowned way of the goddess, which alone leads the man who knows through all things. On that way was I borne along; for on it did the wise steeds carry me, drawing my car, and maidens showed the way.",
          "cite": "Parmenides, fragment 1, trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 8,
          "anchor": "The car that bears me"
        },
        {
          "k": "passage",
          "x": "Welcome, O youth, that comest to my abode on the car that bears thee tended by immortal charioteers! It is no ill chance, but right and justice that has sent thee forth to travel on this way. Far, indeed, does it lie from the beaten track of men! Meet it is that thou shouldst learn all things, as well the unshaken heart of well-rounded truth, as the opinions of mortals in which is no true belief at all.",
          "cite": "Parmenides, fragment 1, trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 8,
          "anchor": "Welcome, O youth"
        },
        "His dates come from a clue in Plato. In the dialogue named after him, Plato has Parmenides visit Athens at about sixty-five, when Socrates is ‘quite young’, around twenty. Working back from Socrates’ death in 399 BCE, John Palmer, in the Stanford Encyclopedia, puts Parmenides’ birth at about 515 BCE. Roughly 160 lines of the poem survive, quoted by later writers, out of an original that may have run to some 800.",
        {
          "k": "aside",
          "t": "Why a poem?",
          "x": "Greek wisdom had long come in verse, from Homer and Hesiod. Casting the argument as a goddess’s speech gives it authority, and the goddess still tells the young man to judge her words by argument. The poem’s form and its method pull in different directions, and that tension is part of its interest."
        }
      ],
      [
        "Two roads",
        "The goddess says there are only two roads an inquiry could take. On the first, what you are investigating is, and it cannot fail to be. On the second, it is not. She closes the second road at once. You could never come to know what is not, she says, and you could never point it out. Pure nothing gives thought nothing to think about.",
        {
          "k": "passage",
          "x": "Come now, I will tell thee—and do thou hearken to my saying and carry it away—the only two ways of search that can be thought of. The first, namely, that It is, and that it is impossible for it not to be, is the way of belief, for truth is its companion. The other, namely, that It is not, and that it must needs not be,—that, I tell thee, is a path that none can learn of at all. For thou canst not know what is not—that is impossible—nor utter it; for it is the same thing that can be thought and that can be.",
          "cite": "Parmenides, fragments 4–5 in Burnet’s numbering (B2–B3 in Diels–Kranz), trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 8,
          "anchor": "Come now, I will tell thee"
        },
        {
          "k": "steps",
          "t": "Closing the road of “it is not”",
          "x": [
            "Whatever can be thought or spoken of must be something.",
            "What is not is nothing.",
            "So what is not can be neither thought nor spoken of."
          ],
          "c": "An inquiry into what is not can never get started."
        },
        "That sounds harmless. Its consequences are drastic. Ordinary thinking, the goddess says, wanders along a third road that mixes the two: things are and are not, come to be and pass away, are here and then not here. Mortals, she says, wander two-headed (Burnet translates ‘two-faced’), carried along deaf and blind. Parmenides is about to argue that most of what we believe about the world travels this confused road.",
        {
          "k": "passage",
          "x": "I hold thee back from this first way of inquiry, and from this other also, upon which mortals knowing naught wander two-faced; for helplessness guides the wandering thought in their breasts, so that they are borne along stupefied like men deaf and blind. Undiscerning crowds, in whose eyes it is, and is not, the same and not the same, and all things travel in opposite directions!",
          "cite": "Parmenides, fragment 6, trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 8,
          "anchor": "upon which mortals knowing naught"
        }
      ],
      [
        "Nothing comes from nothing",
        "If what is cannot come from what is not, then what is was never born and can never perish. Parmenides’ goddess asks the obvious question about any supposed beginning: where would it have come from? It cannot have come from what is not, because what is not cannot be thought or spoken of. And what need would have made it start at one moment instead of another? Nothing could have prompted it.",
        {
          "k": "passage",
          "x": "One path only is left for us to speak of, namely, that It is. In it are very many tokens that what is is uncreated and indestructible; for it is complete, immovable, and without end. Nor was it ever, nor will it be; for now it is, all at once, a continuous one. For what kind of origin for it wilt thou look for? In what way and from what source could it have drawn its increase? I shall not let thee say nor think that it came from what is not; for it can neither be thought nor uttered that anything is not. And, if it came from nothing, what need could have made it arise later rather than sooner?",
          "cite": "Parmenides, fragment 8, trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 8,
          "anchor": "One path only is left for us to speak of"
        },
        "The same reasoning rules out change, motion and division. On a common reconstruction, to move, a thing would have to go where it is not. To change, it would have to become what it was not. To be divided, it would need gaps of nothing inside it. What is, the goddess concludes, is whole, unmoving and complete, like a well-rounded sphere, equally balanced in every direction.",
        {
          "k": "think",
          "q": "The goddess asks what need could have made what is arise later rather than sooner. Why is that question an argument?",
          "a": "If something began at one moment, there should be a reason why then and not at another moment. Before it existed, there was nothing to supply such a reason. So a beginning would be an event with no possible explanation, and the goddess counts that as a reason to deny it. Philosophers later called this kind of reasoning the principle of sufficient reason."
        },
        {
          "k": "passage",
          "x": "Since, then, it has a furthest limit, it is complete on every side, like the mass of a rounded sphere, equally poised from the centre in every direction; for it cannot be greater or smaller in one place than in another.",
          "cite": "Parmenides, fragment 8, trans. John Burnet",
          "book": "classic-burnet-early",
          "sec": 8,
          "anchor": "like the mass of a rounded sphere"
        }
      ],
      [
        "Truth, and the opinions of mortals",
        "Parmenides did not stop there. The second part of his poem, now mostly lost, gives an account of the world as mortals experience it, built from two forms, light and night. It contains real astronomy: Parmenides seems to have recognized that the moon shines with light borrowed from the sun. Scholars still disagree about why a philosopher who argued that change is impossible went on to describe a changing cosmos in such detail.",
        "The disagreement is about what the first part claims. On the strict monist reading, Parmenides holds that only one unchanging thing exists and that the world of change is a deception. On the meta-principle reading, associated with Alexander Mourelatos and Patricia Curd, he is describing what anything fundamental would have to be like, and leaves room for more than one such thing. John Palmer, who wrote the Stanford Encyclopedia entry, favours a modal reading: Parmenides distinguishes what must be, what must not be, and what is but need not be, and the second part is his account of the things that change.",
        {
          "k": "think",
          "q": "Which reading makes the second part of the poem easiest to explain? Which makes the first part most powerful?",
          "a": "The strict monist reading gives the first part its full force and leaves the second part a puzzle: why describe in detail a world that is a deception? The meta-principle and modal readings explain why the cosmology is there, at the cost of making the argument claim less. Weighing that trade-off is the work of interpretation."
        }
      ],
      [
        "Zeno: making motion impossible",
        "Parmenides’ challenge was hard to answer, because it came as an argument. To insist that things obviously change is to repeat what Parmenides already granted about appearances. Anyone who wanted to save change had to say how something can come to be without coming from nothing. His follower Zeno sharpened the challenge with paradoxes, including the famous race in which swift Achilles can apparently never overtake a tortoise.",
        "Zeno, also of Elea, was Parmenides’ younger associate. In Plato’s Parmenides he explains that his book defended Parmenides by turning the tables: those who say there are many things, he argues, land in absurdities worse than any they find in Parmenides. His arguments against motion survive through Aristotle, who tried to answer them. In the Achilles, the runner must always first reach the point where the one ahead started, and by then the one ahead has moved on. Aristotle names no tortoise; it comes from later retellings.",
        {
          "k": "passage",
          "x": "The second is the so-called ‘Achilles’, and it amounts to this, that in a race the quickest runner can never overtake the slowest, since the pursuer must first reach the point whence the pursued started, so that the slower must always hold a lead.",
          "cite": "Aristotle, Physics VI.9, trans. R. P. Hardie and R. K. Gaye",
          "book": "classic-aristotle-physics",
          "sec": 6,
          "anchor": "The second is the so-called"
        },
        {
          "k": "steps",
          "t": "The Achilles, step by step",
          "x": [
            "The tortoise starts ahead.",
            "To pass it, Achilles must first reach the point where it started.",
            "By then the tortoise has moved a little further on.",
            "So Achilles must then reach that new point, and by then it has moved again; this repeats without end.",
            "No one can complete an endless series of tasks."
          ],
          "c": "Achilles never catches the tortoise."
        },
        {
          "k": "think",
          "q": "Before reading on: which step would you reject, and why?",
          "a": "Most modern readers attack the last premise with the mathematics of infinite series. The distances Achilles must cover get smaller and smaller, and an endless series of shrinking distances can add up to a finite distance, covered in a finite time. Whether completing infinitely many steps is really possible is still debated, which is why Zeno is still taught."
        },
        "Aristotle answered Zeno’s arrow paradox, which claims that a flying arrow is at rest at every moment, by denying that time is made of indivisible moments. Modern mathematics answers the Achilles with the theory of infinite series: as Nick Huggett explains in the Stanford Encyclopedia, an infinite series of distances can have a finite sum. Whether an infinite series of tasks can actually be completed is a further question, and philosophers still argue about it."
      ],
      [
        "A problem handed to Athens",
        "Set the two side by side. Heraclitus says the world holds together through change: identity is a stable pattern in constant flow. Parmenides says real being cannot change at all, and that the world of coming-to-be is how things appear to mortals. Both reject the way most people talk about change, from opposite directions.",
        "The answers that came later shaped the rest of Greek philosophy. The atomists said that tiny unchanging bits of being rearrange themselves in empty space. Plato placed unchanging being in the Forms and left the changing world to the senses. Aristotle distinguished what a thing is from what it can become. In a dialogue named after him, Plato even imagines old Parmenides visiting Athens and questioning Socrates, then quite young.",
        "The next unit moves to the following decades: the Buddha in northern India, the first atomists, and in Athens the Sophists and Socrates, whose questions turned toward how to live."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · John Palmer, Parmenides",
          "https://plato.stanford.edu/entries/parmenides/"
        ],
        [
          "John Burnet · Early Greek Philosophy, chapter IV, Parmenides of Elea",
          "https://www.gutenberg.org/ebooks/53693"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · John Palmer, Parmenides",
          "https://plato.stanford.edu/entries/parmenides/"
        ],
        [
          "John Burnet · Early Greek Philosophy, chapter IV, Parmenides of Elea",
          "https://www.gutenberg.org/ebooks/53693"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · John Palmer, Parmenides",
          "https://plato.stanford.edu/entries/parmenides/"
        ],
        [
          "John Burnet · Early Greek Philosophy, chapter IV, Parmenides of Elea",
          "https://www.gutenberg.org/ebooks/53693"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · John Palmer, Parmenides",
          "https://plato.stanford.edu/entries/parmenides/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Presocratic Philosophy",
          "https://plato.stanford.edu/entries/presocratics/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Nick Huggett, Zeno’s Paradoxes",
          "https://plato.stanford.edu/entries/paradox-zeno/"
        ],
        [
          "Aristotle · Physics VI.9, trans. R. P. Hardie and R. K. Gaye",
          "https://classics.mit.edu/Aristotle/physics.6.vi.html"
        ],
        [
          "Stanford Encyclopedia of Philosophy · John Palmer, Parmenides",
          "https://plato.stanford.edu/entries/parmenides/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Presocratic Philosophy",
          "https://plato.stanford.edu/entries/presocratics/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · John Palmer, Parmenides",
          "https://plato.stanford.edu/entries/parmenides/"
        ]
      ]
    ],
    "unit": "beginnings",
    "short": "Parmenides and Zeno",
    "era": "c. 480–440 BCE",
    "year": -480,
    "region": "Greece",
    "place": "Elea, a Greek colony in southern Italy",
    "people": [
      [
        "Parmenides",
        "born c. 515 BCE"
      ],
      [
        "Zeno of Elea",
        "his younger associate"
      ]
    ]
  },
  {
    "id": "buddhism",
    "title": "Early Buddhism: what can I call my self?",
    "tags": [
      "Indian",
      "Buddhist",
      "Mind",
      "Ethics",
      "Metaphysics"
    ],
    "period": "Ancient",
    "book": "course-notself",
    "sec": 1,
    "anchor": "form is not-self",
    "citation": "Linked Discourses 22.59 · Bhikkhu Sujato’s translation",
    "read": "Read the discourse in Bhikkhu Sujato’s translation. It contains two arguments: first one about control, then one about impermanence. Notice that each gives a different reason for the same conclusion.",
    "terms": [
      "anatman",
      "substance"
    ],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Buddha",
        "https://plato.stanford.edu/entries/buddha/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Mind Indian Buddhism",
        "https://plato.stanford.edu/entries/mind-indian-buddhism/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Ethics Indian Buddhism",
        "https://plato.stanford.edu/entries/ethics-indian-buddhism/"
      ],
      [
        "SuttaCentral · Bhikkhu Sujato’s translations (SN 56.11, MN 63, SN 22.59)",
        "https://suttacentral.net/sn56.11/en/sujato"
      ]
    ],
    "sections": [
      [
        "The teacher in the deer park",
        "In northern India, at roughly the time Socrates was questioning Athenians, a young man from the Sakya clan left a comfortable home to find an end to suffering. His name was Siddhattha Gotama. His dates are uncertain; many scholars now place his death around 400 BCE. According to the traditional accounts, he studied with meditation teachers and then practised such severe fasting that he nearly died. He gave that up too, choosing a middle way between indulgence and self-torture, and after a night of meditation under a tree at Bodh Gaya he attained awakening. From then on he was called the Buddha, the awakened one.",
        "His first teaching took place in a deer park at Isipatana, near the city of Varanasi, to five former companions from his years of fasting. According to tradition, the discourse on not-self that you will read was among the first, given to those same five. The Buddha wrote nothing. His teachings were memorized, recited and passed down orally for centuries before being written down. The Pali discourses you are reading were set down in Sri Lanka around the first century BCE.",
        "The discourse traditionally counted as his very first opens by rejecting both of the lives he had tried, the comfortable one and the starving one:",
        {
          "k": "passage",
          "x": "“Mendicants, these two extremes should not be cultivated by one gone forth. What two? Indulgence in sensual pleasures, which is low, crude, ordinary, ignoble, and pointless. And indulgence in self-mortification, which is painful, ignoble, and pointless. Avoiding these two extremes, the Realized One understood the middle way of practice, which gives vision and knowledge, and leads to peace, direct knowledge, awakening, and extinguishment.\n\nAnd what is that middle way of practice? It is simply this noble eightfold path, that is: right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion. This is that middle way of practice, which gives vision and knowledge, and leads to peace, direct knowledge, awakening, and extinguishment.",
          "cite": "Linked Discourses 56.11, trans. Bhikkhu Sujato",
          "book": "course-buddha",
          "sec": 1,
          "anchor": "these two extremes should not be cultivated"
        },
        "India in the Buddha’s time was full of rival teachers, and one widely held view, found in the Upanishads, was that each person has an atman, a true self: permanent, unchanging and, in some versions, identical with the ultimate reality of the universe. The Buddha’s teaching about the self takes aim at ideas like this.",
        {
          "k": "think",
          "q": "In the first unit, Yajnavalkya argued that the Self is the knower and can never be found as an object. What would the Buddha need to show to answer that?",
          "a": "He would need to show that nothing a person can find, in body or mind, is a lasting self. Whether a Self that can never be found as an object still exists is the question the two traditions went on to dispute for centuries."
        }
      ],
      [
        "A diagnosis and a cure",
        "The Buddha’s teaching is usually summed up in four noble truths. There is dukkha, a word translated as suffering but covering every kind of unsatisfactoriness, from pain and grief to the quiet sense that nothing lasts. Dukkha has an origin: craving, the thirst for pleasure, for existence and for non-existence. Dukkha can end, and its ending is called nirvana. And there is a path to that end, the noble eightfold path of right understanding, conduct and meditation.",
        {
          "k": "passage",
          "x": "Now this is the noble truth of suffering. Rebirth is suffering; old age is suffering; illness is suffering; death is suffering; being coupled with the disliked is suffering; separation from the liked is suffering; not getting what you wish for is suffering. In brief, the five grasping aggregates are suffering.\n\nNow this is the noble truth of the origin of suffering. It’s the craving that leads to future lives, mixed up with relishing and greed, taking pleasure there wherever it alights. That is, craving for sensual pleasures, craving for continued existence, and craving for nonexistence.\n\nNow this is the noble truth of the cessation of suffering. It’s the fading away and cessation of that very same craving no residue left behind; giving it away, letting it go, releasing it, and not clinging to it.\n\nNow this is the noble truth of the practice that leads to the cessation of suffering. It is simply this noble eightfold path, that is: right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion.",
          "cite": "Linked Discourses 56.11, trans. Bhikkhu Sujato",
          "book": "course-buddha",
          "sec": 1,
          "anchor": "Now this is the noble truth of suffering."
        },
        "Scholars often point out that the four truths follow the pattern of a doctor’s reasoning: here is the illness, here is its cause, it can be cured, and here is the treatment. The Buddha presented his teaching as medicine and judged ideas by whether they help end suffering.",
        {
          "k": "steps",
          "t": "The four truths as a doctor’s reasoning",
          "x": [
            "Diagnosis: there is suffering, dukkha.",
            "Cause: suffering arises from craving.",
            "Prognosis: when craving fades away and ceases, suffering ceases.",
            "Treatment: the noble eightfold path."
          ],
          "c": "Because suffering depends on craving, ending craving ends suffering, and the path is how to end it."
        },
        "He was impatient with questions that do not. In a famous parable, a man shot with a poisoned arrow refuses to let the surgeon remove it until he knows who shot it, what clan the archer came from, and what the bow was made of. He will die before he finds out. Questions about whether the world is eternal, the Buddha said, are like that. His questions about the self were asked for a practical reason: he held that clinging to a false idea of self is a root of suffering.",
        {
          "k": "passage",
          "x": "Suppose a man was struck by an arrow thickly smeared with poison. His friends and colleagues, relatives and kin would get a surgeon to treat him. But the man would say: ‘I won’t extract this arrow as long as I don’t know whether the man who wounded me was an aristocrat, a brahmin, a peasant, or a menial.’\n\n…\n\nThat man would still not have learned these things, and meanwhile they’d die. …\n\nAnd why haven’t I declared these things? Because they aren’t beneficial or relevant to the fundamentals of the spiritual life. They don’t lead to disillusionment, dispassion, cessation, peace, insight, awakening, and extinguishment. That’s why I haven’t declared them.",
          "cite": "Middle Discourses 63, trans. Bhikkhu Sujato",
          "book": "course-buddha",
          "sec": 2,
          "anchor": "Suppose a man was struck by an arrow"
        },
        {
          "k": "think",
          "q": "The Buddha left undeclared whether the cosmos is eternal and whether a realized one exists after death. Is setting questions aside a way of avoiding philosophy?",
          "a": "In this discourse his reason is practical: these answers do not lead to the end of suffering. He argues in detail about other questions, as the next sections show. The undeclared list includes whether the soul is the same as the body. Scholars debate how that fits his arguments about the self, and why he left these questions undeclared: whether he thought them unhelpful, unanswerable or wrongly framed."
        }
      ],
      [
        "Five heaps",
        "To examine the self, the Buddha first lists what a person is made of. Early Buddhism divides a person into five khandhas, literally heaps or bundles, usually called aggregates. The first is form: the physical body. The second is feeling: the pleasant, painful or neutral tone of each experience. The third is perception: recognizing and labelling things. The fourth is choices, sometimes translated as volitional formations: intentions, impulses and habits of will. The fifth is consciousness: awareness itself.",
        "That list is meant to be complete. Everything you can find when you look at yourself, body or mind, belongs to one of the five heaps. So if there is a self, it should turn up in one of them. The discourse goes through the heaps one by one and asks of each whether it is the self.",
        {
          "k": "think",
          "q": "Try it. Notice one thing in your experience right now, an itch, say, and sort it into the five heaps.",
          "a": "The skin is form. The unpleasant tone of the itch is feeling. Recognising it as an itch is perception. Deciding to scratch is a choice. Being aware of all this is consciousness. On the early Buddhist view, nothing is left over to be a sixth thing, the self."
        },
        "Notice the method. The Buddha starts with a narrow question about each item on a list and lets the answers add up to a conclusion."
      ],
      [
        "The argument from control",
        "The first argument appears at the very start of the discourse. Form is not-self, the Buddha tells the five mendicants. If form were self, it would not lead to affliction, and you could command it: let my body be like this, let it not be like that. But you cannot. The body gets sick, ages and fails whatever you want. So form is not-self. Then the same argument is applied to feeling, perception, choices and consciousness.",
        {
          "k": "passage",
          "x": "“Mendicants, form is not-self. For if form were self, it wouldn’t lead to affliction. And you could compel form: ‘May my form be like this! May it not be like that!’ But because form is not-self, it leads to affliction. And you can’t compel form: ‘May my form be like this! May it not be like that!’",
          "cite": "Linked Discourses 22.59, trans. Bhikkhu Sujato",
          "book": "course-notself",
          "sec": 1,
          "anchor": "form is not-self. For if form were self"
        },
        {
          "k": "steps",
          "t": "The argument from control",
          "x": [
            "If form were self, you could command it: may my form be like this, may it not be like that.",
            "You cannot command form. It sickens and ages whatever you want.",
            "The same holds for feeling, perception, choices and consciousness."
          ],
          "c": "So none of the five heaps is self."
        },
        "The argument relies on an assumption about what a self would be. A self, if there were one, would be in charge: something that is truly yours would be under your control and would never turn against you. Each aggregate fails that test. Even consciousness cannot be ordered to be otherwise.",
        "Later in the course you will meet Epictetus, a Stoic who also drew a line around what is up to us, and placed the body, property and reputation outside it. But Epictetus kept judgment and choice inside the line: they are our own, he said, and nothing can take them from us. The Buddha’s list puts choices and consciousness among the heaps that cannot be commanded. Among the five heaps, nothing is left inside the line to be the controller."
      ],
      [
        "The argument from impermanence",
        "The second argument comes as a dialogue. Is form permanent or impermanent, the Buddha asks. Impermanent, the mendicants answer. And is what is impermanent suffering or happiness? Suffering. Then is it fit to regard what is impermanent, suffering and liable to change as this is mine, this I am, this is my self? No. The same questions follow for each of the other four heaps.",
        {
          "k": "passage",
          "x": "What do you think, mendicants? Is form permanent or impermanent?” “Impermanent, sir.” “But if it’s impermanent, is it suffering or happiness?” “Suffering, sir.” “But if it’s impermanent, suffering, and perishable, is it fit to be regarded thus: ‘This is mine, I am this, this is my self’?” “No, sir.” “Is feeling permanent or impermanent?” … “Is perception permanent or impermanent?” … “Are choices permanent or impermanent?” … “Is consciousness permanent or impermanent?” “Impermanent, sir.” “But if it’s impermanent, is it suffering or happiness?” “Suffering, sir.” “But if it’s impermanent, suffering, and perishable, is it fit to be regarded thus: ‘This is mine, I am this, this is my self’?” “No, sir.”",
          "cite": "Linked Discourses 22.59, trans. Bhikkhu Sujato",
          "book": "course-notself",
          "sec": 1,
          "anchor": "Is form permanent or impermanent?"
        },
        "This argument relies on a different assumption: that a self, if there were one, would be permanent and a source of lasting satisfaction. The aggregates are neither, so none of them can be what you are. The conclusion is a practice. You should see every kind of form, feeling, perception, choice and consciousness, past, future or present, near or far, with the thought: this is not mine, I am not this, this is not my self.",
        {
          "k": "passage",
          "x": "“So you should truly see any kind of form at all—past, future, or present; internal or external; solid or subtle; inferior or superior; far or near: all form—with right understanding: ‘This is not mine, I am not this, this is not my self.’",
          "cite": "Linked Discourses 22.59, trans. Bhikkhu Sujato",
          "book": "course-notself",
          "sec": 1,
          "anchor": "So you should truly see any kind of form at all"
        },
        "Does the Buddha deny that any self exists, or only that any of the five heaps is the self? Scholars disagree. The discourse itself makes the narrower claim about each heap. Later Buddhist philosophers drew the stronger conclusion. In a well-known later text, the monk Nagasena compares a person to a chariot: the word chariot names an arrangement of wheels, axle and frame, and there is no extra thing, the chariot itself, beyond the parts. In the same way, he argues, a person’s name refers to the aggregates and nothing more.",
        {
          "k": "aside",
          "t": "A Greek king and a Buddhist monk",
          "x": "The Questions of King Milinda is a later Pali text whose oldest parts are usually dated to around the turn of the era. Its king is generally identified with Menander, a Greek who ruled in northwest India in the second century BCE, some 170 years after Alexander’s armies reached the region. The chariot argument comes from its opening conversation."
        }
      ],
      [
        "Looking back, and ahead",
        "This module connects back to the first unit. The Upanishad teachers looked for a lasting Self beneath the changing person. The Milesians looked for something permanent beneath the world’s changes. Heraclitus said identity is a pattern sustained by change, like a river. Parmenides argued that real being cannot change at all. The Buddha turns the same question inward: if every part of you is changing, what, if anything, is the you that persists?",
        "Some twenty-two centuries later, the Scottish philosopher David Hume would look inward for his self and report that he found only a bundle of perceptions, with no self beneath them. Whether he and the Buddha were saying the same thing, and whether their reasons were the same, is a comparison you can take up if you continue past the Ancient period.",
        "In Greece, in the same decades, Leucippus and Democritus were answering Parmenides with a world of tiny, unchangeable bodies moving through empty space. Their atoms are the next module."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Buddha",
          "https://plato.stanford.edu/entries/buddha/"
        ],
        [
          "SuttaCentral · Bhikkhu Sujato’s translations (SN 56.11, MN 63, SN 22.59)",
          "https://suttacentral.net/sn56.11/en/sujato"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Buddha",
          "https://plato.stanford.edu/entries/buddha/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Ethics in Indian Buddhism",
          "https://plato.stanford.edu/entries/ethics-indian-buddhism/"
        ],
        [
          "SuttaCentral · Bhikkhu Sujato’s translations (SN 56.11, MN 63, SN 22.59)",
          "https://suttacentral.net/sn56.11/en/sujato"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Mind in Indian Buddhist Philosophy",
          "https://plato.stanford.edu/entries/mind-indian-buddhism/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Buddha",
          "https://plato.stanford.edu/entries/buddha/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Buddha",
          "https://plato.stanford.edu/entries/buddha/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Mind in Indian Buddhist Philosophy",
          "https://plato.stanford.edu/entries/mind-indian-buddhism/"
        ],
        [
          "SuttaCentral · Bhikkhu Sujato’s translations (SN 56.11, MN 63, SN 22.59)",
          "https://suttacentral.net/sn56.11/en/sujato"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Mind in Indian Buddhist Philosophy",
          "https://plato.stanford.edu/entries/mind-indian-buddhism/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Buddha",
          "https://plato.stanford.edu/entries/buddha/"
        ],
        [
          "SuttaCentral · Bhikkhu Sujato’s translations (SN 56.11, MN 63, SN 22.59)",
          "https://suttacentral.net/sn56.11/en/sujato"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Buddha",
          "https://plato.stanford.edu/entries/buddha/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Presocratic Philosophy",
          "https://plato.stanford.edu/entries/presocratics/"
        ]
      ]
    ],
    "unit": "athens",
    "era": "c. 480–400 BCE",
    "year": -480,
    "region": "India",
    "place": "Northern India, near Varanasi",
    "short": "The Buddha",
    "people": [
      [
        "Siddhattha Gotama, the Buddha",
        "died c. 400 BCE"
      ]
    ]
  },
  {
    "id": "atomists",
    "title": "Leucippus and Democritus: atoms and the void",
    "tags": [
      "Greek",
      "Metaphysics",
      "Philosophy of nature",
      "Epistemology"
    ],
    "period": "Ancient",
    "book": "classic-burnet-early",
    "sec": 13,
    "anchor": "Leukippos, however, thought he had a theory which was in harmony with sense-perception",
    "citation": "Aristotle, On Generation and Corruption I.8, in Burnet’s Early Greek Philosophy",
    "read": "Read Aristotle’s account of Leucippus in Burnet’s chapter IX, from ‘Leukippos and Demokritos have decided about all things’ through Leucippus’ own reply. List the premises of the Eleatic argument, then mark the one premise Leucippus refuses.",
    "terms": [
      "materialism"
    ],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Ancient Atomism",
        "https://plato.stanford.edu/entries/atomism-ancient/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Leucippus",
        "https://plato.stanford.edu/entries/leucippus/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Democritus",
        "https://plato.stanford.edu/entries/democritus/"
      ],
      [
        "John Burnet, Early Greek Philosophy (3rd ed., 1920), chapter IX (Project Gutenberg)",
        "https://www.gutenberg.org/ebooks/67097"
      ]
    ],
    "sections": [
      [
        "An answer to Parmenides",
        "Parmenides had argued that what is cannot come from what is not, and that change, motion and plurality are therefore impossible. Zeno had backed him with paradoxes. The arguments were hard to answer, and the next generation of Greek thinkers tried to keep the world of change without breaking Parmenides’ rules. Empedocles proposed four unchanging roots (earth, water, air and fire) mixed and separated by Love and Strife. Anaxagoras proposed that everything contains a portion of everything, sorted by Mind.",
        "The boldest answer came from Leucippus, a thinker so shadowy that Epicurus later claimed he never existed. Aristotle and his student Theophrastus treated him as real and credited him with the theory of atoms. Theophrastus reports that Leucippus came from Elea or Miletus and had been associated with Parmenides himself.",
        "Burnet spells Greek names as they are written in Greek, so in his pages Leucippus is Leukippos and Democritus is Demokritos.",
        {
          "k": "passage",
          "x": "Leukippos of Elea or Miletos (for both accounts are given of him) had associated with Parmenides in philosophy. He did not, however, follow the same path in his explanation of things as Parmenides and Xenophanes did, but, as is believed, the very opposite …\n\n… They made the All one, immovable, uncreated, and finite, and did not even permit us to search for what is not; he assumed innumerable and ever-moving elements, namely, the atoms. And he made their forms infinite in number, since there was no reason why they should be of one kind rather than another, and because he saw that there was unceasing becoming and change in things. He held, further, that what is is no more real than what is not, and that both are alike causes of the things that come into being; for he laid down that the substance of the atoms was compact and full, and he called them what is, while they moved in the void which he called what is not, but affirmed to be just as real as what is. …",
          "cite": "Theophrastus, preserved by Simplicius, quoted in John Burnet, Early Greek Philosophy, §172",
          "book": "classic-burnet-early",
          "sec": 13,
          "anchor": "had associated with Parmenides in philosophy"
        },
        "His younger follower Democritus came from Abdera, a Greek city on the coast of Thrace, and was born around 460 BCE. Democritus wrote dozens of books on physics, mathematics, ethics and music. None survives whole. Later writers could no longer tell the two men’s ideas apart, so the theory is usually credited to both."
      ],
      [
        "Accepting the argument, denying one premise",
        "Aristotle explains exactly how Leucippus answered the Eleatics. Their argument against motion ran like this.",
        {
          "k": "steps",
          "t": "The Eleatic argument against motion",
          "x": [
            "Motion needs empty space, a void, for things to move into.",
            "Empty space would be what is not.",
            "What is not, is not."
          ],
          "c": "So there is no void, and nothing moves."
        },
        "Leucippus accepted the first premise. Motion does need a void. He accepted the second premise too, and also that what truly is must be full, solid and unchanging. He denied the third premise. The void is what is not, he said, and it exists all the same. Then there can be many full things, separated by emptiness and moving through it.",
        {
          "k": "passage",
          "x": "Leukippos, however, thought he had a theory which was in harmony with sense-perception, and did not do away with coming into being and passing away, nor motion, nor the multiplicity of things. He made this concession to experience, while he conceded, on the other hand, to those who invented the One that motion was impossible without the void, that the void was not real, and that nothing of what was real was not real. “For,” said he, “that which is strictly speaking real is an absolute plenum; but the plenum is not one. On the contrary, there are an infinite number of them, and they are invisible owing to the smallness of their bulk. They move in the void (for there is a void); and by their coming together they effect coming into being; by their separation, passing away.”",
          "cite": "Aristotle, On Generation and Corruption I.8, 325a, quoted in John Burnet, Early Greek Philosophy, §173",
          "book": "classic-burnet-early",
          "sec": 13,
          "anchor": "Leukippos, however, thought he had a theory which was in harmony with sense-perception"
        },
        "In Burnet’s translation, ‘the void was not real’ means that the void is what is not, a non-body. Leucippus’ break with the Eleatics comes in the brackets: ‘for there is a void’.",
        {
          "k": "think",
          "q": "Leucippus says the void is ‘what is not’ and yet exists. Is that a contradiction, or a new idea of what it is to exist?",
          "a": "It looks like a contradiction only if ‘is’ always means ‘is a body’. Leucippus separates the two: the void is no body, and it is real. Burnet thought this made the atomists the first to say clearly that something can be real without being a body."
        },
        "Notice the method. Leucippus found the one premise he could deny and kept the rest, including the idea that what truly is never comes to be or passes away."
      ],
      [
        "Atoms",
        "The full things are atoms. The Greek word atomos means uncuttable. Each atom has the features Parmenides gave to what is: it never came to be, it never perishes, it is solid all the way through, and it cannot be split. Atoms are too small to see, and there are infinitely many of them.",
        "Atoms differ in size and shape, and the arrangements they form differ in order and position. Aristotle names three: shape, order and position. He reports the atomists’ own words for them, ‘rhythm’, ‘inter-contact’ and ‘turning’, and explains them in his own terms.",
        {
          "k": "passage",
          "x": "… and of these rhythm is shape, inter-contact is order, and turning is position; for A differs from N in shape, AN from NA in order, M from W in position. …",
          "cite": "Aristotle, Metaphysics I.4, 985b, trans. W. D. Ross",
          "book": "classic-aristotle-metaphysics",
          "sec": 1,
          "anchor": "Leucippus and his associate Democritus say"
        },
        "Aristotle’s example uses letters. A and N differ in shape. AN and NA differ in order. A letter and the same letter turned upside down, M and W in this translation, differ in position. A small alphabet makes every word in a language, and a few kinds of difference among atoms make every thing in the world.",
        "Everything else we meet comes from how atoms are arranged and how they strike our senses: colour, taste, heat, the solidity of a stone and the softness of water. Change is atoms coming together and moving apart. What truly is stays; arrangements come to be and perish.",
        {
          "k": "aside",
          "t": "Indivisible how?",
          "x": "Atoms have size and shape, so they have parts you could pick out in thought, a left side and a right. Scholars disagree about whether Leucippus and Democritus thought atoms were indivisible only in fact, because they contain no void to cut along, or also in principle. Burnet took the first view. Epicurus later argued that each atom has least parts that cannot exist on their own."
        }
      ],
      [
        "Worlds from a whirl",
        "If atoms have always been moving in an endless void, how do we get a world with an earth and a sky? Ancient summaries of Leucippus describe a whirl.",
        {
          "k": "passage",
          "x": "He says that the All is infinite, and that it is part full, and part empty. These (the full and the empty), he says, are the elements. From them arise innumerable worlds and are resolved into them. The worlds come into being thus. There were borne along by “abscision from the infinite” many bodies of all sorts of figures “into a mighty void,” and they being gathered together produce a single vortex. In it, as they came into collision with one another and were whirled round in all manner of ways, those which were alike were separated apart and came to their likes. But, as they were no longer able to revolve in equilibrium owing to their multitude, those of them that were fine went out to the external void, as if passed through a sieve; the rest stayed together, and becoming entangled with one another, ran down together, and made a first spherical structure. …",
          "cite": "Diogenes Laertius IX.31, from Theophrastus, quoted in John Burnet, Early Greek Philosophy, §176",
          "book": "classic-burnet-early",
          "sec": 13,
          "anchor": "He says that the All is infinite, and that it is part full"
        },
        "Since the void and the atoms are both endless, the atomists held that there are countless worlds, forming and breaking up in different regions of the void. Our world is one of many, and it will not last forever.",
        "Collision and the shapes of atoms do all the work, with no mind or god directing them toward a goal. Aristotle complained that the atomists never said where motion itself comes from. They seem to have thought it needs no source: atoms have always moved.",
        "The one sentence that survives from Leucippus himself states the principle: nothing happens at random; everything happens for a reason and by necessity. The reason is mechanical. Every event follows from earlier collisions.",
        {
          "k": "think",
          "q": "The Milesians asked what everything is made of. How does the atomists’ answer differ from Thales’ water or Anaximenes’ air?",
          "a": "The Milesians named one stuff that changes into everything else. The atomists named a stuff that never changes at all, and explained change as rearrangement. Their account also explains qualities, such as colour and taste, that the Milesians took for granted."
        }
      ],
      [
        "Sweet by convention",
        "If the world is only atoms and void, what about the sweetness of honey or the colour of a rose? Democritus answered with a line that Sextus Empiricus reports: sweet exists by convention, bitter by convention, hot and cold and colour by convention; in reality there are atoms and void. The Greek word for convention, nomos, also means custom or law.",
        "Democritus meant that tastes and colours are how atoms affect creatures like us. Sextus Empiricus reports that Democritus pointed to honey tasting sweet to some people and bitter to others; jaundice was the usual ancient example of the second. What changes is our way of being affected; the atoms in the honey stay the same.",
        {
          "k": "steps",
          "t": "Democritus’ reasoning about qualities",
          "x": [
            "The same honey tastes sweet to one person and bitter to another.",
            "The honey’s atoms are the same for both.",
            "A real feature of the honey would be the same for everyone."
          ],
          "c": "So sweetness is a feature of how honey affects us. In reality there are only atoms and void."
        },
        "That raised a problem Democritus saw clearly. All our evidence about atoms comes through the senses, and the senses report sweetness and colour. In another fragment, the senses answer back to the mind: you take your evidence from us, and then you try to overthrow us, but our overthrow is your own fall. Democritus distinguished a dim kind of knowledge that comes through the senses from a genuine kind that comes from reasoning, and admitted that genuine knowledge of how things are is hard to reach.",
        "Seventeenth-century thinkers such as Galileo and Locke drew a similar line between the shape, size and motion of bodies and the colours and tastes we perceive. In Democritus’ own time, the same word, nomos, was at the centre of another argument in Athens. Teachers called Sophists asked whether justice and the laws are, like sweetness, a matter of convention."
      ],
      [
        "A cheerful life, and what came later",
        "Most of the surviving fragments of Democritus are about how to live. He praised euthumia, a word usually translated as cheerfulness: a calm, steady state of mind that comes from moderation and from wanting what you can have. Later writers called him the laughing philosopher, though that picture comes from long after his death.",
        "Whether his ethics follows from his atoms is debated. Some scholars see a link: a soul made of atoms is disturbed by violent motions, and moderation keeps it steady. Others treat the ethical sayings as a separate body of advice.",
        "The atomists’ influence ran far. About a century later Epicurus took over their atoms and void and built a philosophy of life on them, which the poet Lucretius set out in Latin verse. You will meet them later in the course. Through Lucretius and others, atomism returned in the seventeenth century and became part of modern physics, though modern atoms turned out to be cuttable.",
        "The next module stays in the same decades and moves to Athens, where Protagoras, also from Abdera, claimed that a human being is the measure of all things."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Leucippus",
          "https://plato.stanford.edu/entries/leucippus/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Ancient Atomism",
          "https://plato.stanford.edu/entries/atomism-ancient/"
        ],
        [
          "John Burnet, Early Greek Philosophy (3rd ed., 1920), chapter IX (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/67097"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Ancient Atomism",
          "https://plato.stanford.edu/entries/atomism-ancient/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Leucippus",
          "https://plato.stanford.edu/entries/leucippus/"
        ],
        [
          "John Burnet, Early Greek Philosophy (3rd ed., 1920), chapter IX (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/67097"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Ancient Atomism",
          "https://plato.stanford.edu/entries/atomism-ancient/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Democritus",
          "https://plato.stanford.edu/entries/democritus/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Leucippus",
          "https://plato.stanford.edu/entries/leucippus/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Ancient Atomism",
          "https://plato.stanford.edu/entries/atomism-ancient/"
        ],
        [
          "John Burnet, Early Greek Philosophy (3rd ed., 1920), chapter IX (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/67097"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Democritus",
          "https://plato.stanford.edu/entries/democritus/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Ancient Atomism",
          "https://plato.stanford.edu/entries/atomism-ancient/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Democritus",
          "https://plato.stanford.edu/entries/democritus/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Sylvia Berryman, Ancient Atomism",
          "https://plato.stanford.edu/entries/atomism-ancient/"
        ]
      ]
    ],
    "unit": "athens",
    "short": "The atomists",
    "era": "c. 440–370 BCE",
    "year": -440,
    "region": "Greece",
    "place": "Abdera, in northern Greece",
    "people": [
      [
        "Leucippus",
        "fl. c. 440 BCE"
      ],
      [
        "Democritus of Abdera",
        "born c. 460 BCE"
      ]
    ]
  },
  {
    "id": "sophists",
    "title": "The Sophists: is it all convention?",
    "tags": [
      "Greek",
      "Epistemology",
      "Ethics",
      "Politics",
      "Language"
    ],
    "period": "Ancient",
    "book": "course-plato",
    "sec": 3,
    "anchor": "Man, he says, is the measure of all things",
    "citation": "Plato, Theaetetus 152a–b · Jowett’s translation",
    "read": "Read the opening of Socrates’ examination of Protagoras in the Theaetetus, from ‘Man, he says, is the measure of all things’ to the example of the wind. Work out what it could mean for the wind to be cold for one person and not cold for another, and whether both can be right.",
    "terms": [],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · C. C. W. Taylor and Mi-Kyoung Lee, The Sophists",
        "https://plato.stanford.edu/entries/sophists/"
      ],
      [
        "Internet Encyclopedia of Philosophy · Protagoras",
        "https://iep.utm.edu/protagoras/"
      ],
      [
        "Internet Encyclopedia of Philosophy · Gorgias",
        "https://iep.utm.edu/gorgias/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Rachel Barney, Callicles and Thrasymachus",
        "https://plato.stanford.edu/entries/callicles-thrasymachus/"
      ],
      [
        "The Dialogues of Plato, trans. Benjamin Jowett (Standard Ebooks)",
        "https://standardebooks.org/ebooks/plato/dialogues/benjamin-jowett"
      ]
    ],
    "sections": [
      [
        "Teachers for hire",
        "In the middle of the fifth century BCE Athens was a democracy. Every adult male citizen could speak in the assembly, which decided war, peace and taxes, and citizens served on juries of hundreds and argued their own cases in court. A man who could speak well could win power, and a man who spoke badly could lose his property or his life.",
        "Into this market came the Sophists, travelling teachers who charged fees to teach young men how to speak, argue and succeed in public life. The Greek word sophistēs first meant an expert or a wise man. Their own books are almost all lost, so we know them mostly through others, above all Plato. The most famous of them, Protagoras, came from Abdera, the home city of Democritus. Plato’s Protagoras shows him explaining what a student will learn.",
        {
          "k": "passage",
          "x": "When Protagoras heard me say this, he replied: You ask questions fairly, and I like to answer a question which is fairly put. If Hippocrates comes to me he will not experience the sort of drudgery with which other Sophists are in the habit of insulting their pupils; who, when they have just escaped from the arts, are taken and driven back into them by these teachers, and made to learn calculation, and astronomy, and geometry, and music (he gave a look at Hippias as he said this); but if he comes to me, he will learn that which he comes to learn. And this is prudence in affairs private as well as public; he will learn to order his own house in the best manner, and he will be able to speak and act for the best in the affairs of the state.\n\nDo I understand you, I said; and is your meaning that you teach the art of politics, and that you promise to make men good citizens?\n\nThat, Socrates, is exactly the profession which I make.",
          "cite": "Plato, Protagoras 318d–319a, trans. Benjamin Jowett",
          "book": "course-plato",
          "sec": 1,
          "anchor": "this is prudence in affairs private"
        },
        "Protagoras promises to teach aretē, a word usually translated as virtue, which covered being good at living, running a household and taking part in politics. Socrates doubts that it can be taught at all. Others in the same trade were Gorgias of Leontini in Sicily, Prodicus of Ceos, who drew fine distinctions between words, Hippias of Elis, who claimed to know every subject, and Thrasymachus of Chalcedon.",
        {
          "k": "aside",
          "t": "Why ‘sophist’ became an insult",
          "x": "Plato set the Sophists up as the opposite of the philosopher: people who sell the appearance of wisdom for money. Aristotle repeated the charge, and the word ‘sophistry’ still means clever, dishonest argument. Many modern scholars read the Sophists more generously, as serious thinkers about language, knowledge and society."
        }
      ],
      [
        "A human being is the measure",
        "Protagoras’ most famous claim opened a book that Plato calls Truth. Plato quotes it in his Theaetetus, where Socrates and a young mathematician examine the idea that knowledge is perception.",
        {
          "k": "passage",
          "x": "Socrates: Well, you have delivered yourself of a very important doctrine about knowledge; it is indeed the opinion of Protagoras, who has another way of expressing it. Man, he says, is the measure of all things, of the existence of things that are, and of the nonexistence of things that are not:⁠—You have read him?\n\nTheaetetus: O yes, again and again.\n\nSocrates: Does he not say that things are to you such as they appear to you, and to me such as they appear to me, and that you and I are men?\n\nTheaetetus: Yes, he says so.\n\nSocrates: A wise man is not likely to talk nonsense. Let us try to understand him: the same wind is blowing, and yet one of us may be cold and the other not, or one may be slightly and the other very cold?",
          "cite": "Plato, Theaetetus 151e–152b, trans. Benjamin Jowett",
          "book": "course-plato",
          "sec": 3,
          "anchor": "Man, he says, is the measure of all things"
        },
        "On the reading Plato gives, Protagoras means that each person’s perceptions are true for that person. The wind is cold for me and warm for you, and neither of us is wrong, because there is no further fact about how the wind is in itself. Whatever appears to someone is so, for them.",
        "Scholars disagree about how far Protagoras took this. He may have meant only perceptions, or also judgements of good and bad, just and unjust. ‘Man’ may mean each individual, or human beings in general, or each community. Plato reads it in the widest way, every belief of every person, and attacks that version.",
        "Protagoras applied the same caution to religion. Another of his books is reported to have opened by saying that he could not know whether the gods exist or what they are like, since the subject is obscure and human life is short. In the Theaetetus, Plato has an imagined Protagoras put the point in his own way.",
        {
          "k": "passage",
          "x": "Socrates: … Protagoras, or someone speaking on his behalf, will doubtless say in reply⁠—Good people, young and old, you meet and harangue, and bring in the gods, whose existence or nonexistence I banish from writing and speech, or you talk about the reason of man being degraded to the level of the brutes, which is a telling argument with the multitude, but not one word of proof or demonstration do you offer. …",
          "cite": "Plato, Theaetetus 162d–e, trans. Benjamin Jowett",
          "book": "course-plato",
          "sec": 3,
          "anchor": "whose existence or nonexistence I banish from writing and speech"
        }
      ],
      [
        "Can a relativist be refuted?",
        "Two of Socrates’ objections stand out. The first is a joke with a point. If whatever appears to anyone is true for them, why should Protagoras be paid as a teacher? A pig or a dog-faced baboon has perceptions too, so it would be as much a measure of all things as Protagoras.",
        "The second objection is more famous, and it turns Protagoras’ claim against itself.",
        {
          "k": "passage",
          "x": "Socrates: And how about Protagoras himself? If neither he nor the multitude thought, as indeed they do not think, that man is the measure of all things, must it not follow that the truth of which Protagoras wrote would be true to no one? But if you suppose that he himself thought this, and that the multitude does not agree with him, you must begin by allowing that in whatever proportion the many are more than one, in that proportion his truth is more untrue than true.\n\nTheodorus: That would follow if the truth is supposed to vary with individual opinion.\n\nSocrates: And the best of the joke is, that he acknowledges the truth of their opinion who believe his own opinion to be false; for he admits that the opinions of all men are true.\n\nTheodorus: Certainly.\n\nSocrates: And does he not allow that his own opinion is false, if he admits that the opinion of those who think him false is true?",
          "cite": "Plato, Theaetetus 171a–b, trans. Benjamin Jowett",
          "book": "course-plato",
          "sec": 3,
          "anchor": "And how about Protagoras himself? If neither he nor the multitude"
        },
        {
          "k": "steps",
          "t": "The self-refutation argument",
          "x": [
            "Protagoras holds that every belief is true for whoever holds it.",
            "Many people believe that Protagoras’ doctrine is false.",
            "By his own doctrine, their belief is true for them."
          ],
          "c": "So Protagoras must grant that his doctrine is false, at least for them."
        },
        "Whether the argument works is still debated. It works against someone who says every belief is simply true. Some scholars think it is weaker against someone who adds ‘for them’ every time, since ‘Protagoras is wrong, for them’ may not contradict ‘Protagoras is right, for him’. Others, notably Myles Burnyeat, argue that it still succeeds. Plato has an imagined Protagoras reply with a different idea of what a teacher is for.",
        {
          "k": "passage",
          "x": "Socrates: … And I am far from saying that wisdom and the wise man have no existence; but I say that the wise man is he who makes the evils which appear and are to a man, into goods which are and appear to him. And I would beg you not to press my words in the letter, but to take the meaning of them as I will explain them. Remember what has been already said⁠—that to the sick man his food appears to be and is bitter, and to the man in health the opposite of bitter. Now I cannot conceive that one of these men can be or ought to be made wiser than the other: nor can you assert that the sick man because he has one impression is foolish, and the healthy man because he has another is wise; but the one state requires to be changed into the other, the worse into the better. As in education, a change of state has to be effected, and the sophist accomplishes by words the change which the physician works by the aid of drugs. …",
          "cite": "Plato, Theaetetus 166d–167a, trans. Benjamin Jowett",
          "book": "course-plato",
          "sec": 3,
          "anchor": "The worthy Socrates asked a little boy"
        },
        {
          "k": "think",
          "q": "On this reply, a teacher makes beliefs better. What could ‘better’ mean here, if every belief is already true for the person who holds it?",
          "a": "It could mean healthier, more useful or more agreeable to live with, as a sick person’s bitter taste is worse than a healthy person’s sweet one. Plato’s Socrates presses next on judgements about the future: whether a city’s law will benefit it is a matter on which some people can be wrong."
        }
      ],
      [
        "Nature and convention",
        "The Sophists made a contrast between two Greek words central to their age. Nomos means law, custom or convention: what people have agreed or grown used to. Phusis means nature: how things are regardless of what anyone agrees. You met nomos in Democritus, who said sweet and bitter exist by convention. The Sophists asked the same question about justice.",
        "Greeks had travelled and traded widely, and they knew that customs differ from people to people. The historian Herodotus tells of a Persian king who asked Greeks what it would take for them to eat their dead fathers, and asked an Indian people who did eat their dead what it would take for them to burn them, as Greeks did. Each was horrified. If justice and piety vary in the same way, are they only customs?",
        "Some Sophists used the contrast to question ordinary morality. The Sophist Antiphon wrote that a person does best to respect the laws when there are witnesses and to follow nature when alone. In Plato’s Gorgias, an Athenian named Callicles goes further.",
        {
          "k": "passage",
          "x": "Callicles: … The reason, as I conceive, is that the makers of laws are the majority who are weak; and they make laws and distribute praises and censures with a view to themselves and to their own interests; and they terrify the stronger sort of men, and those who are able to get the better of them, in order that they may not get the better of them; and they say, that dishonesty is shameful and unjust; meaning, by the word injustice, the desire of a man to have more than his neighbours; for knowing their own inferiority, I suspect that they are too glad of equality. And therefore the endeavour to have more than the many, is conventionally said to be shameful and unjust, and is called injustice, whereas nature herself intimates that it is just for the better to have more than the worse, the more powerful than the weaker; …",
          "cite": "Plato, Gorgias 483b–d, trans. Benjamin Jowett",
          "book": "course-plato",
          "sec": 2,
          "anchor": "O Socrates, you are a regular declaimer"
        },
        "Callicles turns the usual praise of law upside down. Laws are a device the weak majority invented to restrain the strong, and by nature justice is the stronger having more. Thrasymachus, whom you will meet in the Republic, reaches a related conclusion from the other side: the rulers, who are the stronger, make the laws for their own advantage, and justice is obeying them. Callicles is known only from this dialogue. Both positions are Plato’s portraits, and scholars debate how far they match what any historical person held.",
        {
          "k": "think",
          "q": "Callicles says nature shows the strong ruling the weak, among animals and among cities. Does a fact about what happens in nature tell us what is just?",
          "a": "Callicles moves from how things go to how they should go. A critic can grant the facts and deny the step, which philosophers later called deriving an ought from an is. Callicles might reply that the conventional morality he attacks rests on no better ground."
        }
      ],
      [
        "Can goodness be taught?",
        "Protagoras used nomos differently. Laws and customs are human inventions, he thought, and that makes them valuable. In Plato’s dialogue Socrates asks how goodness can be taught when the Athenians let any citizen advise the assembly on politics, as if no expertise were needed, and when great men like Pericles failed to make their own sons good.",
        {
          "k": "passage",
          "x": "… But when the question is an affair of state, then everybody is free to have a say⁠—carpenter, tinker, cobbler, sailor, passenger; rich and poor, high and low⁠—anyone who likes gets up, and no one reproaches him, as in the former case, with not having learned, and having no teacher, and yet giving advice; evidently because they are under the impression that this sort of knowledge cannot be taught. …",
          "cite": "Plato, Protagoras 319c–d, trans. Benjamin Jowett",
          "book": "course-plato",
          "sec": 1,
          "anchor": "Then, I said, you do indeed possess a noble art"
        },
        "Protagoras answers with a story. When the gods made living things, every creature got some means of survival, and human beings got fire and skills. But people kept harming each other and could not live together in cities. So Zeus sent Hermes with two more gifts.",
        {
          "k": "passage",
          "x": "… Zeus feared that the entire race would be exterminated, and so he sent Hermes to them, bearing reverence and justice to be the ordering principles of cities and the bonds of friendship and conciliation. Hermes asked Zeus how he should impart justice and reverence among men:⁠—Should he distribute them as the arts are distributed; that is to say, to a favoured few only, one skilled individual having enough of medicine or of any other art for many unskilled ones? “Shall this be the manner in which I am to distribute justice and reverence among men, or shall I give them to all?” “To all,” said Zeus; “I should like them all to have a share; for cities cannot exist, if a few only share in the virtues, as in the arts. And further, make a law by my order, that he who has no part in reverence and justice shall be put to death, for he is a plague of the state.”\n\nAnd this is the reason, Socrates, why the Athenians and mankind in general, when the question relates to carpentering or any other mechanical art, allow but a few to share in their deliberations; and when anyone else interferes, then, as you say, they object, if he be not of the favoured few; which, as I reply, is very natural. But when they meet to deliberate about political virtue, which proceeds only by way of justice and wisdom, they are patient enough of any man who speaks of them, as is also natural, because they think that every man ought to share in this sort of virtue, and that states could not exist if this were otherwise. I have explained to you, Socrates, the reason of this phenomenon.",
          "cite": "Plato, Protagoras 322c–323a, trans. Benjamin Jowett",
          "book": "course-plato",
          "sec": 1,
          "anchor": "Zeus feared that the entire race would be exterminated"
        },
        "Protagoras’ answer has two parts. Everyone has some share of justice and reverence, which is why every citizen may speak in the assembly. And everyone teaches them all the time, as parents, nurses, schoolmasters and the laws themselves correct children from infancy, which is why no special teacher of goodness is easy to see. A Sophist helps a little more than most. Many readers find this a strong defence of democracy. Jowett, introducing another dialogue, remarked that few modern readers fail to side with Protagoras against Socrates in the dialogue named after him."
      ],
      [
        "Persuasion without knowledge",
        "Gorgias of Leontini, a city in Sicily, arrived in Athens in 427 BCE as an ambassador and dazzled the assembly with his speaking. He taught rhetoric, the art of persuasive speech, and in Plato’s Gorgias he states its power plainly.",
        {
          "k": "passage",
          "x": "Gorgias: What is there greater than the word which persuades the judges in the courts, or the senators in the council, or the citizens in the assembly, or at any other political meeting?⁠—if you have the power of uttering this word, you will have the physician your slave, and the trainer your slave, and the moneymaker of whom you talk will be found to gather treasures, not for himself, but for you who are able to speak and to persuade the multitude.",
          "cite": "Plato, Gorgias 452e, trans. Benjamin Jowett",
          "book": "course-plato",
          "sec": 2,
          "anchor": "What is there greater than the word which persuades the judges"
        },
        "Socrates asks what kind of persuasion this is. A teacher of arithmetic persuades by teaching, so the student ends up knowing. A speaker in court has a few minutes before a crowd.",
        {
          "k": "passage",
          "x": "Socrates: Shall we then assume two sorts of persuasion⁠—one which is the source of belief without knowledge, as the other is of knowledge?\n\nGorgias: By all means.\n\nSocrates: And which sort of persuasion does rhetoric create in courts of law and other assemblies about the just and unjust, the sort of persuasion which gives belief without knowledge, or that which gives knowledge?\n\nGorgias: Clearly, Socrates, that which only gives belief.",
          "cite": "Plato, Gorgias 454e–455a, trans. Benjamin Jowett",
          "book": "course-plato",
          "sec": 2,
          "anchor": "Shall we then assume two sorts of persuasion"
        },
        "Gorgias’ own surviving works show what he could do with words. In his Encomium of Helen he defends the most blamed woman in Greek legend, arguing that if speech persuaded her to go to Troy, she is no more guilty than someone overpowered by force, since speech can work on the soul like a drug on the body. In a work called On What Is Not he argued that nothing exists; that if anything existed, it could not be known; and that if it could be known, it could not be told to anyone else. Scholars still argue about whether he meant this seriously or as a display of skill turned against Parmenides.",
        "Many Athenians could not tell Socrates from these teachers. In 423 BCE Aristophanes’ comedy The Clouds showed him running a school that taught young men to win bad arguments. Socrates took no fees and claimed to know nothing, and he spent his life asking what virtue, justice and courage are. The next module follows him to the courthouse."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · C. C. W. Taylor and Mi-Kyoung Lee, The Sophists",
          "https://plato.stanford.edu/entries/sophists/"
        ],
        [
          "The Dialogues of Plato, trans. Benjamin Jowett (Standard Ebooks)",
          "https://standardebooks.org/ebooks/plato/dialogues/benjamin-jowett"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · C. C. W. Taylor and Mi-Kyoung Lee, The Sophists",
          "https://plato.stanford.edu/entries/sophists/"
        ],
        [
          "Internet Encyclopedia of Philosophy · Protagoras",
          "https://iep.utm.edu/protagoras/"
        ],
        [
          "The Dialogues of Plato, trans. Benjamin Jowett (Standard Ebooks)",
          "https://standardebooks.org/ebooks/plato/dialogues/benjamin-jowett"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · C. C. W. Taylor and Mi-Kyoung Lee, The Sophists",
          "https://plato.stanford.edu/entries/sophists/"
        ],
        [
          "Internet Encyclopedia of Philosophy · Protagoras",
          "https://iep.utm.edu/protagoras/"
        ],
        [
          "The Dialogues of Plato, trans. Benjamin Jowett (Standard Ebooks)",
          "https://standardebooks.org/ebooks/plato/dialogues/benjamin-jowett"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · C. C. W. Taylor and Mi-Kyoung Lee, The Sophists",
          "https://plato.stanford.edu/entries/sophists/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Rachel Barney, Callicles and Thrasymachus",
          "https://plato.stanford.edu/entries/callicles-thrasymachus/"
        ],
        [
          "The Dialogues of Plato, trans. Benjamin Jowett (Standard Ebooks)",
          "https://standardebooks.org/ebooks/plato/dialogues/benjamin-jowett"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · C. C. W. Taylor and Mi-Kyoung Lee, The Sophists",
          "https://plato.stanford.edu/entries/sophists/"
        ],
        [
          "Internet Encyclopedia of Philosophy · Protagoras",
          "https://iep.utm.edu/protagoras/"
        ],
        [
          "The Dialogues of Plato, trans. Benjamin Jowett (Standard Ebooks)",
          "https://standardebooks.org/ebooks/plato/dialogues/benjamin-jowett"
        ]
      ],
      [
        [
          "Internet Encyclopedia of Philosophy · Gorgias",
          "https://iep.utm.edu/gorgias/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · C. C. W. Taylor and Mi-Kyoung Lee, The Sophists",
          "https://plato.stanford.edu/entries/sophists/"
        ],
        [
          "The Dialogues of Plato, trans. Benjamin Jowett (Standard Ebooks)",
          "https://standardebooks.org/ebooks/plato/dialogues/benjamin-jowett"
        ]
      ]
    ],
    "unit": "athens",
    "short": "The Sophists",
    "era": "c. 450–400 BCE",
    "year": -430,
    "region": "Greece",
    "place": "Athens, visited by teachers from across the Greek world",
    "people": [
      [
        "Protagoras of Abdera",
        "c. 490–420 BCE"
      ],
      [
        "Gorgias of Leontini",
        "c. 483–c. 375 BCE"
      ]
    ]
  },
  {
    "id": "socrates",
    "title": "Socrates at the courthouse",
    "tags": [
      "Greek",
      "Ethics",
      "Language",
      "Logic"
    ],
    "period": "Ancient",
    "book": "classic-plato-socrates",
    "sec": 1,
    "anchor": "Piety is doing as I am doing",
    "citation": "Plato · Euthyphro, first definition",
    "read": "Read Euthyphro’s first answer, “Piety is doing as I am doing,” and Socrates’ reply. Notice exactly what Socrates says is wrong with it. He never calls it false.",
    "terms": [
      "elenchus",
      "deduction"
    ],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Socrates",
        "https://plato.stanford.edu/entries/socrates/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Plato Ethics Shorter",
        "https://plato.stanford.edu/entries/plato-ethics-shorter/"
      ]
    ],
    "sections": [
      [
        "Two men at the courthouse",
        "In 399 BCE, two men meet outside the office of the king archon, the Athenian official who handled cases involving religion. One is Socrates, about seventy years old, who has just been charged with impiety and with corrupting the young. The other is Euthyphro, a religious expert, who has come to bring a charge of his own. He is prosecuting his father for murder.",
        {
          "k": "passage",
          "x": "Socrates: And what is your suit, Euthyphro? are you the pursuer or the defendant?\n\nEuthyphro: I am the pursuer.\n\nSocrates: Of whom?\n\nEuthyphro: You will think me mad when I tell you.\n\nSocrates: Why, has the fugitive wings?\n\nEuthyphro: Nay, he is not very volatile at his time of life.\n\nSocrates: Who is he?\n\nEuthyphro: My father.\n\nSocrates: Your father! my good man?",
          "cite": "Plato, Euthyphro 3e–4a, trans. Benjamin Jowett",
          "book": "classic-plato-socrates",
          "sec": 1,
          "anchor": "And what is your suit, Euthyphro?"
        },
        "The story behind the charge is ugly. On the family’s farm on the island of Naxos, a hired labourer got drunk and killed one of the household slaves. Euthyphro’s father tied the man up, threw him into a ditch and sent a messenger to Athens to ask what should be done. While he waited, the labourer died of cold and hunger. Euthyphro’s relatives are furious with him. A son prosecuting his father, they say, is itself an impious act.",
        "Euthyphro is untroubled. He knows, he says, exactly what the gods require. Socrates, who is about to stand trial on a religious charge, sees an opportunity. If Euthyphro really knows what piety is, he can teach Socrates, and Socrates can use that knowledge in his own defence. So he asks the question that drives the whole dialogue: what is piety?"
      ],
      [
        "The real Socrates",
        "Socrates wrote nothing. Everything we know about him comes from others, chiefly his followers Plato and Xenophon, and the comic playwright Aristophanes, whose play The Clouds mocked him in 423 BCE as a fraud who taught young men to win arguments by trickery. These portraits disagree, and Plato’s Socrates is partly Plato’s own creation. Scholars call the puzzle of separating the two the Socratic problem.",
        {
          "k": "passage",
          "x": "I have often wondered by what arguments those who indicted Socrates could have persuaded the Athenians that his life was justly forfeit to the state. The indictment was to this effect: “Socrates is guilty of crime in refusing to recognise the gods acknowledged by the state, and importing strange divinities of his own; he is further guilty of corrupting the young.”",
          "cite": "Xenophon, Memorabilia I.1, trans. H. G. Dakyns",
          "book": "classic-xenophon-memorabilia",
          "sec": 1,
          "anchor": "his life was justly forfeit to the state"
        },
        "Some facts are secure. Socrates was an Athenian citizen who served as a foot soldier in several of the city’s battles, was famous for his poverty and his ugliness, and spent his days in the marketplace questioning anyone who would talk to him. In Plato’s Apology, he says a friend once asked the oracle at Delphi whether anyone was wiser than Socrates, and the oracle said no one was. Socrates was baffled, since he believed he knew nothing of importance. He set out to find someone wiser and concluded that he had the edge in one respect only: he did not think he knew what he did not know.",
        {
          "k": "passage",
          "x": "… When I heard the answer, I said to myself, What can the god mean? and what is the interpretation of his riddle? for I know that I have no wisdom, small or great. …\n\n… Well, although I do not suppose that either of us knows anything really beautiful and good, I am better off than he is—for he knows nothing, and thinks that he knows; I neither know nor think that I know. …",
          "cite": "Plato, Apology 21b–d, trans. Benjamin Jowett",
          "book": "classic-plato-socrates",
          "sec": 2,
          "anchor": "When I heard the answer, I said to myself"
        },
        "In the spring of 399 BCE, an Athenian jury of five hundred citizens found him guilty, and he was sentenced to death. He drank a cup of hemlock in prison. Plato wrote the Euthyphro after Socrates’ death, setting it in the days just before the trial, and readers are meant to feel the irony. The man accused of impiety is the one asking what piety is, and the man sure he knows cannot say.",
        {
          "k": "passage",
          "x": "The hour of departure has arrived, and we go our ways—I to die, and you to live. Which is better God only knows.",
          "cite": "Plato, Apology 42a, the last words of Socrates’ defence, trans. Benjamin Jowett",
          "book": "classic-plato-socrates",
          "sec": 2,
          "anchor": "The hour of departure has arrived"
        }
      ],
      [
        "How Socrates examines an answer",
        "Socrates’ way of questioning is called the elenchus, Greek for cross-examination or refutation. It follows a recognizable pattern. He asks for a definition. The other person offers one. Socrates then gets the person to agree to some further claims, each of which seems obviously true. Finally he shows that those claims, taken together, contradict the definition. Something has to go.",
        "Notice what the method does and does not prove. A contradiction shows that the person’s beliefs cannot all be true together. It does not by itself show which belief is false. The person might give up the definition, or one of the further claims. That is why the elenchus works best as a test of whether someone actually understands what they claim to know.",
        {
          "k": "think",
          "q": "Euthyphro’s beliefs turn out to contradict each other. Why can’t Socrates tell him which belief to give up?",
          "a": "A contradiction shows only that the beliefs cannot all be true together. Choosing which to drop needs further reasons, and Euthyphro could keep his definition and give up one of the claims he agreed to. That is why the elenchus is best at showing that someone does not yet understand what they claim to know."
        },
        "Socrates also has a demanding idea of what a definition is. He wants the single feature that all pious actions share and that makes each of them pious. Plato’s word for this is eidos or idea, the form or character of a thing. A list of examples will not do. Someone who knew what piety is could look at any new case and tell whether it counts."
      ],
      [
        "Five tries at piety",
        "Euthyphro’s first answer is the one you will read: “Piety is doing as I am doing”, prosecuting wrongdoers whoever they are. Socrates does not say this is false. He says it is an example. Many other things are pious too, and he wants the one feature that makes all of them pious.",
        {
          "k": "passage",
          "x": "Euthyphro: Piety is doing as I am doing; that is to say, prosecuting anyone who is guilty of murder, sacrilege, or of any similar crime—whether he be your father or mother, or whoever he may be—that makes no difference; and not to prosecute them is impiety. …",
          "cite": "Plato, Euthyphro 5d–e, trans. Benjamin Jowett",
          "book": "classic-plato-socrates",
          "sec": 1,
          "anchor": "Piety is doing as I am doing; that is to say"
        },
        "Euthyphro tries again: piety is what is dear to the gods. But the gods of Greek myth quarrel, Socrates points out, and they quarrel about exactly these questions of right and wrong. So the same act could be loved by one god and hated by another, and would be both pious and impious. Socrates proposes an amendment, and Euthyphro accepts it: piety is what all the gods love.",
        {
          "k": "steps",
          "t": "Why “dear to the gods” fails",
          "x": [
            "Piety is what is dear to the gods (Euthyphro’s definition).",
            "The gods quarrel about what is just and unjust, good and bad.",
            "So one act can be dear to one god and hateful to another."
          ],
          "c": "Then one act would be both pious and impious, which is absurd. The definition needs amending."
        },
        "Then comes the most famous question in the dialogue. Is the pious loved by the gods because it is pious, or is it pious because the gods love it? Euthyphro chooses the first. But then the gods’ love is a response to something already there, a consequence of piety, and Euthyphro has named something that happens to pious things without saying what piety is. Philosophers still call this the Euthyphro dilemma, and they apply it to any theory that grounds morality in what a god commands. Euthyphro complains that their arguments keep walking away from him. Socrates replies that they are like the moving statues the legendary craftsman Daedalus was said to have made.",
        {
          "k": "passage",
          "x": "Socrates: We shall know better, my good friend, in a little while. The point which I should first wish to understand is whether the pious or holy is beloved by the gods because it is holy, or holy because it is beloved of the gods.",
          "cite": "Plato, Euthyphro 10a, trans. Benjamin Jowett",
          "book": "classic-plato-socrates",
          "sec": 1,
          "anchor": "whether the pious or holy is beloved by the gods because it is holy"
        },
        {
          "k": "passage",
          "x": "Socrates: … Thus you appear to me, Euthyphro, when I ask you what is the essence of holiness, to offer an attribute only, and not the essence—the attribute of being loved by all the gods. …",
          "cite": "Plato, Euthyphro 11a, trans. Benjamin Jowett",
          "book": "classic-plato-socrates",
          "sec": 1,
          "anchor": "But, friend Euthyphro, if that which is holy is the same"
        },
        "Two more attempts follow. Piety is the part of justice concerned with looking after the gods. Looking after them how, Socrates asks: improving them, as a groom improves horses? Surely not. Then perhaps piety is knowing how to pray and sacrifice, a kind of trade in which we give the gods gifts. But what do the gods get from the trade, if not something that pleases them? The answer has circled back to what the gods love, the definition already rejected."
      ],
      [
        "An ending without an answer",
        "Socrates proposes they start over. Euthyphro says he is in a hurry and leaves. The dialogue ends without a definition of piety. Scholars call this kind of ending aporia, a state of being at a loss, with no way through.",
        {
          "k": "passage",
          "x": "Socrates: Then we must begin again and ask, What is piety? That is an enquiry which I shall never be weary of pursuing as far as in me lies; and I entreat you not to scorn me, but to apply your mind to the utmost, and tell me the truth. For, if any man knows, you are he; and therefore I must detain you, like Proteus, until you tell. If you had not certainly known the nature of piety and impiety, I am confident that you would never, on behalf of a serf, have charged your aged father with murder. You would not have run such a risk of doing wrong in the sight of the gods, and you would have had too much respect for the opinions of men. I am sure, therefore, that you know the nature of piety and impiety. Speak out then, my dear Euthyphro, and do not hide your knowledge.\n\nEuthyphro: Another time, Socrates; for I am in a hurry, and must go now.\n\nSocrates: Alas! my companion, and will you leave me in despair? I was hoping that you would instruct me in the nature of piety and impiety; …",
          "cite": "Plato, Euthyphro 15c–16a, trans. Benjamin Jowett",
          "book": "classic-plato-socrates",
          "sec": 1,
          "anchor": "Then we must begin again and ask, What is piety?"
        },
        "It can feel like a failure. Read closely, it is a result. Euthyphro began certain enough to prosecute his own father and leaves unable to say what he was so certain about. He has lost a false confidence, which is the first step toward real knowledge. The reader has also gained something: a clearer view of what a good definition would have to do, and an argument, the dilemma, that is still in use twenty-four centuries later.",
        "Socrates held that an unexamined life is not worth living, and he gave his life for the habit of examination. His student Plato took up the questions Socrates left open, and in the Republic he tried to answer one of them in full: what is justice, and why should anyone care about it? That is the next module.",
        {
          "k": "passage",
          "x": "… if I say again that daily to discourse about virtue, and of those other things about which you hear me examining myself and others, is the greatest good of man, and that the unexamined life is not worth living, you are still less likely to believe me. …",
          "cite": "Plato, Apology 38a, trans. Benjamin Jowett",
          "book": "classic-plato-socrates",
          "sec": 2,
          "anchor": "the unexamined life is not worth living"
        }
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Socrates",
          "https://plato.stanford.edu/entries/socrates/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Plato’s Shorter Ethical Works",
          "https://plato.stanford.edu/entries/plato-ethics-shorter/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Socrates",
          "https://plato.stanford.edu/entries/socrates/"
        ]
      ],
      [
        [
          "Internet Encyclopedia of Philosophy · Socratic Method",
          "https://iep.utm.edu/socratic-method/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Socrates",
          "https://plato.stanford.edu/entries/socrates/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Plato’s Shorter Ethical Works",
          "https://plato.stanford.edu/entries/plato-ethics-shorter/"
        ],
        [
          "Internet Encyclopedia of Philosophy · Socratic Method",
          "https://iep.utm.edu/socratic-method/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Plato’s Shorter Ethical Works",
          "https://plato.stanford.edu/entries/plato-ethics-shorter/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Socrates",
          "https://plato.stanford.edu/entries/socrates/"
        ]
      ]
    ],
    "unit": "athens",
    "era": "399 BCE",
    "year": -399,
    "region": "Greece",
    "place": "Athens",
    "short": "Socrates",
    "people": [
      [
        "Socrates",
        "469–399 BCE"
      ],
      [
        "Plato",
        "c. 428–348 BCE"
      ]
    ]
  },
  {
    "id": "justice",
    "title": "Plato: why be just?",
    "tags": [
      "Greek",
      "Ethics",
      "Politics",
      "Mind"
    ],
    "period": "Ancient",
    "book": "classic-plato-republic",
    "sec": 4,
    "anchor": "hunger and thirst, and the desires in general",
    "citation": "Plato · Republic IV, thirst and opposition",
    "read": "Read the passage on hunger, thirst and desire in Book IV, through the thirsty person who holds back from drinking. Work out exactly what has to be opposed to what for Socrates’ argument to show the soul has parts.",
    "terms": [
      "tripartite-soul",
      "virtue-ethics"
    ],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Plato Ethics Politics",
        "https://plato.stanford.edu/entries/plato-ethics-politics/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Plato",
        "https://plato.stanford.edu/entries/plato/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Rachel Barney, Callicles and Thrasymachus",
        "https://plato.stanford.edu/entries/callicles-thrasymachus/"
      ]
    ],
    "sections": [
      [
        "A conversation at the festival",
        "The Republic opens on an evening in the Piraeus, the port of Athens. Socrates has come down to watch a festival for a newly imported goddess, complete with a torch race on horseback, and a group of young men talk him into staying for dinner at the house of Polemarchus, where they find his father Cephalus, a rich old businessman. The conversation that follows runs to ten books and asks what justice is and whether being just is worth it.",
        "Cephalus offers a simple answer: justice is telling the truth and paying back what you owe. Socrates gives a counterexample. Suppose a friend lends you a weapon and later asks for it back after he has gone mad. Returning it would be paying your debt, and nobody would call it just. Cephalus’ son Polemarchus tries next: justice is helping your friends and harming your enemies. That one falls too.",
        {
          "k": "passage",
          "x": "… Suppose that a friend when in his right mind has deposited arms with me and he asks for them when he is not in his right mind, ought I to give them back to him? No one would say that I ought or that I should be right in doing so, …",
          "cite": "Plato, Republic I, 331c, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 1,
          "anchor": "Suppose that a friend when in his right mind"
        },
        "Then Thrasymachus, a professional teacher of rhetoric, loses patience. Justice, he says, is simply the advantage of the stronger. Rulers write laws that serve themselves and call obedience justice. Ordinary justice is a mug’s game, and the clever person who can get away with injustice lives better. Socrates argues him into silence by the end of Book I, though nobody, Socrates included, thinks the question has really been answered.",
        {
          "k": "passage",
          "x": "And the different forms of government make laws democratical, aristocratical, tyrannical, with a view to their several interests; and these laws, which are made by them for their own interests, are the justice which they deliver to their subjects, and him who transgresses them they punish as a breaker of the law, and unjust. And that is what I mean when I say that in all states there is the same principle of justice, which is the interest of the government; and as the government must be supposed to have power, the only reasonable conclusion is, that everywhere there is one principle of justice, which is the interest of the stronger.",
          "cite": "Plato, Republic I, 338e–339a, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 1,
          "anchor": "everywhere there is one principle of justice"
        },
        "Thrasymachus was a real person, from Chalcedon on the Bosporus, a teacher of the kind you met in the module on the Sophists. Only a few short fragments of his own writing survive, so what we know of his views comes mostly from Plato’s portrait."
      ],
      [
        "The ring of Gyges",
        "At the start of Book II, Plato’s brothers Glaucon and Adeimantus take up Thrasymachus’ case, more carefully, and ask Socrates to defeat it properly. Glaucon tells a story. A shepherd named Gyges finds a gold ring that makes its wearer invisible when the setting is turned. He uses it to get into the palace, seduces the queen, kills the king and takes the throne.",
        {
          "k": "passage",
          "x": "… According to the tradition, Gyges was a shepherd in the service of the king of Lydia; there was a great storm, and an earthquake made an opening in the earth at the place where he was feeding his flock. Amazed at the sight, he descended into the opening, where, among other marvels, he beheld a hollow brazen horse, having doors, at which he stooping and looking in saw a dead body of stature, as appeared to him, more than human, and having nothing on but a gold ring; this he took from the finger of the dead and reascended. …",
          "cite": "Plato, Republic II, 359d–e, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 2,
          "anchor": "a shepherd in the service of the king of Lydia"
        },
        "Glaucon’s point is about everyone else. Give a just person and an unjust person each such a ring, he says, and they would end up behaving the same way. People act justly only because they fear being caught. Justice is a compromise that the weak agree to: since each of us would suffer more from being wronged than we would gain from doing wrong, we make laws and call keeping them just.",
        {
          "k": "think",
          "q": "Suppose you had the ring. Would you stay just? Whatever you answer, what does it show about Glaucon’s claim?",
          "a": "Glaucon claims that anyone with the ring would act unjustly. If you think you would stay just, you are a counterexample only if you are right about yourself, and nobody has tested that. Glaucon’s challenge is built so that guesses about behaviour cannot settle it: Socrates has to show that justice is better for the person who has it, ring or no ring."
        },
        "Then Glaucon sets the terms. Imagine a perfectly unjust man with a spotless reputation, and a perfectly just man whom everyone believes to be wicked, who is whipped, tortured and finally killed. Show, he says, that the just man is still better off. Socrates must prove that justice is good for its own sake, apart from any reward or reputation it brings. The rest of the Republic is his attempt.",
        {
          "k": "passage",
          "x": "… no one has ever blamed injustice or praised justice except with a view to the glories, honours, and benefits which flow from them. No one has ever adequately described either in verse or prose the true essential nature of either of them abiding in the soul, and invisible to any human or divine eye; or shown that of all the things of a man’s soul which he has within him, justice is the greatest good, and injustice the greatest evil. …",
          "cite": "Plato, Republic II, 366e, Adeimantus speaking, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 2,
          "anchor": "no one has ever blamed injustice or praised justice except with a view"
        }
      ],
      [
        "The city and the soul",
        "Socrates suggests a strategy. Justice belongs to a city as well as to a person, and a city is bigger, so it should be easier to see justice there first, as you would read large letters before small ones. He sketches an ideal city with three classes: producers, such as farmers and craftsmen, who supply what everyone needs; auxiliaries, who defend the city; and guardians, who rule. The city is just when each class does its own work and none takes over another’s.",
        "If the analogy holds, the soul should have three parts too, and Book IV argues that it does. The argument rests on one principle: the same thing cannot do or undergo opposite things in the same respect at the same time. Now take a thirsty person who refuses to drink, perhaps because the water is unsafe. Something in them pulls toward drinking, and something pulls away. Since one thing cannot pull both ways at once in the same respect, there must be two sources: appetite, which wants the drink, and reason, which holds back.",
        {
          "k": "passage",
          "x": "I replied as follows: The same thing clearly cannot act or be acted upon in the same part or in relation to the same thing at the same time, in contrary ways; and therefore whenever this contradiction occurs in things apparently the same, we know that they are really not the same, but different.",
          "cite": "Plato, Republic IV, 436b, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 4,
          "anchor": "The same thing clearly cannot act or be acted upon"
        },
        {
          "k": "steps",
          "t": "The argument from the thirsty person who will not drink",
          "x": [
            "The same thing cannot do or undergo opposite things in the same respect at the same time.",
            "A thirsty person who refuses to drink is drawn toward drinking and held back from it at the same time.",
            "Being drawn toward and being held back are opposites."
          ],
          "c": "So two different parts are at work: appetite, which draws toward the drink, and reason, which holds back."
        },
        "A third part shows itself in a story. A man named Leontius, walking up from the Piraeus, sees corpses lying by the place of execution. He wants to look and is disgusted with himself for wanting to. For a while he covers his eyes; then he gives in, runs over and shouts at his own eyes to take their fill of the fine sight. His anger is aimed at his own desire, so it cannot be part of appetite. Plato calls this third part spirit, the source of anger, shame and pride. It sides with reason when things go well.",
        {
          "k": "passage",
          "x": "Well, I said, there is a story which I remember to have heard, and in which I put faith. The story is, that Leontius, the son of Aglaion, coming up one day from the Piraeus, under the north wall on the outside, observed some dead bodies lying on the ground at the place of execution. He felt a desire to see them, and also a dread and abhorrence of them; for a time he struggled and covered his eyes, but at length the desire got the better of him; and forcing them open, he ran up to the dead bodies, saying, Look, ye wretches, take your fill of the fair sight.",
          "cite": "Plato, Republic IV, 439e–440a, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 4,
          "anchor": "Leontius, the son of Aglaion"
        }
      ],
      [
        "Justice as health",
        "Now the pieces fit. A soul is just when each part does its own work: reason rules, because it can see what is good for the whole person; spirit backs reason up; and appetite, the largest part, is kept in its place. Wisdom belongs to reason, courage to spirit, and moderation to the agreement among all three about who should rule.",
        "Socrates then compares justice to health. A body is healthy when its parts stand in their natural order, and sick when that order is overturned. In the same way a just soul has its parts in their proper order, while an unjust soul is in a state of civil war, with appetite or ambition overthrowing reason. Nobody would want to live with a ruined body, however rich they were. Why would anyone want to live with a ruined soul?",
        {
          "k": "passage",
          "x": "And the creation of health is the institution of a natural order and government of one by another in the parts of the body; and the creation of disease is the production of a state of things at variance with this natural order?\n\n…\n\nAnd is not the creation of justice the institution of a natural order and government of one by another in the parts of the soul, and the creation of injustice the production of a state of things at variance with the natural order?\n\n…\n\nThen virtue is the health and beauty and well-being of the soul, and vice the disease and weakness and deformity of the same?",
          "cite": "Plato, Republic IV, 444c–e, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 4,
          "anchor": "And the creation of health is the institution of a natural order"
        },
        "That is Socrates’ answer to Glaucon. Injustice looks attractive only from outside. The unjust man with the ring gets what his appetites demand, but he gets it by becoming a person whose life is run by appetite. In Book IX Plato completes the argument with a portrait of the tyrant, the most unjust person imaginable, who has everything he wants and lives in fear, surrounded by flatterers, a slave to his own cravings."
      ],
      [
        "Does Plato answer the challenge?",
        "Plato gives his opponents strong lines on purpose. Thrasymachus and Glaucon state the case against justice better than most real defenders of injustice ever have, and that is what makes the Republic still worth arguing with. A defence of justice is only as good as the attack it survives.",
        "In 1963 the philosopher David Sachs pointed out a gap that is still debated. Glaucon asked about justice in the ordinary sense: honesty, respect for property, keeping faith with others. Socrates answers with justice in his own sense, an inner order of the soul. Even if inner order is the best condition a person can be in, why should someone with an ordered soul never steal or betray? Plato needs those two kinds of justice to line up, and it is a fair question whether he shows that they do.",
        "Defenders reply that a person ruled by reason would have no motive for most ordinary crimes, since greed and ambition are what drive them. Critics answer that clear-headed people sometimes do terrible things. Whichever side you take, notice what Plato has done. To answer a question about how to live, he found himself offering a theory of the mind, a theory of the state and, in the books that follow, a theory of knowledge. The next module turns to that theory and its most famous image, the cave."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Plato’s Ethics and Politics in the Republic",
          "https://plato.stanford.edu/entries/plato-ethics-politics/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Plato",
          "https://plato.stanford.edu/entries/plato/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Rachel Barney, Callicles and Thrasymachus",
          "https://plato.stanford.edu/entries/callicles-thrasymachus/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Plato’s Ethics and Politics in the Republic",
          "https://plato.stanford.edu/entries/plato-ethics-politics/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Plato’s Ethics and Politics in the Republic",
          "https://plato.stanford.edu/entries/plato-ethics-politics/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Plato",
          "https://plato.stanford.edu/entries/plato/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Plato’s Ethics and Politics in the Republic",
          "https://plato.stanford.edu/entries/plato-ethics-politics/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Plato",
          "https://plato.stanford.edu/entries/plato/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Plato’s Ethics and Politics in the Republic",
          "https://plato.stanford.edu/entries/plato-ethics-politics/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Plato",
          "https://plato.stanford.edu/entries/plato/"
        ]
      ]
    ],
    "unit": "athens",
    "era": "c. 375 BCE",
    "year": -375,
    "region": "Greece",
    "place": "Athens",
    "short": "Plato on justice",
    "people": [
      [
        "Plato",
        "c. 428–348 BCE"
      ]
    ]
  },
  {
    "id": "cave",
    "title": "Plato: learning to see",
    "tags": [
      "Greek",
      "Epistemology",
      "Metaphysics",
      "Education"
    ],
    "period": "Ancient",
    "book": "classic-plato-republic",
    "sec": 7,
    "anchor": "let me show in a figure",
    "citation": "Plato · Republic VII, opening of the cave",
    "read": "Read the opening of Book VII, as far as the freed prisoner being turned toward the fire. Notice the moment he finds the familiar shadows clearer than the real things that cast them, and ask why Plato wants him to feel that way.",
    "terms": [
      "forms",
      "dialectic"
    ],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Plato",
        "https://plato.stanford.edu/entries/plato/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Plato Ethics Politics",
        "https://plato.stanford.edu/entries/plato-ethics-politics/"
      ]
    ],
    "sections": [
      [
        "The prisoners in the cave",
        "At the start of Book VII of the Republic, Socrates asks his listeners to picture an underground cave. Inside, people have been chained since childhood, legs and necks fixed so they can only look at the wall in front of them. Behind them a fire burns. Between the fire and the prisoners runs a low wall, like a puppet-show screen, and along it people carry statues and models of animals and objects. The prisoners see only the shadows these things cast on the wall in front of them.",
        {
          "k": "passage",
          "x": "And now, I said, let me show in a figure how far our nature is enlightened or unenlightened:—Behold! human beings living in a underground den, which has a mouth open towards the light and reaching all along the den; here they have been from their childhood, and have their legs and necks chained so that they cannot move, and can only see before them, being prevented by the chains from turning round their heads. Above and behind them a fire is blazing at a distance, and between the fire and the prisoners there is a raised way; and you will see, if you look, a low wall built along the way, like the screen which marionette players have in front of them, over which they show the puppets.\n\n…\n\nAnd do you see, I said, men passing along the wall carrying all sorts of vessels, and statues and figures of animals made of wood and stone and various materials, which appear over the wall? Some of them are talking, others silent.\n\n…\n\nLike ourselves, I replied; and they see only their own shadows, or the shadows of one another, which the fire throws on the opposite wall of the cave?",
          "cite": "Plato, Republic VII, 514a–515a, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 7,
          "anchor": "let me show in a figure"
        },
        "For the prisoners, the shadows are the whole of reality. They name them, discuss them, and give prizes to whoever is best at predicting which shadow will come next. Then one prisoner is freed and made to turn around. The firelight hurts his eyes. Shown the objects that were casting the shadows and told that these are more real, he is confused, and he thinks the shadows he knew were clearer.",
        {
          "k": "passage",
          "x": "… At first, when any of them is liberated and compelled suddenly to stand up and turn his neck round and walk and look towards the light, he will suffer sharp pains; the glare will distress him, and he will be unable to see the realities of which in his former state he had seen the shadows; and then conceive someone saying to him, that what he saw before was an illusion, but that now, when he is approaching nearer to being and his eye is turned towards more real existence, he has a clearer vision—what will be his reply? …",
          "cite": "Plato, Republic VII, 515c–d, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 7,
          "anchor": "if the prisoners are released and disabused of their error"
        },
        "Someone drags him up a steep path into daylight, and at first he is blinded. Slowly he adjusts: first he can look at shadows and reflections in water, then at the things themselves, then at the moon and stars at night, and finally at the sun. He comes to understand that the sun produces the seasons and governs everything visible, and is in a way the cause of all that he and his companions used to see. Socrates says plainly that the prisoners are like us.",
        {
          "k": "passage",
          "x": "He will require to grow accustomed to the sight of the upper world. And first he will see the shadows best, next the reflections of men and other objects in the water, and then the objects themselves; then he will gaze upon the light of the moon and the stars and the spangled heaven; and he will see the sky and the stars by night better than the sun or the light of the sun by day?\n\n…\n\nLast of all he will be able to see the sun, and not mere reflections of him in the water, but he will see him in his own proper place, and not in another; and he will contemplate him as he is.\n\n…\n\nHe will then proceed to argue that this is he who gives the season and the years, and is the guardian of all that is in the visible world, and in a certain way the cause of all things which he and his fellows have been accustomed to behold?",
          "cite": "Plato, Republic VII, 516a–c, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 7,
          "anchor": "He will require to grow accustomed to the sight of the upper world"
        }
      ],
      [
        "Beauty itself and beautiful things",
        "The cave is an image of a theory, and the theory is Plato’s account of the Forms. Think about all the beautiful things you know: a face, a melody, a proof, a sunset. They differ from one another in nearly every way, yet each is beautiful. Plato held that there must be one thing they share, which he called beauty itself, the Form of beauty. Beautiful things are beautiful because they participate in it.",
        "Plato gives his fullest picture of beauty itself in another dialogue, the Symposium. There Socrates repeats what he says he learned from Diotima, a wise woman of Mantinea: a lover climbs from one beautiful body to all beautiful bodies, then to beautiful souls, laws and kinds of knowledge, and at the top catches sight of beauty itself.",
        {
          "k": "passage",
          "x": "… a nature which in the first place is everlasting, not growing and decaying, or waxing and waning; secondly, not fair in one point of view and foul in another, or at one time or in one relation or at one place fair, at another time or in another relation or at another place foul, as if fair to some and foul to others, or in the likeness of a face or hands or any other part of the bodily frame, or in any form of speech or knowledge, or existing in any other being, as for example, in an animal, or in heaven, or in earth, or in any other place; but beauty absolute, separate, simple, and everlasting, which without diminution and without increase, or any change, is imparted to the ever-growing and perishing beauties of all other things. …",
          "cite": "Plato, Symposium 211a–b, trans. Benjamin Jowett",
          "book": "course-plato",
          "sec": 4,
          "anchor": "beauty absolute, separate, simple, and everlasting"
        },
        "The Forms are not things you can see or touch. They are unchanging and perfect, and they can only be grasped by thought. This is the Socratic search for definitions turned into a claim about reality. When Socrates asked Euthyphro what all pious acts have in common, he was asking about what Plato now calls a Form.",
        "The theory also gave Plato a way to separate knowledge from opinion. In Book V, Socrates argues that knowledge must be of what fully is, and is stable and certain. Opinion deals with the changing, uncertain world the senses report. A person who loves beautiful sights and sounds but denies that beauty itself exists is, Socrates says, like someone living in a dream, taking a likeness for the thing it resembles.",
        {
          "k": "passage",
          "x": "And he who, having a sense of beautiful things has no sense of absolute beauty, or who, if another lead him to a knowledge of that beauty is unable to follow—of such an one I ask, Is he awake or in a dream only? Reflect: is not the dreamer, sleeping or waking, one who likens dissimilar things, who puts the copy in the place of the real object?\n\nI should certainly say that such an one was dreaming.\n\nBut take the case of the other, who recognises the existence of absolute beauty and is able to distinguish the idea from the objects which participate in the idea, neither putting the objects in the place of the idea nor the idea in the place of the objects—is he a dreamer, or is he awake?\n\nHe is wide awake.",
          "cite": "Plato, Republic V, 476c–d, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 5,
          "anchor": "Is he awake or in a dream only?"
        }
      ],
      [
        "Why a beautiful example disappoints",
        "Why should anyone believe in Forms? One of Plato’s main reasons is that physical examples never fully have the qualities we use them to illustrate. In the Phaedo, Socrates points to sticks and stones that look equal. The same pieces of wood can appear equal to one person and unequal to another, or equal to one thing and unequal to another; Plato’s Greek allows either reading. Equality itself is never unequal. So when we judge that two sticks are equal, or falling short of equal, we are measuring them against something we never saw with our eyes.",
        {
          "k": "passage",
          "x": "… Did we not see equalities of material things, such as pieces of wood and stones, and gather from them the idea of an equality which is different from them? For you will acknowledge that there is a difference. Or look at the matter in another way:—Do not the same pieces of wood or stone appear at one time equal, and at another time unequal?\n\nThat is certain.\n\nBut are real equals ever unequal? or is the idea of equality the same as of inequality?\n\nImpossible, Socrates.",
          "cite": "Plato, Phaedo 74b–c, trans. Benjamin Jowett",
          "book": "classic-plato-socrates",
          "sec": 4,
          "anchor": "Do not the same pieces of wood or stone appear at one time equal"
        },
        "Jowett’s wording, ‘at one time equal, and at another time unequal’, reflects a third way of taking this sentence of the Greek.",
        "Beauty works the same way. A beautiful face is plain beside a more beautiful one; a melody that is lovely at a wedding is grotesque at a funeral. In Book V of the Republic Socrates argues that each of the many beautiful things also appears ugly in some respect, and each double also appears a half. Scholars call this the compresence of opposites: sensible things combine a quality with its opposite.",
        {
          "k": "passage",
          "x": "… Will you be so very kind, sir, as to tell us whether, of all these beautiful things, there is one which will not be found ugly; or of the just, which will not be found unjust; or of the holy, which will not also be unholy?",
          "cite": "Plato, Republic V, 479a, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 5,
          "anchor": "which will not be found ugly"
        },
        "So the examples disappoint. They point toward a quality they never possess purely. For Plato, the fact that we can see their shortcomings shows that our minds already have some grasp of the standard they fall short of, and that standard is the Form."
      ],
      [
        "The sun, the line and the cave",
        "Just before the cave, in Book VI, Plato offers two other images. The first is the sun. In the visible world, the sun gives things light so they can be seen, and it also makes them grow. At the top of the intelligible world stands the Form of the good, which does both jobs for the Forms: it makes them knowable, and it is the source of their being. That is why the freed prisoner’s journey ends with looking at the sun.",
        {
          "k": "passage",
          "x": "Now, that which imparts truth to the known and the power of knowing to the knower is what I would have you term the idea of good, and this you will deem to be the cause of science, and of truth in so far as the latter becomes the subject of knowledge; beautiful too, as are both truth and knowledge, you will be right in esteeming this other nature as more beautiful than either; and, as in the previous instance, light and sight may be truly said to be like the sun, and yet not to be the sun, so in this other sphere, science and truth may be deemed to be like the good, but not the good; the good has a place of honour yet higher.",
          "cite": "Plato, Republic VI, 508e–509a, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 6,
          "anchor": "that which imparts truth to the known and the power of knowing to the knower"
        },
        "The second image is a divided line. Plato splits a line into two parts, the visible and the intelligible, and divides each part again. At the bottom are images: shadows and reflections. Above them are the physical things that cast them. Above those, on a common reading, are the objects of mathematics, which reason grasps by starting from assumptions it does not question. At the top are the Forms themselves, which dialectic reaches by questioning every assumption until it arrives at a first principle.",
        {
          "k": "aside",
          "t": "The divided line, from top to bottom",
          "x": "Forms, reached by dialectic, which questions every assumption. Mathematical objects, on a common reading, reached by reasoning from assumptions it does not question. Physical things: animals, plants and everything made. Images: shadows and reflections. The top two make up the intelligible; the bottom two, the visible."
        },
        "Many readers map the cave onto the line. The shadows on the wall are images; the carried objects are physical things; the world outside stands for the intelligible realm; the sun is the good. Socrates draws the lesson for education. The power to learn is already in each soul, as sight is in the eye. Teaching is the art of turning the whole soul around, away from shadows and toward what is real, until it can bear to look at the brightest thing of all.",
        {
          "k": "passage",
          "x": "This entire allegory, I said, you may now append, dear Glaucon, to the previous argument; the prison-house is the world of sight, the light of the fire is the sun, and you will not misapprehend me if you interpret the journey upwards to be the ascent of the soul into the intellectual world according to my poor belief, which, at your desire, I have expressed—whether rightly or wrongly God knows. But, whether true or false, my opinion is that in the world of knowledge the idea of good appears last of all, and is seen only with an effort; and, when seen, is also inferred to be the universal author of all things beautiful and right, parent of light and of the lord of light in this visible world, and the immediate source of reason and truth in the intellectual; …",
          "cite": "Plato, Republic VII, 517b–c, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 7,
          "anchor": "the prison-house is the world of sight"
        },
        {
          "k": "passage",
          "x": "Whereas, our argument shows that the power and capacity of learning exists in the soul already; and that just as the eye was unable to turn from darkness to light without the whole body, so too the instrument of knowledge can only by the movement of the whole soul be turned from the world of becoming into that of being, and learn by degrees to endure the sight of being, and of the brightest and best of being, or in other words, of the good.",
          "cite": "Plato, Republic VII, 518c, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 7,
          "anchor": "the power and capacity of learning exists in the soul already"
        }
      ],
      [
        "The trip back down",
        "The story does not end in the sunlight. The freed prisoner pities those still in the cave and goes back down. His eyes, used to daylight, cannot see in the dark, and when he competes at predicting shadows he does badly. The prisoners laugh at him and say the journey ruined his eyes. If anyone tried to free them and lead them up, Socrates says, they would kill him if they could. Plato’s readers knew who had been put to death for questioning his fellow citizens.",
        {
          "k": "passage",
          "x": "And if there were a contest, and he had to compete in measuring the shadows with the prisoners who had never moved out of the den, while his sight was still weak, and before his eyes had become steady (and the time which would be needed to acquire this new habit of sight might be very considerable), would he not be ridiculous? Men would say of him that up he went and down he came without his eyes; and that it was better not even to think of ascending; and if anyone tried to loose another and lead him up to the light, let them only catch the offender, and they would put him to death.",
          "cite": "Plato, Republic VII, 516e–517a, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 7,
          "anchor": "they would put him to death"
        },
        "In Plato’s ideal city, the philosophers who have seen the good must take their turn ruling, though they would much prefer to stay in the light. Glaucon objects that this is unfair to them. Socrates answers that the law aims at the good of the whole city, and that the city educated them for this purpose. Only people who do not want power, he argues, can be trusted with it.",
        {
          "k": "passage",
          "x": "… Wherefore each of you, when his turn comes, must go down to the general underground abode, and get the habit of seeing in the dark. When you have acquired the habit, you will see ten thousand times better than the inhabitants of the den, and you will know what the several images are, and what they represent, because you have seen the beautiful and just and good in their truth. And thus our State, which is also yours, will be a reality, and not a dream only, and will be administered in a spirit unlike that of other States, in which men fight with one another about shadows only and are distracted in the struggle for power, which in their eyes is a great good. …",
          "cite": "Plato, Republic VII, 520c–d, trans. Benjamin Jowett",
          "book": "classic-plato-republic",
          "sec": 7,
          "anchor": "must go down to the general underground abode"
        },
        "Plato’s best student found much of this unconvincing. Aristotle spent twenty years in Plato’s school and then argued that the Forms explain nothing: if beauty exists apart from beautiful things, it cannot be what makes them beautiful. The next module follows Aristotle’s alternative, which looks for explanation inside the things themselves."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Plato",
          "https://plato.stanford.edu/entries/plato/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Plato’s Ethics and Politics in the Republic",
          "https://plato.stanford.edu/entries/plato-ethics-politics/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Plato’s Middle Period Metaphysics and Epistemology",
          "https://plato.stanford.edu/entries/plato-metaphysics/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Plato",
          "https://plato.stanford.edu/entries/plato/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Plato’s Middle Period Metaphysics and Epistemology",
          "https://plato.stanford.edu/entries/plato-metaphysics/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Plato",
          "https://plato.stanford.edu/entries/plato/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Plato’s Middle Period Metaphysics and Epistemology",
          "https://plato.stanford.edu/entries/plato-metaphysics/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Plato",
          "https://plato.stanford.edu/entries/plato/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Plato’s Ethics and Politics in the Republic",
          "https://plato.stanford.edu/entries/plato-ethics-politics/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Plato",
          "https://plato.stanford.edu/entries/plato/"
        ]
      ]
    ],
    "unit": "athens",
    "era": "c. 375 BCE",
    "year": -374,
    "region": "Greece",
    "place": "Athens",
    "short": "Plato’s cave",
    "people": [
      [
        "Plato",
        "c. 428–348 BCE"
      ]
    ]
  },
  {
    "id": "causes",
    "title": "Aristotle: what counts as an explanation?",
    "tags": [
      "Greek",
      "Metaphysics",
      "Philosophy of nature"
    ],
    "period": "Ancient",
    "book": "classic-aristotle-physics",
    "sec": 2,
    "anchor": "bronze of the statue",
    "citation": "Aristotle · Physics II.3",
    "read": "Read Aristotle’s list of the senses of “cause” in Physics II.3, starting from the bronze of the statue. For each of his four examples, write the why-question it answers.",
    "terms": [
      "four-causes",
      "potentiality",
      "substance"
    ],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Aristotle Causality",
        "https://plato.stanford.edu/entries/aristotle-causality/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Aristotle Natphil",
        "https://plato.stanford.edu/entries/aristotle-natphil/"
      ]
    ],
    "sections": [
      [
        "The student who disagreed",
        "Aristotle was born in 384 BCE in Stagira, a small town in northern Greece, the son of a doctor to the Macedonian royal family. At seventeen he went to Athens to study at Plato’s Academy and stayed for twenty years, until Plato died. Later he tutored the young prince who became Alexander the Great, and in 335 BCE he opened his own school in Athens, the Lyceum. He is said to have taught while walking up and down its covered walkway, so his followers became known as the Peripatetics, the walkers-about.",
        "Aristotle wrote on almost everything: logic, physics, astronomy, ethics, politics, poetry, rhetoric and, above all, biology. He spent years observing animals, especially sea creatures in a lagoon on the island of Lesbos, and some of his descriptions were not matched in accuracy until the nineteenth century. This matters for his philosophy. Plato looked to mathematics as the model of knowledge. Aristotle’s thinking about explanation was shaped just as much by the study of living things.",
        "He kept Plato’s question of what makes things what they are, and moved the answer. For Plato, a thing’s nature lay in a separate Form. For Aristotle, it lies inside the thing, in its own form and its own capacities. To understand anything, you have to ask why it is the way it is, and Aristotle thought there are four quite different ways to answer."
      ],
      [
        "Four answers to “why?”",
        "Aristotle’s word for a cause is aitia, which means roughly the reason or explanation for something. English “cause” suggests one event pushing another. Aristotle has a wider idea in mind, and some scholars prefer to speak of his four becauses.",
        "Take a bronze statue. First, it is made of bronze: that is the material cause, what it is made from. Second, it has a certain shape, the form that makes it a statue of a particular figure: that is the formal cause, what it is. Third, a sculptor made it: that is the efficient cause, the source of the change that produced it. Fourth, it was made for some purpose, to honour a god perhaps: that is the final cause, that for the sake of which the thing exists.",
        {
          "k": "passage",
          "x": "In one sense, then, (1) that out of which a thing comes to be and which persists, is called ‘cause’, e.g. the bronze of the statue, the silver of the bowl, and the genera of which the bronze and the silver are species.\n\nIn another sense (2) the form or the archetype, i.e. the statement of the essence, and its genera, are called ‘causes’ (e.g. of the octave the relation of 2:1, and generally number), and the parts in the definition.\n\nAgain (3) the primary source of the change or coming to rest; e.g. the man who gave advice is a cause, the father is cause of the child, and generally what makes of what is made and what causes change of what is changed.\n\nAgain (4) in the sense of end or ‘that for the sake of which’ a thing is done, e.g. health is the cause of walking about. (‘Why is he walking about?’ we say. ‘To be healthy’, and, having said that, we think we have assigned the cause.) …",
          "cite": "Aristotle, Physics II.3, 194b, trans. R. P. Hardie and R. K. Gaye",
          "book": "classic-aristotle-physics",
          "sec": 2,
          "anchor": "In one sense, then, (1) that out of which a thing comes to be"
        },
        "Aristotle’s own examples range widely. The formal cause of an octave is a ratio of two to one. The efficient cause of a child is the father, and of an action the person who advised it. The final cause of someone’s walking after dinner is health: ask why he is walking, answer “to be healthy,” and you think you have explained it. A complete explanation, Aristotle holds, may need all four. The Milesians looked almost entirely at material causes, which is why, in his view, their accounts left so much unexplained.",
        {
          "k": "think",
          "q": "Pick an object near you, a mug, say, and give its four causes.",
          "a": "Material: the clay it is made of. Formal: the shape and structure that make it a mug, a hollow with a handle. Efficient: the potter, or the factory, that shaped it. Final: holding a drink. Notice that the final cause explains the formal one here: a mug has its shape because of what it is for."
        }
      ],
      [
        "What makes a thing natural",
        "Aristotle distinguishes natural things, such as animals, plants and the elements, from things made by craft, such as beds and coats. A natural thing has within itself a source of change and of rest. An acorn grows into an oak by its own nature. A bed has no tendency to become anything; a carpenter has to make it.",
        {
          "k": "passage",
          "x": "… Each of them has within itself a principle of motion and of stationariness (in respect of place, or of growth and decrease, or by way of alteration). …\n\n… nature is a source or cause of being moved and of being at rest in that to which it belongs primarily, in virtue of itself and not in virtue of a concomitant attribute.",
          "cite": "Aristotle, Physics II.1, 192b, trans. R. P. Hardie and R. K. Gaye",
          "book": "classic-aristotle-physics",
          "sec": 2,
          "anchor": "All the things mentioned present a feature in which they differ"
        },
        "He discusses a striking example from Antiphon, whom you met among the Sophists. If you buried a wooden bed and it rotted and sent up a shoot, what would come up would be wood, and never a bed. Antiphon took this to show that a thing’s nature is its matter. Aristotle turns the example around. What reproduces itself is the form: a human being comes from a human being, and a bed never comes from a bed. So form has the stronger claim to be a thing’s nature, and the nature of an oak is to become a fully grown oak.",
        {
          "k": "passage",
          "x": "As an indication of this Antiphon points out that if you planted a bed and the rotting wood acquired the power of sending up a shoot, it would not be a bed that would come up, but wood-which shows that the arrangement in accordance with the rules of the art is merely an incidental attribute, whereas the real nature is the other, which, further, persists continuously through the process of making.",
          "cite": "Aristotle, Physics II.1, 193a, trans. R. P. Hardie and R. K. Gaye",
          "book": "classic-aristotle-physics",
          "sec": 2,
          "anchor": "As an indication of this Antiphon points out"
        },
        "In living things, the four causes tend to collapse into fewer. The form of an oak, what it is, is also the goal it grows toward, the final cause; and the efficient cause is a parent of the same form, since oaks come from oaks. Only the material cause stays separate. Explanation in biology, for Aristotle, is mostly explanation by form and function."
      ],
      [
        "A capacity and its exercise",
        "Aristotle also gave a new answer to Parmenides. Parmenides had argued that change is impossible, because anything that comes to be would have to come from what is not. Aristotle replied with a distinction between being something potentially and being it actually.",
        {
          "k": "steps",
          "t": "The argument Aristotle had to answer",
          "x": [
            "Whatever comes to be must come either from what is or from what is not.",
            "It cannot come from what is, since that already is.",
            "It cannot come from what is not, since nothing comes from nothing."
          ],
          "c": "So nothing comes to be."
        },
        "An acorn is potentially an oak, and being potentially an oak is a long way from being nothing. A trained musician asleep is a musician potentially; playing, she is one actually. Change is the passage from potentiality to actuality: what is potentially an oak becomes an actual oak. Nothing comes from sheer nothing. Each change starts from something that already had the capacity for it.",
        {
          "k": "think",
          "q": "How does the distinction between potential and actual answer this argument?",
          "a": "It shows that ‘what is’ and ‘what is not’ are ambiguous. The acorn is an oak potentially and an acorn actually, and it is something real. So the oak comes from what is, in one sense, and from what is not, in another, and neither horn of the argument holds. Aristotle mentions this reply in Physics I.8, beside his main answer there, and works it out in the Metaphysics."
        },
        "The same pair of ideas explains matter and form. Bronze is potentially a statue; the statue is the bronze actually shaped. Matter is the capacity; form is its realization. Aristotle held that actuality comes first in definition, since a capacity is defined by what it is a capacity for. You understand what an acorn is only when you know what an oak is."
      ],
      [
        "Does a purpose require a planner?",
        "Final causes are the most controversial of the four. Aristotle considers an objection in Physics II.8. Rain does not fall in order to make crops grow, someone might say; it falls because water vapour cools. If rain happens to help the crops, that is a coincidence. Perhaps animal parts are like that too. Front teeth turned out sharp and back teeth flat by accident, and animals built that way survived while others died out.",
        {
          "k": "passage",
          "x": "A difficulty presents itself: why should not nature work, not for the sake of something, nor because it is better so, but just as the sky rains, not in order to make the corn grow, but of necessity? What is drawn up must cool, and what has been cooled must become water and descend, the result of this being that the corn grows. Similarly if a man’s crop is spoiled on the threshing-floor, the rain did not fall for the sake of this-in order that the crop might be spoiled-but that result just followed. Why then should it not be the same with the parts in nature, e.g. that our teeth should come up of necessity-the front teeth sharp, fitted for tearing, the molars broad and useful for grinding down the food-since they did not arise for this end, but it was merely a coincident result; and so with all other parts in which we suppose that there is purpose? Wherever then all the parts came about just what they would have been if they had come be for an end, such things survived, being organized spontaneously in a fitting way; whereas those which grew otherwise perished and continue to perish, as Empedocles says his ‘man-faced ox-progeny’ did.",
          "cite": "Aristotle, Physics II.8, 198b, trans. R. P. Hardie and R. K. Gaye",
          "book": "classic-aristotle-physics",
          "sec": 2,
          "anchor": "A difficulty presents itself: why should not nature work"
        },
        "Aristotle rejects this. Chance, he says, explains what happens rarely. Teeth come out suited to their work always or for the most part, and that regularity calls for an explanation of its own. Nature acts for the sake of something, much as craft does. A purpose in nature needs no designer who deliberates. Craft itself does not deliberate once it is learned, and if the art of shipbuilding were in the wood, Aristotle says, ships would grow by nature.",
        {
          "k": "passage",
          "x": "… Yet it is impossible that this should be the true view. For teeth and all other natural things either invariably or normally come about in a given way; but of not one of the results of chance or spontaneity is this true. We do not ascribe to chance or mere coincidence the frequency of rain in winter, but frequent rain in summer we do; nor heat in the dog-days, but only if we have it in winter. If then, it is agreed that things are either the result of coincidence or for an end, and these cannot be the result of coincidence or spontaneity, it follows that they must be for an end; and that such things are all due to nature even the champions of the theory which is before us would agree. Therefore action for an end is present in things which come to be and are by nature.",
          "cite": "Aristotle, Physics II.8, 198b–199a, trans. R. P. Hardie and R. K. Gaye",
          "book": "classic-aristotle-physics",
          "sec": 2,
          "anchor": "Such are the arguments (and others of the kind)"
        },
        {
          "k": "passage",
          "x": "It is absurd to suppose that purpose is not present because we do not observe the agent deliberating. Art does not deliberate. If the ship-building art were in the wood, it would produce the same results by nature. If, therefore, purpose is present in art, it is present also in nature. The best illustration is a doctor doctoring himself: nature is like that.",
          "cite": "Aristotle, Physics II.8, 199b, trans. R. P. Hardie and R. K. Gaye",
          "book": "classic-aristotle-physics",
          "sec": 2,
          "anchor": "It is absurd to suppose that purpose is not present because we do not observe the agent deliberating."
        },
        "Two thousand years later, Darwin offered a version of the explanation Aristotle rejected. Natural selection accounts for how organs come to suit their work without any purpose behind them. Philosophers of biology still disagree about what that leaves of Aristotle’s view. Biologists say freely that the heart is for pumping blood, and the Stanford Encyclopedia’s entry on teleology in biology surveys attempts to explain what such statements mean. Aristotle’s question about why a thing has the structure it has is still being asked. The next module follows him from explaining nature to explaining a good human life.",
        {
          "k": "think",
          "q": "Aristotle says chance explains only what happens rarely, while teeth come out suited to their work regularly. How does natural selection answer him?",
          "a": "Selection combines chance with a regular filter. Variations arise by chance, but which ones survive depends on how well they suit the animal’s way of life, generation after generation, and that produces regular results. Aristotle considered a version of this, Empedocles’ story in which combinations of parts that happened to fit survived while misfits such as his man-faced ox-progeny perished, and rejected it because he thought survival by luck could not explain the regularity."
        }
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Aristotle",
          "https://plato.stanford.edu/entries/aristotle/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Aristotle’s Natural Philosophy",
          "https://plato.stanford.edu/entries/aristotle-natphil/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Aristotle on Causality",
          "https://plato.stanford.edu/entries/aristotle-causality/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Aristotle’s Natural Philosophy",
          "https://plato.stanford.edu/entries/aristotle-natphil/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Aristotle on Causality",
          "https://plato.stanford.edu/entries/aristotle-causality/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Aristotle’s Metaphysics",
          "https://plato.stanford.edu/entries/aristotle-metaphysics/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Aristotle on Causality",
          "https://plato.stanford.edu/entries/aristotle-causality/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Teleological Notions in Biology",
          "https://plato.stanford.edu/entries/teleology-biology/"
        ]
      ]
    ],
    "unit": "aristotle",
    "era": "c. 335 BCE",
    "year": -335,
    "region": "Greece",
    "place": "Athens, the Lyceum",
    "short": "Aristotle on causes",
    "people": [
      [
        "Aristotle",
        "384–322 BCE"
      ]
    ]
  },
  {
    "id": "character",
    "title": "Aristotle: becoming good at living",
    "tags": [
      "Greek",
      "Ethics",
      "Mind"
    ],
    "period": "Ancient",
    "book": "classic-aristotle-ethics",
    "sec": 3,
    "anchor": "where we do things by nature",
    "citation": "Aristotle · Nicomachean Ethics II.1",
    "read": "Read Nicomachean Ethics II.1, from the comparison with the senses through the builders and harpers (lyre players). Find the sentence that explains why practice can make people bad as well as good.",
    "terms": [
      "eudaimonia",
      "virtue-mean",
      "phronesis"
    ],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Aristotle Ethics",
        "https://plato.stanford.edu/entries/aristotle-ethics/"
      ]
    ],
    "sections": [
      [
        "What everyone wants",
        "Aristotle’s Nicomachean Ethics opens with an observation. Every craft, every inquiry and every action seems to aim at some good. Medicine aims at health, shipbuilding at ships, strategy at victory. Many of these goods are pursued for the sake of others: you want money for what it buys and health so you can live your life. Follow the chain and you reach something wanted for its own sake, with everything else wanted for the sake of it. That is the highest human good.",
        {
          "k": "passage",
          "x": "Every art and every kind of inquiry, and likewise every act and purpose, seems to aim at some good: and so it has been well said that the good is that at which everything aims.",
          "cite": "Aristotle, Nicomachean Ethics I.1, 1094a, trans. F. H. Peters",
          "book": "classic-aristotle-ethics",
          "sec": 2,
          "anchor": "Every art and every kind of inquiry, and likewise every act and purpose"
        },
        "Nearly everyone, Aristotle says, agrees on its name. The Greek word is eudaimonia, usually translated as happiness, though flourishing or living well comes closer. A happy feeling comes and goes. Eudaimonia describes how a whole life goes.",
        "The name is the easy part. People disagree sharply about what living well consists in. Ordinary people tend to say pleasure; ambitious people say honour; others chase wealth. Aristotle argues that each answer falls short. A life of pleasure alone is fit for grazing animals. Honour depends on other people’s opinions, and we want to be honoured for being good, so goodness must be the deeper aim. Wealth is only ever a means."
      ],
      [
        "The function argument",
        "To find out what living well really is, Aristotle asks what human beings are for. A flute player has a function, playing the flute, and a good flute player is one who performs that function well. The eye has a function, and so does the hand. It would be strange, he says, if a human being as such had none.",
        {
          "k": "passage",
          "x": "This will best be gained, I think, by asking, What is the function of man? For as the goodness and the excellence of a piper or a sculptor, or the practiser of any art, and generally of those who have any function or business to do, lies in that function, so man’s good would seem to lie in his function, if he has one.\n\n…\n\nLife evidently he has in common even with the plants, but we want that which is peculiar to him. We must exclude, therefore, the life of mere nutrition and growth.\n\nNext to this comes the life of sense; but this too he plainly shares with horses and cattle and all kinds of animals.\n\nThere remains then the life whereby he acts—the life of his rational nature, with its two sides or divisions, one rational as obeying reason, the other rational as having and exercising reason.",
          "cite": "Aristotle, Nicomachean Ethics I.7, 1097b–1098a, trans. F. H. Peters",
          "book": "classic-aristotle-ethics",
          "sec": 2,
          "anchor": "This will best be gained, I think, by asking, What is the function of man?"
        },
        "Plants share our capacity for nutrition and growth, and animals share our capacity for perception. What is distinctive of human beings is the capacity to live by reason. So the human good, Aristotle concludes, is activity of the soul in accordance with reason, done well, which is to say in accordance with virtue. The Greek word for virtue, aretē, means excellence of any kind; a sharp knife has the aretē of a knife.",
        {
          "k": "steps",
          "t": "The function argument",
          "x": [
            "The good of anything with a function lies in performing that function well, as a harper’s good lies in harping well.",
            "The function of a human being is activity of the soul in accordance with reason, the capacity that sets us apart from plants and animals.",
            "A function is performed well when it is performed with its proper excellence, or virtue."
          ],
          "c": "So the human good is activity of the soul in accordance with virtue."
        },
        {
          "k": "think",
          "q": "Where would you push back on this argument?",
          "a": "Critics press on the first two steps. Is being human like being a harper, a role with a job attached? And why should the capacity that is distinctive of us be the one whose exercise makes our lives go well, when cruelty and lying are distinctively human too? Defenders answer that Aristotle means a characteristic activity that shapes a whole life, practical reason at work, and that the argument says what living well consists in for a being like us."
        },
        "He adds a condition: over a complete life. One swallow does not make a spring, he says (the English proverb says summer), and one good day does not make a person happy. Living well also needs some external goods. Friends, a decent income and reasonable health give virtue room to act, and Aristotle grants that terrible misfortune, like the disasters that fell on old King Priam of Troy, can ruin a good person’s happiness.",
        {
          "k": "passage",
          "x": "But there must also be a full term of years for this exercise; for one swallow or one fine day does not make a spring, nor does one day or any small space of time make a blessed or happy man.",
          "cite": "Aristotle, Nicomachean Ethics I.7, 1098a, trans. F. H. Peters",
          "book": "classic-aristotle-ethics",
          "sec": 2,
          "anchor": "But there must also be a full term of years for this exercise"
        }
      ],
      [
        "Becoming good by practice",
        "Book II asks how virtue of character is acquired, and the answer is habit. Aristotle notes that the Greek words for character and for habit are almost the same. The virtues do not come to us by nature. A stone naturally falls, and you could throw it up ten thousand times without teaching it to rise. Nor are the virtues against nature. We are born able to acquire them, and practice completes them.",
        "Here he draws a contrast with the senses. We had sight before we ever used it; we did not get it by looking. Virtues work the other way round, like crafts. People become builders by building and lyre players by playing the lyre. In the same way, we become just by doing just acts, moderate by acting moderately, and brave by doing brave things.",
        {
          "k": "passage",
          "x": "The virtues, then, come neither by nature nor against nature, but nature gives the capacity for acquiring them, and this is developed by training.\n\nAgain, where we do things by nature we get the power first, and put this power forth in act afterwards: as we plainly see in the case of the senses; for it is not by constantly seeing and hearing that we acquire those faculties, but, on the contrary, we had the power first and then used it, instead of acquiring the power by the use. But the virtues we acquire by doing the acts, as is the case with the arts too. We learn an art by doing that which we wish to do when we have learned it; we become builders by building, and harpers by harping. And so by doing just acts we become just, and by doing acts of temperance and courage we become temperate and courageous.",
          "cite": "Aristotle, Nicomachean Ethics II.1, 1103a–b, trans. F. H. Peters",
          "book": "classic-aristotle-ethics",
          "sec": 3,
          "anchor": "then, come neither by nature nor against nature"
        },
        "That has an uncomfortable consequence. If building makes builders, building badly makes bad builders, and if there were no such risk, nobody would need a teacher. Character works the same way. Someone who keeps giving in to fear becomes a coward. Someone who keeps losing their temper becomes irritable. So it matters a great deal how people are brought up. It makes, Aristotle says, all the difference.",
        {
          "k": "passage",
          "x": "Again, both the moral virtues and the corresponding vices result from and are formed by the same acts; and this is the case with the arts also. It is by harping that good harpers and bad harpers alike are produced: and so with builders and the rest; by building well they will become good builders, and bad builders by building badly. Indeed, if it were not so, they would not want anybody to teach them, but would all be born either good or bad at their trades. …",
          "cite": "Aristotle, Nicomachean Ethics II.1, 1103b, trans. F. H. Peters",
          "book": "classic-aristotle-ethics",
          "sec": 3,
          "anchor": "Again, both the moral virtues and the corresponding vices"
        },
        "How can you tell when a habit has taken hold? By what you enjoy. Someone who gives up an excessive pleasure and is glad to do so is moderate; someone who gives it up and resents it is, Aristotle says, self-indulgent. A fully virtuous person wants to act well and finds it pleasant."
      ],
      [
        "The mean relative to us",
        "Aristotle’s best-known idea is that each virtue is a mean between two vices, one of excess and one of deficiency. Courage lies between cowardice, too much fear, and rashness, too much confidence. Generosity lies between stinginess and extravagance. Good temper lies between irascibility and a slavish inability to get angry at anything.",
        "The mean is relative to us, and it is easy to misread. It is no instruction to be moderate in everything. Aristotle’s example comes from athletic training. If ten pounds of food is too much for a given person and two pounds too little, the trainer will not simply prescribe six. Milo the wrestler, a famous strongman, needs more; a beginner needs less. The right amount depends on the person and the situation.",
        {
          "k": "passage",
          "x": "By the mean relatively to us I understand that which is neither too much nor too little for us; and this is not one and the same for all.\n\nFor instance, if ten be larger [or too large] and two be smaller [or too small], if we take six we take the mean relatively to the thing itself [or the arithmetical mean]; for it exceeds one extreme by the same amount by which it is exceeded by the other extreme: and this is the mean in arithmetical proportion.\n\nBut the mean relatively to us cannot be found in this way. If ten pounds of food is too much for a given man to eat, and two pounds too little, it does not follow that the trainer will order him six pounds: for that also may perhaps be too much for the man in question, or too little; too little for Milo, too much for the beginner. The same holds true in running and wrestling.",
          "cite": "Aristotle, Nicomachean Ethics II.6, 1106a–b, trans. F. H. Peters",
          "book": "classic-aristotle-ethics",
          "sec": 3,
          "anchor": "By the mean relatively to us I understand that which is neither too much nor too little"
        },
        "Virtue, Aristotle says, means feeling and acting at the right times, about the right things, toward the right people, for the right reason and in the right way. Sometimes the right response is great anger, or great fear. And some actions have no mean at all. There is no right amount of murder or theft, no right time for adultery. Those are wrong in themselves."
      ],
      [
        "When rules run out",
        "If the right action depends on so many particulars, no rulebook can say what to do in every case. Aristotle accepts this. Ethics, he warns at the start of the book, cannot be as precise as mathematics, and an educated person looks for only as much precision as the subject allows.",
        {
          "k": "passage",
          "x": "We must be content if we can attain to so much precision in our statement as the subject before us admits of; for the same degree of accuracy is no more to be expected in all kinds of reasoning than in all kinds of handicraft.",
          "cite": "Aristotle, Nicomachean Ethics I.3, 1094b, trans. F. H. Peters",
          "book": "classic-aristotle-ethics",
          "sec": 2,
          "anchor": "We must be content if we can attain to so much precision"
        },
        "What fills the gap is practical wisdom, in Greek phronēsis: the ability to see what a particular situation calls for and to act on it. The person of practical wisdom is Aristotle’s final standard. The mean is defined as what such a person would choose. Practical wisdom comes from experience, which is why, Aristotle observes, the young can be brilliant at mathematics while lacking good judgment about how to live.",
        {
          "k": "passage",
          "x": "… But it is hardly possible to determine by reasoning how far or to what extent a man must err in order to incur blame; and indeed matters that fall within the scope of perception never can be so determined. Such matters lie within the region of particulars, and can only be determined by perception.",
          "cite": "Aristotle, Nicomachean Ethics II.9, 1109b, trans. F. H. Peters",
          "book": "classic-aristotle-ethics",
          "sec": 3,
          "anchor": "In fact, a slight error, whether on the side of excess or deficiency"
        },
        "Practical wisdom and good character need each other. Without good habits, cleverness serves whatever ends you happen to have, and Aristotle calls it mere cunning. Without practical wisdom, good habits can misfire in situations they were never trained for. This picture of ethics, centred on character, habit and judgment, is the ancestor of what philosophers now call virtue ethics. The next module goes to China, where Mencius, a follower of Confucius and a near contemporary of Aristotle, asked whether goodness grows from something already in us."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Aristotle’s Ethics",
          "https://plato.stanford.edu/entries/aristotle-ethics/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Aristotle’s Ethics",
          "https://plato.stanford.edu/entries/aristotle-ethics/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Aristotle’s Ethics",
          "https://plato.stanford.edu/entries/aristotle-ethics/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Aristotle’s Ethics",
          "https://plato.stanford.edu/entries/aristotle-ethics/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Aristotle’s Ethics",
          "https://plato.stanford.edu/entries/aristotle-ethics/"
        ]
      ]
    ],
    "unit": "aristotle",
    "era": "c. 330 BCE",
    "year": -330,
    "region": "Greece",
    "place": "Athens, the Lyceum",
    "short": "Aristotle on character",
    "people": [
      [
        "Aristotle",
        "384–322 BCE"
      ]
    ]
  },
  {
    "id": "mencius",
    "title": "Mencius: is human nature good?",
    "tags": [
      "Chinese",
      "Ethics",
      "Human nature",
      "Politics"
    ],
    "period": "Ancient",
    "book": "course-mencius",
    "sec": 2,
    "anchor": "I cannot bear its frightened appearance",
    "citation": "Mencius 1A7 · James Legge’s translation",
    "read": "Read the conversation about the bull and the sheep in Legge’s translation, from the king’s question ‘Is such an one as poor I competent to love and protect the people?’ to the T’ae mountain. Notice what Mencius finds in the king’s small act, and what he says the king fails to do with it.",
    "terms": [],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Bryan Van Norden, Mencius",
        "https://plato.stanford.edu/entries/mencius/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Chinese Ethics",
        "https://plato.stanford.edu/entries/ethics-chinese/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Xunzi",
        "https://plato.stanford.edu/entries/xunzi/"
      ],
      [
        "The Works of Mencius, trans. James Legge (sacred-texts.com)",
        "https://sacred-texts.com/cfu/menc/index.htm"
      ],
      [
        "Chinese Literature, ed. Epiphanius Wilson (1900), with Legge’s Mencius (Project Gutenberg)",
        "https://www.gutenberg.org/ebooks/10056"
      ]
    ],
    "sections": [
      [
        "A Confucian at the courts of kings",
        "About a century after Confucius died, China was split among warring states whose rulers wanted advisers who could make them rich and strong. Mencius, in Chinese Mengzi, Master Meng, was born around 372 BCE in Zou, a small state next to Confucius’ home of Lu. Tradition says he studied with students of Confucius’ grandson. He spent years travelling from court to court, offering kings Confucian advice that few of them took.",
        "His conversations and sayings were collected in a book of seven parts, the Mencius. In the first of them he visits King Hui of Liang, who has been losing wars and hopes the famous teacher has brought a plan.",
        {
          "k": "passage",
          "x": "Mencius went to see King Hwuy of Leang. The king said, \"Venerable Sir, since you have not counted it far to come here a distance of a thousand li, may I presume that you are likewise provided with counsels to profit my kingdom?\" Mencius replied, \"Why must your Majesty use that word 'profit'? What I am likewise provided with are counsels to benevolence and righteousness; and these are my only topics.\n\n\"If your Majesty say, 'What is to be done to profit my kingdom?' the great officers will say, 'What is to be done to profit our families?' and the inferior officers and the common people will say, 'What is to be done to profit our persons?' Superiors and inferiors will try to take the profit the one from the other, and the kingdom will be endangered. In the kingdom of ten thousand chariots, the murderer of his ruler will be the chief of a family of a thousand chariots. In the State of a thousand chariots, the murderer of his ruler will be the chief of a family of a hundred chariots. To have a thousand in ten thousand, and a hundred in a thousand, cannot be regarded as not a large allowance; but if righteousness be put last and profit first, they will not be satisfied without snatching all.\n\n\"There never was a man trained to benevolence who neglected his parents. There never was a man trained to righteousness who made his ruler an after consideration. Let your Majesty likewise make benevolence and righteousness your only themes--Why must you speak of profit?\"",
          "cite": "Mencius 1A1, trans. James Legge",
          "book": "course-mencius",
          "sec": 1,
          "anchor": "Mencius went to see King Hwuy of Leang."
        },
        "Legge spells the names as they were romanised in his day: King Hwuy of Leang is King Hui of Liang. The argument is practical as well as moral. If the king asks only what profits him, his ministers will ask what profits them, and in the end someone will kill him for his throne. Benevolence (ren) and righteousness (yi) hold a kingdom together; profit pulls it apart.",
        "Other schools pulled in other directions. The followers of Yang Zhu taught care for oneself above all, and the Mohists judged every policy by whether it benefits the people and taught equal care for everyone. Mencius argued against both."
      ],
      [
        "A child at the edge of a well",
        "Mencius’ best-known claim is that human nature is good. He argued for it with a thought experiment. Suppose anyone suddenly saw a small child about to fall into a well. They would feel alarm and distress at once. They would feel it before any thought of winning the parents’ friendship, earning praise from neighbours, or disliking the child’s cries.",
        {
          "k": "steps",
          "t": "The child at the well (Mencius 2A6)",
          "x": [
            "Anyone who suddenly saw a child about to fall into a well would feel alarm and distress.",
            "The feeling comes at once, before any thought of reward, reputation or annoyance.",
            "Self-interest and calculation cannot explain a feeling that comes before any such thought."
          ],
          "c": "So every human being has a beginning of compassion, the sprout of benevolence."
        },
        "From this he generalised. A person without a heart of compassion would hardly be human, and the same goes for three other feelings. Mencius calls them four sprouts, or beginnings: compassion, the sprout of benevolence; shame and disdain, the sprout of righteousness; deference, the sprout of ritual propriety; and the sense of approving and disapproving, the sprout of wisdom.",
        "Notice how little the argument claims. A passer-by might feel the alarm and still do nothing. The claim is only that the beginnings of virtue are part of every human being, the way four limbs are.",
        {
          "k": "think",
          "q": "Mencius chose a sudden case, with no time to think. Why does the suddenness matter to his argument?",
          "a": "It rules out the explanation that the feeling comes from calculating what you will gain. If the response comes before any thought of reward or reputation, it looks like part of us. Critics reply that even a quick response could be the product of training, a view in the spirit of Xunzi, who comes up below."
        }
      ],
      [
        "The king who spared a bull",
        "Mencius’ most famous conversation shows the sprouts at work in an unlikely person. King Xuan of Qi, whom Legge calls the king of Ts’e, asks whether someone like him could ever care for his people. Mencius reminds him of something he once did.",
        {
          "k": "passage",
          "x": "The king said, \"Is such an one as poor I competent to love and protect the people?\" \"Yes,\" was the reply. \"From what do you know that I am competent to that?\" \"I have heard,\" said Mencius, \"from Hoo Heih the following incident:--'The king,' said he, 'was sitting aloft in the hall, when some people appeared leading a bull past below it. The king saw it, and asked where the bull was going, and being answered that they were going to consecrate a bell with its blood, he said, \"Let it go, I cannot bear its frightened appearance--as if it were an innocent person going to the place of death.\" They asked in reply whether, if they did so, they should omit the consecration of the bell, but the king said, \"How can that be omitted? Change it for a sheep.\"' I do not know whether this incident occurred.\"\n\n\"It did,\" said the king, and Mencius replied, \"The heart seen in this is sufficient to carry you to the Royal sway. The people all supposed that your Majesty grudged the animal, but your servant knows surely that it was your Majesty's not being able to bear the sight of the creature's distress which made you do as you did.\"\n\n…\n\nMencius said, \"There is no harm in their saying so. It was an artifice of benevolence. You saw the bull, and had not seen the sheep. So is the superior man affected towards animals, that, having seen them alive, he cannot bear to see them die, and, having heard their dying cries, he cannot bear to eat their flesh. On this account he keeps away from his stalls and kitchen.\"",
          "cite": "Mencius 1A7, trans. James Legge",
          "book": "course-mencius",
          "sec": 2,
          "anchor": "The king said, \"Is such an one as poor I competent"
        },
        "The king could not bear the bull’s frightened look, as if it were an innocent person going to its death. His pity for one frightened animal is the sprout of benevolence. He did not feel it for the sheep because he did not see the sheep. Mencius’ point is that the king already has what he needs. The task is to extend it, from the bull he saw to the people he rules but never sees.",
        {
          "k": "passage",
          "x": "… Now here is kindness sufficient to reach to animals, and yet no benefits are extended from it to the people--how is this? is an exception to be made here? The truth is, the feather's not being lifted is because the strength was not used; the wagon-load of firewood's not being seen is because the eyesight was not used; and the people's not being loved and protected is because the kindness is not used. Therefore your Majesty's not attaining to the Royal sway is because you do not do it, and not because you are not able to do it.\"",
          "cite": "Mencius 1A7, trans. James Legge",
          "book": "course-mencius",
          "sec": 2,
          "anchor": "Mencius said, \"Suppose a man were to make this statement"
        },
        "The distinction between being unable and being unwilling is the core of Mencius’ moral teaching. Nobody can carry a mountain over the sea. Anyone can break off a branch from a tree when told to. Caring for the people is like the branch.",
        {
          "k": "think",
          "q": "The king saves the bull and lets the sheep die. Is that inconsistent?",
          "a": "As a rule about animals, yes: the sheep is just as innocent. Mencius takes the inconsistency as evidence of a real feeling, triggered by what the king saw. The moral work lies in extending the feeling by reflection to cases that do not trigger it on their own. Philosophers today discuss the same pattern: people respond strongly to one identifiable victim and weakly to many unseen ones."
        }
      ],
      [
        "Willows, water and a bare mountain",
        "Not everyone agreed that human nature is good. A rival called Gaozi argued that human nature is like willow wood, and righteousness is like cups and bowls made from it. Goodness has to be carved into us. Mencius replied that a carver who makes cups from a willow must cut and bend it; would Gaozi say that people must be cut and bent to become good? That, he warned, would teach people that goodness harms them.",
        "Gaozi tried another image. Human nature is like water swirling in a pool: open a channel to the east and it flows east, to the west and it flows west. Nature has no direction of its own. Mencius turned the image around. Water is indifferent between east and west. Between up and down it has a direction: it always flows downward, and human nature tends toward goodness the same way. You can splash water above your head, but then force is acting on it, against its nature.",
        "If human nature is good, why do people do evil? Mencius answered with the story of Ox Mountain. Its slopes were once covered in trees, but it lay near a large city and people kept cutting them. Sprouts kept growing back, and cattle and sheep grazed them. Now the mountain is bare, and people think it never had trees. A person who has become cruel is like that mountain: the sprouts were there and were destroyed.",
        "A generation or two later, the Confucian Xunzi argued the opposite: human nature is bad, and goodness is the product of deliberate effort, as a craftsman straightens warped wood with steam and a press. Both men were Confucians and both prized ritual and learning. They disagreed about what the learning works on, and their debate ran through Chinese philosophy for two thousand years."
      ],
      [
        "Do not pull the sprouts",
        "If the sprouts are already there, why do people need teachers and effort at all? Mencius told a story about a farmer from Song who was worried that his grain was growing too slowly. He went out and pulled on every shoot to help it along, came home exhausted, and told his family he had helped the grain grow. His son ran out to look and found every plant withered.",
        "Most people, Mencius said, make the farmer’s mistake and try to force their growth. Others neglect the sprouts, like a farmer who never weeds. Moral growth needs steady attention, and it cannot be forced. The image is agricultural, and it fits his claim: the potential is in the seed, and the gardener supplies the conditions.",
        "Scholars such as Bryan Van Norden have set Mencius beside Aristotle. Both think virtue develops from capacities human beings start with, and both think it needs long practice. Aristotle said the virtues come neither by nature nor against nature. Mencius goes further: the sprouts are already moral feelings, and cultivation is growth from within, with training in a supporting role. Whether that difference is real or a matter of emphasis is a live question.",
        {
          "k": "think",
          "q": "Aristotle says a builder becomes good by building. Mencius says a farmer must neither pull the shoots nor neglect them. What does each picture suggest about how a teacher should treat a pupil?",
          "a": "Aristotle’s suggests drill and correction, since the habit is formed by repeated acts. Mencius’ suggests patience and protection, since the growth comes from within. In practice both men combine them: Aristotle insists on enjoying the right things, and Mencius on study and ritual."
        }
      ],
      [
        "The people first",
        "Mencius’ politics follows from his view of human nature. A ruler who cares for the people, as he would for a child, will win them over without war. One who oppresses them loses what Chinese tradition called the mandate of Heaven, the right to rule. Mencius said that the people are the most important element in a state and the ruler the least.",
        "He went further than most Confucians dared. Asked whether it was right for a minister to kill his king, as the founders of earlier dynasties had overthrown the last bad kings, he answered that a ruler who wrecks benevolence and righteousness is a mere fellow, and that he had heard of the punishment of a fellow, never of the killing of a king.",
        "Mencius also attacked the two rival schools of his day: the followers of Yang Zhu, who taught care for oneself above all, and the Mohists, who taught equal care for everyone. The first, he said, leaves no place for a ruler, the second no place for a father. Care for others should start at home and extend outward.",
        "The next module turns to a book that answered the Confucians: the Daodejing, which says benevolence and righteousness come into vogue only once the great way is lost."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Bryan Van Norden, Mencius",
          "https://plato.stanford.edu/entries/mencius/"
        ],
        [
          "Chinese Literature, ed. Epiphanius Wilson (1900), with Legge’s Mencius (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/10056"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Bryan Van Norden, Mencius",
          "https://plato.stanford.edu/entries/mencius/"
        ],
        [
          "The Works of Mencius, trans. James Legge (sacred-texts.com)",
          "https://sacred-texts.com/cfu/menc/index.htm"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Chinese Ethics",
          "https://plato.stanford.edu/entries/ethics-chinese/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Bryan Van Norden, Mencius",
          "https://plato.stanford.edu/entries/mencius/"
        ],
        [
          "Chinese Literature, ed. Epiphanius Wilson (1900), with Legge’s Mencius (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/10056"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Bryan Van Norden, Mencius",
          "https://plato.stanford.edu/entries/mencius/"
        ],
        [
          "The Works of Mencius, trans. James Legge (sacred-texts.com)",
          "https://sacred-texts.com/cfu/menc/index.htm"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Xunzi",
          "https://plato.stanford.edu/entries/xunzi/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Bryan Van Norden, Mencius",
          "https://plato.stanford.edu/entries/mencius/"
        ],
        [
          "The Works of Mencius, trans. James Legge (sacred-texts.com)",
          "https://sacred-texts.com/cfu/menc/index.htm"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Bryan Van Norden, Mencius",
          "https://plato.stanford.edu/entries/mencius/"
        ],
        [
          "The Works of Mencius, trans. James Legge (sacred-texts.com)",
          "https://sacred-texts.com/cfu/menc/index.htm"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Chinese Ethics",
          "https://plato.stanford.edu/entries/ethics-chinese/"
        ]
      ]
    ],
    "unit": "aristotle",
    "short": "Mencius",
    "era": "c. 372–289 BCE",
    "year": -320,
    "region": "China",
    "place": "Zou, in what is now Shandong, and the courts of the warring states",
    "people": [
      [
        "Mencius (Mengzi)",
        "c. 372–289 BCE"
      ]
    ]
  },
  {
    "id": "way",
    "title": "The Daodejing: the way that cannot be told",
    "tags": [
      "Chinese",
      "Ethics",
      "Politics",
      "Metaphysics",
      "Language"
    ],
    "period": "Ancient",
    "book": "course-laozi",
    "sec": 6,
    "anchor": "In the highest antiquity",
    "citation": "Daodejing XVII · James Legge’s translation",
    "read": "Read chapter XVII of the Daodejing in Legge’s translation. It ranks four kinds of ruler from best to worst. Notice who gets the credit for the good outcome in its last sentence.",
    "terms": [
      "ren",
      "dao"
    ],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Alan Chan, Laozi",
        "https://plato.stanford.edu/entries/laozi/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Chinese Ethics",
        "https://plato.stanford.edu/entries/ethics-chinese/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Confucius",
        "https://plato.stanford.edu/entries/confucius/"
      ],
      [
        "The Tao Te Ching, trans. James Legge (Standard Ebooks)",
        "https://standardebooks.org/ebooks/laozi/tao-te-ching/james-legge"
      ]
    ],
    "sections": [
      [
        "An old master and a gatekeeper",
        "The Daodejing, the classic of the way and its power, is traditionally credited to Laozi, the old master. An ancient biography written around 100 BCE says he was an archivist at the Zhou court, an older contemporary of Confucius, who wrote the book at the request of a gatekeeper as he left China for the west and was never seen again. Modern scholars doubt most of this. The text looks like a collection that grew over time, and bamboo manuscripts buried around 300 BCE, found at Guodian in 1993, contain early versions of parts of it.",
        "The book is short, about five thousand Chinese characters in eighty-one brief chapters, many of them rhymed. It may be the most translated Chinese book in the world, partly because almost every line can be read more than one way. Its first chapter warns the reader at once.",
        {
          "k": "passage",
          "x": "The Tao that can be trodden is not the enduring and unchanging Tao. The name that can be named is not the enduring and unchanging name.\n\n(Conceived of as) having no name, it is the Originator of heaven and earth; (conceived of as) having a name, it is the Mother of all things.",
          "cite": "Daodejing I, trans. James Legge",
          "book": "course-laozi",
          "sec": 1,
          "anchor": "The Tao that can be trodden is not the enduring and unchanging Tao."
        },
        "Legge spells the central word Tao; modern spelling writes dao. It means a way or path, and also a way of doing things, a method, and the act of speaking. The book plays on all of these. The first line can be read: a way that can be spoken of is not the constant way. Whatever lies at the root of everything cannot be captured by any name we give it, because names pick out one thing in contrast to others.",
        "Legge’s round brackets mark words he added to make the compressed Chinese read as English. Other translators fill the gaps differently, which is one reason translations of the Daodejing disagree so much."
      ],
      [
        "Beauty and ugliness arise together",
        "The second chapter makes a claim about names and opposites.",
        {
          "k": "passage",
          "x": "All in the world know the beauty of the beautiful, and in doing this they have (the idea of) what ugliness is; they all know the skill of the skilful, and in doing this they have (the idea of) what the want of skill is.\n\nSo it is that existence and nonexistence give birth the one to (the idea of) the other; that difficulty and ease produce the one (the idea of) the other; that length and shortness fashion out the one the figure of the other; that (the ideas of) height and lowness arise from the contrast of the one with the other; that the musical notes and tones become harmonious through the relation of one with another; and that being before and behind give the idea of one following another.\n\nTherefore the sage manages affairs without doing anything, and conveys his instructions without the use of speech.",
          "cite": "Daodejing II, trans. James Legge",
          "book": "course-laozi",
          "sec": 2,
          "anchor": "All in the world know the beauty of the beautiful"
        },
        "To call something beautiful is to divide the world into the beautiful and the ugly. To call something difficult is to make other things easy. Each name brings its opposite with it. The Daodejing suggests that the more sharply people draw such lines, praising some things and condemning others, the more they produce the very contrasts they dislike. The sage avoids drawing the lines in the first place.",
        "You met a related idea in Heraclitus, for whom opposites are bound together, such as day and night or the road up and the road down. There is no evidence of contact between Greece and China at this time; the likeness is a parallel, and the two use it differently. Heraclitus wants you to grasp the unity behind the opposites. The Daodejing wants you to stop pushing toward one side.",
        {
          "k": "passage",
          "x": "There was something undefined and complete, coming into existence before Heaven and Earth. How still it was and formless, standing alone, and undergoing no change, reaching everywhere and in no danger (of being exhausted)! It may be regarded as the Mother of all things.\n\nI do not know its name, and I give it the designation of the Tao (the Way or Course). Making an effort (further) to give it a name I call it The Great.",
          "cite": "Daodejing XXV, trans. James Legge",
          "book": "course-laozi",
          "sec": 9,
          "anchor": "There was something undefined and complete"
        },
        "The speaker of chapter XXV says he does not know its name, and that ‘Tao’ is only a designation.",
        {
          "k": "think",
          "q": "The book says the way cannot be named, then names it ‘the Tao’ and ‘the Great’. Is that a contradiction?",
          "a": "Chapter XXV handles it carefully: ‘I do not know its name’, and ‘dao’ is only a designation, a label used for convenience. The point is that no name captures what it labels. A reader can still complain that the book says a great deal about what it calls unsayable, a complaint later Daoists and Buddhists also discussed."
        }
      ],
      [
        "Water, and the use of empty space",
        "The Daodejing’s favourite image is water.",
        {
          "k": "passage",
          "x": "The highest excellence is like (that of) water. The excellence of water appears in its benefiting all things, and in its occupying, without striving (to the contrary), the low place which all men dislike. Hence (its way) is near to (that of) the Tao.",
          "cite": "Daodejing VIII, trans. James Legge",
          "book": "course-laozi",
          "sec": 3,
          "anchor": "The highest excellence is like (that of) water."
        },
        "Water yields to everything, takes the shape of whatever holds it and settles in the lowest place, which people avoid. Yet over time it wears away stone. A later chapter says nothing is softer or weaker than water, and nothing is better at overcoming what is hard and strong. Living things are soft and supple; dead things are stiff. The Daodejing turns the usual ranking upside down: softness, flexibility and the low position are strengths.",
        "A second image is emptiness.",
        {
          "k": "passage",
          "x": "The thirty spokes unite in the one nave; but it is on the empty space (for the axle), that the use of the wheel depends. Clay is fashioned into vessels; but it is on their empty hollowness, that their use depends. The door and windows are cut out (from the walls) to form an apartment; but it is on the empty space (within), that its use depends. Therefore, what has a (positive) existence serves for profitable adaptation, and what has not that for (actual) usefulness.",
          "cite": "Daodejing XI, trans. James Legge",
          "book": "course-laozi",
          "sec": 4,
          "anchor": "The thirty spokes unite in the one nave"
        },
        "A wheel turns because of the empty hole at its hub. A bowl holds water because of its hollow. A room is useful because of the space inside the walls. What is not there does as much work as what is. Readers have taken this as a lesson about rule and about life: leave room, and things can work.",
        {
          "k": "think",
          "q": "Can you think of something in your own life whose usefulness depends on empty space or on something left undone?",
          "a": "Gaps in a schedule, silence in a conversation that lets the other person speak, an unplanned afternoon. The Daodejing would add a ruler who leaves the people room to manage their own affairs, which is where the next section goes."
        }
      ],
      [
        "Doing nothing, and nothing left undone",
        "The person who follows the way practises wuwei, often translated as non-action. It means acting without forcing: the effortless, unforced action of water, which yields to everything and still wears away rock. Govern a large state, one chapter advises, as you would cook a small fish, which falls apart if you keep stirring it.",
        {
          "k": "passage",
          "x": "The Tao in its regular course does nothing (for the sake of doing it), and so there is nothing which it does not do.",
          "cite": "Daodejing XXXVII, trans. James Legge",
          "book": "course-laozi",
          "sec": 10,
          "anchor": "The Tao in its regular course does nothing"
        },
        {
          "k": "passage",
          "x": "He who devotes himself to learning (seeks) from day to day to increase (his knowledge); he who devotes himself to the Tao (seeks) from day to day to diminish (his doing).\n\nHe diminishes it and again diminishes it, till he arrives at doing nothing (on purpose). Having arrived at this point of non-action, there is nothing which he does not do.",
          "cite": "Daodejing XLVIII, trans. James Legge",
          "book": "course-laozi",
          "sec": 12,
          "anchor": "He who devotes himself to learning (seeks) from day to day"
        },
        "Learning adds something every day; following the way takes something away every day, until nothing is done on purpose. Wuwei is a way of acting: the way water flows, along the grain of things, without straining or imposing. The chapters on government say what happens when rulers strain and impose.",
        {
          "k": "passage",
          "x": "… In the kingdom the multiplication of prohibitive enactments increases the poverty of the people; the more implements to add to their profit that the people have, the greater disorder is there in the state and clan; the more acts of crafty dexterity that men possess, the more do strange contrivances appear; the more display there is of legislation, the more thieves and robbers there are.\n\nTherefore a sage has said, “I will do nothing (of purpose), and the people will be transformed of themselves; I will be fond of keeping still, and the people will of themselves become correct. I will take no trouble about it, and the people will of themselves become rich; I will manifest no ambition, and the people will of themselves attain to the primitive simplicity.”",
          "cite": "Daodejing LVII, trans. James Legge",
          "book": "course-laozi",
          "sec": 13,
          "anchor": "How do I know that it is so? By these facts:"
        },
        "More prohibitions make the people poorer, and more display of laws makes more thieves.",
        {
          "k": "steps",
          "t": "The case against heavy-handed rule (chapter LVII)",
          "x": [
            "More prohibitions make the people poorer.",
            "More display of laws produces more thieves and robbers.",
            "When the sage does nothing on purpose, the people transform themselves."
          ],
          "c": "So the ruler who does least governs best."
        }
      ],
      [
        "When the great way is abandoned",
        "The Daodejing is often read as a reply to the Confucians. When the great way is abandoned, one chapter says, then benevolence and righteousness appear. On this view, talk of humaneness and ritual is a symptom of a world that has already lost its way, and more moral rules only make people more calculating.",
        {
          "k": "passage",
          "x": "When the Great Tao (Way or Method) ceased to be observed, benevolence and righteousness came into vogue. (Then) appeared wisdom and shrewdness, and there ensued great hypocrisy.\n\nWhen harmony no longer prevailed throughout the six kinships, filial sons found their manifestation; when the states and clans fell into disorder, loyal ministers appeared.",
          "cite": "Daodejing XVIII, trans. James Legge",
          "book": "course-laozi",
          "sec": 7,
          "anchor": "When the Great Tao (Way or Method) ceased to be observed"
        },
        "You met the virtues named here in the modules on Confucius and Mencius: benevolence (ren), righteousness (yi) and filial piety. The Daodejing’s complaint is that people start praising them when the real thing is missing. Nobody praises filial sons in a family where everyone gets along.",
        {
          "k": "passage",
          "x": "If we could renounce our sageness and discard our wisdom, it would be better for the people a hundredfold. If we could renounce our benevolence and discard our righteousness, the people would again become filial and kindly. If we could renounce our artful contrivances and discard our (scheming for) gain, there would be no thieves nor robbers.",
          "cite": "Daodejing XIX, trans. James Legge",
          "book": "course-laozi",
          "sec": 8,
          "anchor": "If we could renounce our sageness and discard our wisdom"
        },
        "The oldest manuscripts, from Guodian, word chapter XIX differently and do not attack benevolence and righteousness by name, which suggests the sharpest anti-Confucian lines were added later. Mencius thought goodness grows from sprouts that need tending. The Daodejing worries that the tending itself, with its rules, rituals and praise, turns natural kindness into a performance. The chapter on ritual, XXXVIII, puts propriety at the bottom of its ranking: it appears when even righteousness has been lost, and it is the beginning of disorder.",
        {
          "k": "think",
          "q": "The Daodejing says praising a virtue is a sign that it is missing. Can you think of a case where that seems true, and one where it seems false?",
          "a": "True: a workplace that keeps putting up posters about honesty may have a problem with dishonesty. False: praising a child for sharing can help the child learn to share, as Mencius and Aristotle would both insist. The disagreement is about whether goodness is taught or recovered."
        }
      ],
      [
        "The ruler nobody notices",
        "Chapter XVII, the one you will read, ranks rulers. The best are those the people barely know exist. Next come rulers the people love and praise. After them come rulers the people fear, and worst are rulers the people despise. When the best ruler’s work is done, the people all say that it happened of itself, by their own doing. Legge reads the chapter as a sequence of ages in history; many modern translators read it as a ranking of rulers, the reading followed here, and some versions of the text say the people only knew the best rulers existed.",
        {
          "k": "passage",
          "x": "In the highest antiquity, (the people) did not know that there were (their rulers). In the next age they loved them and praised them. In the next they feared them; in the next they despised them. Thus it was that when faith (in the Tao) was deficient (in the rulers) a want of faith in them ensued (in the people).\n\nHow irresolute did those (earliest rulers) appear, showing (by their reticence) the importance which they set upon their words! Their work was done and their undertakings were successful, while the people all said, “We are as we are, of ourselves!”",
          "cite": "Daodejing XVII, trans. James Legge",
          "book": "course-laozi",
          "sec": 6,
          "anchor": "In the highest antiquity"
        },
        "Set this beside Confucius’ image of the wind and the grass. Both traditions reject rule by force and punishment. Both imagine a ruler whose influence works without commands. But they disagree about how. The Confucian ruler is visible: an example everyone can see, whose virtue spreads through ritual and imitation, and the people may well love and praise him, the Daodejing’s second rank. The Daoist ruler withdraws. His success is measured by how little anyone notices him.",
        "Near its end the book sketches its ideal: a small state with few people, where boats and carriages go unused, weapons are never brought out, the people enjoy their plain food and clothes, and neighbouring states are close enough to hear each other’s dogs and chickens, yet nobody bothers to visit.",
        "Each position has a cost. The Confucian must explain why ritual carries real moral weight and how the ruler’s example reaches people who never see him. The Daoist must explain how a state can run with so little action, and what to do when a neighbour invades. The two traditions argued with each other for two thousand years and shaped Chinese political thought between them. The next module meets the second great Daoist book, the Zhuangzi, which tells its philosophy in stories."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Alan Chan, Laozi",
          "https://plato.stanford.edu/entries/laozi/"
        ],
        [
          "The Tao Te Ching, trans. James Legge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/laozi/tao-te-ching/james-legge"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Alan Chan, Laozi",
          "https://plato.stanford.edu/entries/laozi/"
        ],
        [
          "The Tao Te Ching, trans. James Legge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/laozi/tao-te-ching/james-legge"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Alan Chan, Laozi",
          "https://plato.stanford.edu/entries/laozi/"
        ],
        [
          "The Tao Te Ching, trans. James Legge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/laozi/tao-te-ching/james-legge"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Alan Chan, Laozi",
          "https://plato.stanford.edu/entries/laozi/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Chinese Ethics",
          "https://plato.stanford.edu/entries/ethics-chinese/"
        ],
        [
          "The Tao Te Ching, trans. James Legge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/laozi/tao-te-ching/james-legge"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Alan Chan, Laozi",
          "https://plato.stanford.edu/entries/laozi/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Confucius",
          "https://plato.stanford.edu/entries/confucius/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Chinese Ethics",
          "https://plato.stanford.edu/entries/ethics-chinese/"
        ],
        [
          "The Tao Te Ching, trans. James Legge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/laozi/tao-te-ching/james-legge"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Alan Chan, Laozi",
          "https://plato.stanford.edu/entries/laozi/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Confucius",
          "https://plato.stanford.edu/entries/confucius/"
        ],
        [
          "The Tao Te Ching, trans. James Legge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/laozi/tao-te-ching/james-legge"
        ]
      ]
    ],
    "unit": "aristotle",
    "era": "c. 4th–3rd century BCE",
    "year": -300,
    "region": "China",
    "place": "China, in the Warring States period",
    "short": "The Daodejing",
    "people": [
      [
        "Laozi, traditional author",
        "dates unknown"
      ]
    ]
  },
  {
    "id": "zhuangzi",
    "title": "Zhuangzi: the butterfly, the cook and the fishes",
    "tags": [
      "Chinese",
      "Epistemology",
      "Metaphysics",
      "Ethics",
      "Language"
    ],
    "period": "Ancient",
    "book": "course-zhuangzi",
    "sec": 3,
    "anchor": "Prince Hui's cook was cutting up a bullock",
    "citation": "Zhuangzi, chapter III · Herbert A. Giles’s translation",
    "read": "Read the story of the cook in Giles’s translation. Notice how the cook describes the stages of his skill, from the first year to the nineteenth, and what changes in how he sees the ox.",
    "terms": [],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Zhuangzi",
        "https://plato.stanford.edu/entries/zhuangzi/"
      ],
      [
        "Internet Encyclopedia of Philosophy · Zhuangzi",
        "https://iep.utm.edu/zhuangzi/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · School of Names",
        "https://plato.stanford.edu/entries/school-names/"
      ],
      [
        "Chuang Tzŭ, trans. Herbert A. Giles (1889), Project Gutenberg",
        "https://www.gutenberg.org/ebooks/59709"
      ]
    ],
    "sections": [
      [
        "A book of stories",
        "Zhuangzi, Master Zhuang, whose personal name was Zhuang Zhou, lived in the state of Song in the late fourth century BCE, a near contemporary of Mencius and of Aristotle. An ancient historian says he held a minor post at a lacquer orchard and turned down an offer to become a king’s chief minister. Almost everything else we know of him comes from the book named after him.",
        "The Zhuangzi is unlike any other book in this course. It argues through stories, jokes, dialogues with talking animals, and conversations between Confucius and characters who make fun of him. Of its thirty-three chapters, the first seven, the Inner Chapters, are usually credited to Zhuangzi himself. The rest were added by followers and others over the next century or two. Three of the passages in this module, the frog, the fishes and the wife’s death, come from those later chapters.",
        "Many of the stories feature Hui Shi, in Giles’s spelling Hui Tzŭ, whom the book presents as Zhuangzi’s friend: a thinker famous for paradoxes and clever arguments about names and things. The two disagree about almost everything and obviously enjoy it. In the very first chapter, Hui Shi complains that Zhuangzi’s words are like a big, gnarled tree that no carpenter can use.",
        {
          "k": "passage",
          "x": "Hui Tzŭ said to Chuang Tzŭ, \"Sir, I have a large tree, of a worthless kind. Its trunk is so irregular and knotty that it cannot be measured out for planks; while its branches are so twisted as to admit of no geometrical subdivision whatever. It stands by the roadside, but no carpenter will look at it. And your words, sir, are like that tree;--big and useless, not wanted by anybody.\"\n\n\"Sir,\" rejoined Chuang Tzŭ, \"have you never seen a wild cat, crouching down in wait for its prey? Right and left it springs from bough to bough, high and low alike,--until perchance it gets caught in a trap or dies in a snare. On the other hand, there is the yak with its great huge body. It is big enough in all conscience, but it cannot catch mice.\n\n\"Now if you have a big tree and are at a loss what to do with it, why not plant it in the domain of non-existence, whither you might betake yourself to inaction by its side, to blissful repose beneath its shade?\n\nThere it would be safe from the axe and from all other injury; for being of no use to others, itself would be free from harm.\"",
          "cite": "Zhuangzi, chapter I, trans. Herbert A. Giles",
          "book": "course-zhuangzi",
          "sec": 1,
          "anchor": "Hui Tzŭ said to Chuang Tzŭ, \"Sir, I have a large tree"
        },
        "The useless tree is one of the book’s favourite figures. Things that are useful get used up: the good timber is cut, the clever wildcat is trapped. Something that serves nobody’s purposes is left to grow old in peace. The book’s question is whose idea of usefulness we have been living by."
      ],
      [
        "The frog in the well",
        "In Zhuangzi’s time, Confucians and Mohists argued constantly about what is right. Each called right what the other called wrong. Zhuangzi’s second chapter asks how anyone could settle such a dispute. If you and I argue and you win, does that make you right? Should we ask a third person? If he agrees with one of us, he cannot judge fairly; if he disagrees with both of us, he cannot judge either.",
        "Behind the problem is the thought that every judgment is made from somewhere. What counts as this or that, right or wrong, depends on where the speaker stands. A later chapter makes the point with a story about a frog that has never left its well. In it, Prince Mou of Wei (Giles’s Kung Tzŭ Mou) answers the logician Gongsun Long, who has out-argued every school but cannot follow Zhuangzi and asks for his secret.",
        {
          "k": "passage",
          "x": "Kung Tzŭ Mou leant over the table and sighed. Then he looked up to heaven, and smiling replied, saying, \"Have you never heard of the frog in the old well?--The frog said to the turtle of the eastern sea, 'Happy indeed am I! I hop on to the rail around the well. I rest in the hollow of some broken brick. Swimming, I gather the water under my arms and shut my mouth. I plunge into the mud, burying my feet and toes; and not one of the cockles, crabs, or tadpoles I see around me are my match. … Why do you not come, Sir, and pay me a visit?'\n\n\"Now the turtle of the eastern sea had not got its left leg down ere its right had already stuck fast, so it shrank back and begged to be excused. It then described the sea, saying, 'A thousand li would not measure its breadth, nor a thousand fathoms its depth. In the days of the Great Yü, there were nine years of flood out of ten; but this did not add to its bulk. In the days of T'ang, there were seven years out of eight of drought; but this did not narrow its span. Not to be affected by duration of time, not to be affected by volume of water,--such is the great happiness of the eastern sea.'",
          "cite": "Zhuangzi, chapter XVII, trans. Herbert A. Giles",
          "book": "course-zhuangzi",
          "sec": 4,
          "anchor": "Kung Tzŭ Mou leant over the table and sighed."
        },
        "The turtle describes the sea, which neither flood nor drought can change, and the frog is left speechless. The frog is perfectly happy, and its happiness is real. What it cannot imagine is that there is anything beyond the well. The Zhuangzi suggests that our certainties about right and wrong are like the frog’s certainty about the world.",
        {
          "k": "think",
          "q": "If every judgment is made from a standpoint, is the Zhuangzi saying that no view is better than any other?",
          "a": "Scholars disagree. On a sceptical reading, the book doubts that any standpoint can be shown correct. On a perspectival reading, some standpoints are wider than others, as the sea is wider than the well, and the sage moves easily among them without getting stuck in one. The frog story fits the second reading better: the turtle really does know more."
        }
      ],
      [
        "The butterfly",
        "The most famous passage in the book is a single short paragraph at the end of the second chapter.",
        {
          "k": "passage",
          "x": "Once upon a time, I, Chuang Tzŭ, dreamt I was a butterfly, fluttering hither and thither, to all intents and purposes a butterfly. I was conscious only of following my fancies as a butterfly, and was unconscious of my individuality as a man. Suddenly, I awaked, and there I lay, myself again. Now I do not know whether I was then a man dreaming I was a butterfly, or whether I am now a butterfly dreaming I am a man. Between a man and a butterfly there is necessarily a barrier. The transition is called Metempsychosis.",
          "cite": "Zhuangzi, chapter II, trans. Herbert A. Giles",
          "book": "course-zhuangzi",
          "sec": 2,
          "anchor": "Once upon a time, I, Chuang Tzŭ, dreamt I was a butterfly"
        },
        "Giles translates the last words as metempsychosis, the passing of a soul from one body into another. Most modern translators render the Chinese, wu hua, as the transformation of things. On that reading the story is about change: Zhuangzi and the butterfly are two passing forms in a world that never stops turning one thing into another.",
        "The passage also raises a question that Western philosophy would make famous much later. How do I know I am not dreaming now? Zhuangzi leaves the question open. He reports that he does not know, and moves on without distress.",
        {
          "k": "think",
          "q": "Zhuangzi says that between a man and a butterfly there is necessarily a barrier, a difference. Why add that, after saying he cannot tell which he is?",
          "a": "Without it, the story would say that Zhuangzi and the butterfly are simply the same. With it, they remain distinct, and the puzzle is about knowing which one is dreaming. Read with ‘the transformation of things’, the distinction is what makes change possible: one thing becomes another."
        }
      ],
      [
        "The cook",
        "The third chapter tells of a cook who cuts up an ox for a ruler. Giles’s ‘Prince Hui’ is Lord Wenhui; the cook is often called Cook Ding.",
        {
          "k": "passage",
          "x": "Prince Hui's cook was cutting up a bullock. Every blow of his hand, every heave of his shoulders, every tread of his foot, every thrust of his knee, every whshh of rent flesh, every chhk of the chopper, was in perfect harmony,--rhythmical like the dance of the Mulberry Grove, simultaneous like the chords of the Ching Shou.\n\n\"Well done!\" cried the Prince. \"Yours is skill indeed.\"\n\n\"Sire,\" replied the cook; \"I have always devoted myself to TAO. It is better than skill. When I first began to cut up bullocks, I saw before me simply whole bullocks. After three years' practice, I saw no more whole animals.\n\nAnd now I work with my mind and not with my eye. When my senses bid me stop, but my mind urges me on, I fall back upon eternal principles. I follow such openings or cavities as there may be, according to the natural constitution of the animal. I do not attempt to cut through joints: still less through large bones.\n\n\"A good cook changes his chopper once a year,--because he cuts. An ordinary cook, once a month,--because he hacks. But I have had this chopper nineteen years, and although I have cut up many thousand bullocks, its edge is as if fresh from the whetstone. For at the joints there are always interstices, and the edge of a chopper being without thickness, it remains only to insert that which is without thickness into such an interstice.",
          "cite": "Zhuangzi, chapter III, trans. Herbert A. Giles",
          "book": "course-zhuangzi",
          "sec": 3,
          "anchor": "Prince Hui's cook was cutting up a bullock."
        },
        "After three years he no longer saw whole oxen, only their parts and the spaces between them. He has learned the ox so well that he follows its natural joints and spaces, and the blade never dulls. This is the Daoist ideal of acting without forcing, wuwei, shown as a skill. It looks effortless because the effort has gone into years of practice, and the practice has made him responsive to the thing in front of him.",
        "Even so, he stays alert. When he comes to a difficult place, he slows down, focuses and moves his blade with great care. The ruler draws the moral: from the cook he has learned how to nourish life.",
        {
          "k": "think",
          "q": "Aristotle said that in the end what to do in a particular case is a matter for perception, trained by practice. Is the cook an Aristotelian?",
          "a": "There is a real likeness: both prize trained responsiveness to particulars over rules. The differences are in the aim. Aristotle’s practical wisdom serves living well in a city, among friends and fellow citizens; the cook’s skill is a model for moving through the world without strain, and the ruler takes from it a lesson about preserving his life."
        }
      ],
      [
        "The pleasure of fishes",
        "In one of the later chapters, Zhuangzi and Hui Shi stroll onto a bridge over the river Hao.",
        {
          "k": "passage",
          "x": "Chuang Tzŭ and Hui Tzŭ had strolled on to the bridge over the Hao, when the former observed, \"See how the minnows are darting about! That is the pleasure of fishes.\"\n\n\"You not being a fish yourself,\" said Hui Tzŭ, \"how can you possibly know in what consists the pleasure of fishes?\"\n\n\"And you not being I,\" retorted Chuang Tzŭ, \"how can you know that I do not know?\"\n\n\"If I, not being you, cannot know what you know,\" urged Hui Tzŭ, \"it follows that you, not being a fish, cannot know in what consists the pleasure of fishes.\"\n\n\"Let us go back,\" said Chuang Tzŭ, \"to your original question. You asked me how I knew in what consists the pleasure of fishes. Your very question shows that you knew I knew. I knew it from my own feelings on this bridge.\"",
          "cite": "Zhuangzi, chapter XVII, trans. Herbert A. Giles",
          "book": "course-zhuangzi",
          "sec": 4,
          "anchor": "Chuang Tzŭ and Hui Tzŭ had strolled on to the bridge over the Hao"
        },
        "Hui Shi’s objection is that Zhuangzi, not being a fish, cannot know what fish enjoy.",
        {
          "k": "steps",
          "t": "Hui Shi’s argument",
          "x": [
            "If I cannot know your mind because I am not you, the same principle applies to you and the fish.",
            "You are not a fish.",
            "Not being a fish, you stand to the fish as I stand to you."
          ],
          "c": "So you do not know that the fish are enjoying themselves."
        },
        "Zhuangzi’s last reply is slippery on purpose. Hui Shi asked ‘how do you know’, and the Chinese can also mean ‘from where do you know’. Zhuangzi answers the second question: he knew it here, standing on the bridge. Some readers take this as a trick with words. Others see a serious point: knowledge happens from a place, in a living encounter, and Hui Shi’s demand for knowledge from nowhere would make knowing anything impossible, including Hui Shi’s own claim about what Zhuangzi knows."
      ],
      [
        "Drumming on a bowl",
        "Hui Shi appears once more, when Zhuangzi’s wife has died. He finds his friend sitting on the ground, drumming on a bowl and singing.",
        {
          "k": "passage",
          "x": "When Chuang Tzŭ's wife died, Hui Tzŭ went to condole. He found the widower sitting on the ground, singing, with his legs spread out at a right angle, and beating time on a bowl.\n\n\"To live with your wife,\" exclaimed Hui Tzŭ, \"and see your eldest son grow up to be a man, and then not to shed a tear over her corpse,--this would be bad enough. But to drum on a bowl, and sing; surely this is going too far.\"\n\n\"Not at all,\" replied Chuang Tzŭ. \"When she died, I could not help being affected by her death. Soon, however, I remembered that she had already existed in a previous state before birth, without form, or even substance; that while in that unconditioned condition, substance was added to spirit; that this substance then assumed form; and that the next stage was birth. And now, by virtue of a further change, she is dead, passing from one phase to another like the sequence of spring, summer, autumn, and winter. And while she is thus lying asleep in Eternity, for me to go about weeping and wailing would be to proclaim myself ignorant of these natural laws. Therefore I refrain.\"",
          "cite": "Zhuangzi, chapter XVIII, trans. Herbert A. Giles",
          "book": "course-zhuangzi",
          "sec": 5,
          "anchor": "When Chuang Tzŭ's wife died, Hui Tzŭ went to condole."
        },
        "Zhuangzi admits he grieved at first. Then he thought it through. His wife came from the same endless process of change that produced everything else, and she has returned to it, as spring turns to summer. Weeping as if something unnatural had happened would mean misunderstanding the world.",
        "The next unit returns to Greece, where, in the decades around Alexander’s conquests, Diogenes the Cynic and the schools after him offered whole ways of life. One of them, Epicurus’ Garden, taught that death is nothing to us for a different reason: when death is, we are not. Set the two side by side and you see two of the oldest attempts to take the fear out of dying."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Zhuangzi",
          "https://plato.stanford.edu/entries/zhuangzi/"
        ],
        [
          "Internet Encyclopedia of Philosophy · Zhuangzi",
          "https://iep.utm.edu/zhuangzi/"
        ],
        [
          "Chuang Tzŭ, trans. Herbert A. Giles (1889), Project Gutenberg",
          "https://www.gutenberg.org/ebooks/59709"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Zhuangzi",
          "https://plato.stanford.edu/entries/zhuangzi/"
        ],
        [
          "Internet Encyclopedia of Philosophy · Zhuangzi",
          "https://iep.utm.edu/zhuangzi/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · School of Names",
          "https://plato.stanford.edu/entries/school-names/"
        ],
        [
          "Chuang Tzŭ, trans. Herbert A. Giles (1889), Project Gutenberg",
          "https://www.gutenberg.org/ebooks/59709"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Zhuangzi",
          "https://plato.stanford.edu/entries/zhuangzi/"
        ],
        [
          "Internet Encyclopedia of Philosophy · Zhuangzi",
          "https://iep.utm.edu/zhuangzi/"
        ],
        [
          "Chuang Tzŭ, trans. Herbert A. Giles (1889), Project Gutenberg",
          "https://www.gutenberg.org/ebooks/59709"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Zhuangzi",
          "https://plato.stanford.edu/entries/zhuangzi/"
        ],
        [
          "Chuang Tzŭ, trans. Herbert A. Giles (1889), Project Gutenberg",
          "https://www.gutenberg.org/ebooks/59709"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Zhuangzi",
          "https://plato.stanford.edu/entries/zhuangzi/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · School of Names",
          "https://plato.stanford.edu/entries/school-names/"
        ],
        [
          "Chuang Tzŭ, trans. Herbert A. Giles (1889), Project Gutenberg",
          "https://www.gutenberg.org/ebooks/59709"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Zhuangzi",
          "https://plato.stanford.edu/entries/zhuangzi/"
        ],
        [
          "Chuang Tzŭ, trans. Herbert A. Giles (1889), Project Gutenberg",
          "https://www.gutenberg.org/ebooks/59709"
        ]
      ]
    ],
    "unit": "aristotle",
    "short": "Zhuangzi",
    "era": "fl. late 4th century BCE",
    "year": -300,
    "region": "China",
    "place": "Meng, in the state of Song",
    "people": [
      [
        "Zhuangzi (Zhuang Zhou)",
        "fl. late 4th century BCE"
      ],
      [
        "Hui Shi, whom the book presents as his friend",
        "4th century BCE"
      ]
    ]
  },
  {
    "id": "cynics",
    "title": "Diogenes the Cynic: living like a dog",
    "tags": [
      "Greek",
      "Ethics",
      "Politics"
    ],
    "period": "Ancient",
    "book": "course-schools",
    "sec": 1,
    "anchor": "Once, while he was sitting in the sun in the Craneum",
    "citation": "Diogenes Laertius, Lives VI · C. D. Yonge’s translation",
    "read": "Read the anecdotes about Diogenes in Diogenes Laertius, Book VI, in Yonge’s translation. Pick two of them and say, for each, which belief of his audience Diogenes was trying to upset.",
    "terms": [],
    "sources": [
      [
        "Internet Encyclopedia of Philosophy · Cynics",
        "https://iep.utm.edu/cynics/"
      ],
      [
        "Internet Encyclopedia of Philosophy · Diogenes of Sinope",
        "https://iep.utm.edu/diogenes-of-sinope/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Stoicism",
        "https://plato.stanford.edu/entries/stoicism/"
      ],
      [
        "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers, trans. C. D. Yonge (Standard Ebooks)",
        "https://standardebooks.org/ebooks/diogenes-laertius/the-lives-and-opinions-of-eminent-philosophers/c-d-yonge"
      ]
    ],
    "sections": [
      [
        "A philosopher in a jar",
        "Diogenes came from Sinope, a Greek city on the southern coast of the Black Sea, and lived from about 404 to 323 BCE, dying in Corinth in the same year as Alexander the Great. He spent much of his life in Athens and Corinth, owned almost nothing and slept in a large storage jar in the open. He wrote little or nothing that survives. What we have are stories, most of them collected centuries later by Diogenes Laertius, whose book also preserves Epicurus’ letters, which you will meet in the next module.",
        "Even the story of how he left home is uncertain, and Diogenes Laertius gives several versions.",
        {
          "k": "passage",
          "x": "Diogenes was a native of Sinope, the son of Hicesius, a money-changer. And Diocles says that he was forced to flee from his native city, as his father kept the public bank there, and had adulterated the coinage. But Eubulides, in his essay on Diogenes, says that it was Diogenes himself who did this, and that he was banished with his father. And indeed he himself, in his Pordalus, says of himself that he had adulterated the public money. Others say that he was one of the curators, and was persuaded by the artisans employed, and that he went to Delphi, or else to the oracle at Delos, and there consulted Apollo as to whether he should do what people were trying to persuade him to do; and that, as the God gave him permission to do so, Diogenes, not comprehending that the God meant that he might change the political customs of his country if he could, adulterated the coinage; …",
          "cite": "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers VI, 20, trans. C. D. Yonge",
          "book": "course-schools",
          "sec": 1,
          "anchor": "Diogenes was a native of Sinope"
        },
        "Coins from Sinope show that its money really was tampered with at about this time, so the scandal is one of the few facts about Diogenes that historians accept. In one version, the oracle told him to alter the political currency, and he first took the command literally. The Greek word for currency, nomisma, comes from nomos, custom or law. Defacing the currency became a picture of what Diogenes did for the rest of his life: he took the customs everyone accepted and showed them to be counterfeit.",
        "Ancient writers named Antisthenes, a follower of Socrates, as the first Cynic and Diogenes as his student. Modern scholars treat that line of descent with suspicion. Antisthenes probably died around the time Diogenes reached Athens, and Plato and Xenophon, who knew Antisthenes, never call him a dog. Cynicism probably grew up as a way of life around Diogenes’ example."
      ],
      [
        "Living like a dog",
        "The name Cynic comes from the Greek kynikos, dog-like. Ancient writers gave several explanations of the name, and the one that stuck is Diogenes’ behaviour: he ate, slept and relieved himself in public, without shame, as dogs do. He took the insult as a badge. Asked why he was called a dog, he said that he fawned on those who gave him something, barked at those who did not, and bit the wicked.",
        "Behind the behaviour was a serious claim. Most of what people think they need, they need only because of custom. Nature needs very little. Diogenes Laertius tells how Diogenes learned this.",
        {
          "k": "passage",
          "x": "And when, as Theophrastus tells us in his Megaric Philosopher, he saw a mouse running about and not seeking for a bed, nor taking care to keep in the dark, nor looking for any of those things which appear enjoyable to such an animal, he found a remedy for his own poverty. …\n\nOn one occasion he saw a child drinking out of its hands, and so he threw away the cup which belonged to his wallet, saying: “That child has beaten me in simplicity.” He also threw away his spoon after seeing a boy, when he had broken his vessel, take up his lentils with a crust of bread. …",
          "cite": "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers VI, 22, 37, trans. C. D. Yonge",
          "book": "course-schools",
          "sec": 1,
          "anchor": "And when, as Theophrastus tells us in his Megaric Philosopher"
        },
        "You met the contrast between nature and convention, phusis and nomos, in the module on the Sophists. Callicles used it to argue that the strong should take more. Diogenes used it the other way: if convention is arbitrary, then wealth, rank and reputation are worth nothing, and a person who needs nothing is free.",
        {
          "k": "passage",
          "x": "They also teach that men ought to live simply, using only plain food in moderate quantities, wearing nothing but a cloak, and despising riches and glory and nobleness of birth; accordingly some of them feed upon nothing beyond herbs and cold water, living in any shelter that they can find, or in tubs as Diogenes did; for he used to say that it was the peculiar property of the Gods to want nothing, and that, therefore, when a man wished for nothing he was like the Gods.",
          "cite": "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers VI, 104, trans. C. D. Yonge",
          "book": "course-schools",
          "sec": 1,
          "anchor": "They also teach that men ought to live simply"
        },
        {
          "k": "think",
          "q": "Diogenes threw away his cup when he saw a child drink from its hands. Where would you draw the line between what you need and what you only think you need?",
          "a": "Diogenes would push the line further than almost anyone: food, water, a cloak and somewhere to sleep. Epicurus, in the next module, draws it in a similar place with a different reason, pleasure, and keeps friendship on the list. The exercise is to notice how many of your needs come from what other people around you have."
        }
      ],
      [
        "Philosophy as performance",
        "Diogenes argued mostly by doing things. His targets included Plato, whose definitions he mocked in public.",
        {
          "k": "passage",
          "x": "Plato defined man thus: “Man is a two-footed, featherless animal,” and was much praised for the definition; so Diogenes plucked a cock and brought it into his school and said: “This is Plato’s man.” On which account this addition was made to the definition: “With broad flat nails.” …\n\nWhen Plato was discoursing about his “ideas,” and using the nouns “tableness” and “cupness;”⁠—“I, O Plato!” interrupted Diogenes, “see a table and a cup, but I see no tableness or cupness.” Plato made answer: “That is natural enough, for you have eyes by which a cup and a table are contemplated; but you have not intellect by which tableness and cupness are seen.”",
          "cite": "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers VI, 40, 53, trans. C. D. Yonge",
          "book": "course-schools",
          "sec": 1,
          "anchor": "Plato defined man thus"
        },
        "The plucked chicken is a joke with a point. A definition that a chicken can satisfy is a bad definition, and Diogenes made the point more vividly than any written objection could. The exchange about tableness goes deeper. You met Plato’s theory of Forms in the module on the cave. Diogenes stands for the plain view that only individual things exist, and Plato answers that he lacks the intelligence to see more.",
        "In another story, Diogenes lit a lamp in the daytime and walked around with it, saying that he was looking for a human being, probably meaning that the Athenians around him were not yet fully human.",
        {
          "k": "think",
          "q": "Is a stunt like the plucked chicken a philosophical argument?",
          "a": "It has the shape of one: it offers a counterexample to a definition, and it spread because it was funny. A joke can make a view look silly without showing it false. This one did more: the counterexample was real, and the definition had to be repaired with broad flat nails."
        }
      ],
      [
        "The dog and the king",
        "The most famous stories put Diogenes beside the most powerful man of his age.",
        {
          "k": "passage",
          "x": "… Once, while he was sitting in the sun in the Craneum, Alexander was standing by, and said to him: “Ask any favor you choose of me.” And he replied: “Cease to shade me from the sun.” …\n\nOnce Alexander the Great came and stood by him, and said: “I am Alexander, the great king.”⁠—“And I,” said he, “am Diogenes the dog.” …",
          "cite": "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers VI, 38, 60, trans. C. D. Yonge",
          "book": "course-schools",
          "sec": 1,
          "anchor": "Once, while he was sitting in the sun in the Craneum"
        },
        "These meetings are probably legends, like many stories about Diogenes. They were told and retold because they capture something the Cynics valued: freedom of speech, parrhēsia, the willingness to say exactly what you think to anyone, including a king. Diogenes called it the most beautiful thing in the world. A man who needs nothing from Alexander has no reason to flatter him. Diogenes Laertius adds that Alexander said that if he were not Alexander, he would like to be Diogenes.",
        {
          "k": "steps",
          "t": "Why the Cynic is free",
          "x": [
            "Whoever needs something from another person can be controlled by them.",
            "The Cynic has trained himself to need nothing that others can give or take away.",
            "Nobody can control a person who needs nothing from them."
          ],
          "c": "So the Cynic is free, even in front of a king."
        }
      ],
      [
        "A citizen of the world",
        "Asked where he came from, Diogenes gave an answer that would outlast every city in Greece.",
        {
          "k": "passage",
          "x": "… The question was put to him what countryman he was, and he replied: “A Citizen of the world.” …",
          "cite": "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers VI, 63, trans. C. D. Yonge",
          "book": "course-schools",
          "sec": 1,
          "anchor": "When he was asked what advantage he had derived from philosophy"
        },
        "The Greek word is kosmopolitēs, the source of cosmopolitan. For a Greek, your city was your identity: its laws, its gods, its citizens. Diogenes rejected all of that. Scholars disagree about what he put in its place. On one reading the word is purely negative, a refusal to belong to any city, and gained positive content only when the Stoics took it up. John Moles argued that it already meant something positive for the Cynics: membership of the cosmos, with nature as its only law.",
        "Diogenes’ best-known follower was Crates of Thebes, who gave away a large fortune to live as a Cynic. Hipparchia, the first woman Cynic philosopher we know of, turned down richer suitors, insisted on marrying Crates against her parents’ wishes, and lived the same life beside him, going to dinners and arguing in public, which almost no Greek woman of her time did."
      ],
      [
        "From the jar to the porch",
        "Late in the fourth century BCE, a merchant from Cyprus named Zeno was shipwrecked near Athens. Diogenes Laertius gives his age as about thirty, and cites another source that says twenty-two. He tells what happened next.",
        {
          "k": "passage",
          "x": "… Having purchased a quantity of purple from Phoenicia, he was shipwrecked close to the Piraeus; and when he had made his way from the coast as far as Athens, he sat down by a bookseller’s stall, being now about thirty years of age. And as he took up the second book of Xenophon’s Memorabilia and began to read it, he was delighted with it, and asked where such men as were described in that book lived; and as Crates happened very seasonably to pass at the moment, the bookseller pointed him out and said: “Follow that man.” From that time forth he became a pupil of Crates; …",
          "cite": "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers VII, 2–3, trans. C. D. Yonge",
          "book": "course-schools",
          "sec": 2,
          "anchor": "He was a pupil, as has been already stated, of Crates."
        },
        "Zeno went on to found the Stoic school, and Cynic ideas run through it: virtue is enough for happiness, wealth and reputation do not matter, and a wise person is a citizen of the world. Zeno’s early Republic was close enough to Cynicism that some joked he had written it upon the tail of the dog. Later Stoics softened the shamelessness or dropped it, and some, such as Epictetus, held Diogenes up as a model.",
        "Not everyone admired the Cynics. Critics saw them as beggars who mistook rudeness for wisdom, and many later Cynics gave them grounds. The question Diogenes raised remains: how much of what you want comes from nature, and how much from the people around you?",
        "The next module goes to Epicurus, who opened his school in Athens about sixteen years after Diogenes died and gave his own answer to that question: very little is needed for happiness, and what is needed is easy to get."
      ]
    ],
    "refs": [
      [
        [
          "Internet Encyclopedia of Philosophy · Diogenes of Sinope",
          "https://iep.utm.edu/diogenes-of-sinope/"
        ],
        [
          "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers, trans. C. D. Yonge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/diogenes-laertius/the-lives-and-opinions-of-eminent-philosophers/c-d-yonge"
        ]
      ],
      [
        [
          "Internet Encyclopedia of Philosophy · Diogenes of Sinope",
          "https://iep.utm.edu/diogenes-of-sinope/"
        ],
        [
          "Internet Encyclopedia of Philosophy · Cynics",
          "https://iep.utm.edu/cynics/"
        ],
        [
          "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers, trans. C. D. Yonge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/diogenes-laertius/the-lives-and-opinions-of-eminent-philosophers/c-d-yonge"
        ]
      ],
      [
        [
          "Internet Encyclopedia of Philosophy · Diogenes of Sinope",
          "https://iep.utm.edu/diogenes-of-sinope/"
        ],
        [
          "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers, trans. C. D. Yonge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/diogenes-laertius/the-lives-and-opinions-of-eminent-philosophers/c-d-yonge"
        ]
      ],
      [
        [
          "Internet Encyclopedia of Philosophy · Diogenes of Sinope",
          "https://iep.utm.edu/diogenes-of-sinope/"
        ],
        [
          "Internet Encyclopedia of Philosophy · Cynics",
          "https://iep.utm.edu/cynics/"
        ],
        [
          "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers, trans. C. D. Yonge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/diogenes-laertius/the-lives-and-opinions-of-eminent-philosophers/c-d-yonge"
        ]
      ],
      [
        [
          "Internet Encyclopedia of Philosophy · Cynics",
          "https://iep.utm.edu/cynics/"
        ],
        [
          "Internet Encyclopedia of Philosophy · Diogenes of Sinope",
          "https://iep.utm.edu/diogenes-of-sinope/"
        ],
        [
          "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers, trans. C. D. Yonge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/diogenes-laertius/the-lives-and-opinions-of-eminent-philosophers/c-d-yonge"
        ]
      ],
      [
        [
          "Internet Encyclopedia of Philosophy · Cynics",
          "https://iep.utm.edu/cynics/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Stoicism",
          "https://plato.stanford.edu/entries/stoicism/"
        ],
        [
          "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers, trans. C. D. Yonge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/diogenes-laertius/the-lives-and-opinions-of-eminent-philosophers/c-d-yonge"
        ]
      ]
    ],
    "unit": "hellenistic",
    "short": "The Cynics",
    "era": "c. 400–300 BCE",
    "year": -340,
    "region": "Greece",
    "place": "Athens and Corinth",
    "people": [
      [
        "Diogenes of Sinope",
        "c. 404–323 BCE"
      ],
      [
        "Crates of Thebes",
        "c. 365–285 BCE"
      ],
      [
        "Hipparchia of Maroneia",
        "4th century BCE"
      ]
    ]
  },
  {
    "id": "garden",
    "title": "Epicurus: how much is enough?",
    "tags": [
      "Greek",
      "Hellenistic",
      "Ethics",
      "Mind"
    ],
    "period": "Ancient",
    "book": "classic-lucretius-nature",
    "sec": 3,
    "anchor": "Therefore death to us",
    "citation": "Lucretius · Of the Nature of Things III, on death",
    "read": "Read Lucretius’ argument that death is nothing to us, the passage that begins “Therefore death to us / Is nothing.” Notice how he uses the time before you were born, when Carthage and Rome were at war, to make his point about the time after you die.",
    "terms": [
      "materialism",
      "deduction"
    ],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Epicurus",
        "https://plato.stanford.edu/entries/epicurus/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Lucretius",
        "https://plato.stanford.edu/entries/lucretius/"
      ]
    ],
    "sections": [
      [
        "A school in a garden",
        "Around 307 BCE, a philosopher from the island of Samos bought a garden just outside the walls of Athens and opened a school there. Epicurus’ school became known simply as the Garden. It was unusual in several ways. Members lived together as a community of friends, and ancient sources report that women and slaves were among them, which almost no other school allowed.",
        "Epicurus taught that pleasure is the goal of life, and his enemies took that to mean feasting and orgies. The rumours followed him for centuries; the English word epicure, someone devoted to fine food, still carries them. The real Garden was famously frugal. Its members lived mostly on bread and water. In a letter quoted by Diogenes Laertius, Epicurus asks a friend to send him a little pot of cheese, so that he can have a feast whenever he likes.",
        {
          "k": "passage",
          "x": "… And we think contentment a great good, not in order that we may never have but a little, but in order that if we have not much we may make use of a little, being genuinely persuaded that those men enjoy luxury most completely who are the best able to do without it; and that everything which is natural is easily provided, and what is useless is not easily procured. …",
          "cite": "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers X, 130, Letter to Menoeceus, trans. C. D. Yonge",
          "book": "course-schools",
          "sec": 4,
          "anchor": "Every pleasure is therefore a good on account of its own nature"
        },
        "That small joke contains the whole philosophy. If a pot of cheese can be a feast, then the person who has learned what really satisfies is very hard to make unhappy. Epicurus wanted to show people how much they already had."
      ],
      [
        "What survives",
        "Epicurus wrote a great deal, including a work On Nature in thirty-seven books, and nearly all of it is lost. Charred fragments of that work were recovered from a library buried by the eruption of Vesuvius at Herculaneum. Most of what we read today comes from one ancient biographer, Diogenes Laertius, who copied out three of Epicurus’ letters and a list of forty short sayings called the Principal Doctrines.",
        "The other great source is a poem. In the first century BCE, the Roman poet Lucretius set out Epicurus’ philosophy in six books of Latin verse, On the Nature of Things. Lucretius says he sweetens the medicine with poetry, as doctors smear honey on the rim of a cup of bitter wormwood so children will drink it. His poem is the fullest surviving account of Epicurean physics, and it is on your shelf.",
        "A later Epicurean, Philodemus, summed the teaching up as a fourfold cure: the gods are nothing to fear; death is nothing to worry about; what is good is easy to get; what is terrible is easy to endure. Each part of the cure rests on an argument, and this module looks at two of them: the one about desire and the one about death."
      ],
      [
        "Which desires have a limit?",
        "Epicurus calls pleasure the beginning and end of the blessed life. By pleasure he means, above all, the absence of pain in the body and of disturbance in the mind. A person free of hunger, cold and anxiety is in the highest state of pleasure, and adding luxuries only varies the pleasure without increasing it. His word for an untroubled mind is ataraxia, freedom from disturbance.",
        "In the Letter to Menoeceus, Epicurus sorts desires into kinds. Some are natural and necessary, such as the desire for food and shelter. Some are natural but unnecessary, such as the desire for rich food. Some are empty: they come from false beliefs, such as the belief that you need fame, power or endless wealth to be safe and happy.",
        {
          "k": "passage",
          "x": "“Of the desires, some are natural and necessary, some natural but not necessary, and some are neither natural nor necessary, but owe their existence to vain opinions.”\n\n(Epicurus thinks that those are natural and necessary which put an end to pains, as drink when one is thirsty; and that those are natural but not necessary which only diversify pleasure, but do not remove pain, such as expensive food; and that these are neither natural nor necessary which are such as crowns, or the erection of statues.)",
          "cite": "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers X, 149, Principal Doctrines 29, with the ancient note on it, trans. C. D. Yonge",
          "book": "course-schools",
          "sec": 4,
          "anchor": "“Of the desires, some are natural and necessary"
        },
        "The difference that matters is that natural desires have a limit. A hungry person needs a meal, and after that the desire is satisfied. Empty desires have no limit at all. There is no amount of fame or money after which the desire for more stops, so a person driven by them can never be satisfied. That is why Epicurus thought simple living was the route to pleasure. It costs little, it is easy to secure, and it leaves you free.",
        {
          "k": "think",
          "q": "Sort three things you wanted this week into Epicurus’ three kinds: natural and necessary, natural but unnecessary, empty.",
          "a": "Lunch is natural and necessary. A particular restaurant’s lunch is natural but unnecessary: it varies the pleasure without removing more pain. Wanting more followers than a rival is empty in Epicurus’ sense: it rests on a belief about what you need to be safe and has no point at which it is satisfied."
        },
        {
          "k": "passage",
          "x": "“Of all the things which wisdom provides for the happiness of the whole life, by far the most important is the acquisition of friendship.”",
          "cite": "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers X, 148, Principal Doctrines 27, trans. C. D. Yonge",
          "book": "course-schools",
          "sec": 4,
          "anchor": "“Of all the things which wisdom provides for the happiness of the whole life"
        }
      ],
      [
        "Death is nothing to us",
        "The second great source of disturbance is fear of death, and here Epicurus offers his most famous argument. All good and bad, he says, lies in sensation. Death is the end of sensation. So death is nothing to us. When we exist, death is not present, and when death is present, we no longer exist. There is never a moment at which death and the person it supposedly harms are in the same place.",
        {
          "k": "passage",
          "x": "Accustom yourself also to think death a matter with which we are not at all concerned, since all good and all evil is in sensation and since death is only the privation of sensation. On which account, the correct knowledge of the fact that death is no concern of ours makes the mortality of life pleasant to us, inasmuch as it sets forth no illimitable time, but relieves us for the longing for immortality. For there is nothing terrible in living to a man who rightly comprehends that there is nothing terrible in ceasing to live; so that he was a silly man who said that he feared death, not because it would grieve him when it was present, but because it did grieve him while it was future. For it is very absurd that that which does not distress a man when it is present, should afflict him when only expected. Therefore the most formidable of all evils, death, is nothing to us, since, when we exist, death is not present to us; and when death is present, then we have no existence. It is no concern then either of the living or of the dead; since to the one it has no existence, and the other class has no existence itself. …",
          "cite": "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers X, 124–125, Letter to Menoeceus, trans. C. D. Yonge",
          "book": "course-schools",
          "sec": 4,
          "anchor": "Accustom yourself also to think death a matter with which we are not at all concerned"
        },
        {
          "k": "steps",
          "t": "Epicurus’ argument against fearing death",
          "x": [
            "All good and bad lie in sensation.",
            "Death is the end of sensation.",
            "What cannot be felt cannot be bad for us."
          ],
          "c": "Death is nothing to us, and fearing it is a mistake."
        },
        "The argument depends on Epicurean physics. Following Democritus, whom you met earlier in the course, Epicurus held that everything is made of atoms moving in empty space, the mind included. When a person dies, the atoms of the mind scatter, and nothing is left to feel anything. There is no afterlife, and so nothing to fear from it either.",
        "Lucretius adds an argument not found in Epicurus’ surviving writings, the one you will read. Think back, he says, to the years before you were born, when Carthage and Rome fought for control of the world. Did that time trouble you? Nothing at all could reach you then, because you did not yet exist. The time after your death is a mirror of the time before your birth. If one was nothing to you, so is the other. Philosophers call this the symmetry argument.",
        {
          "k": "passage",
          "x": "Therefore death to us / Is nothing, nor concerns us in the least, / Since nature of mind is mortal evermore. / And just as in the ages gone before / We felt no touch of ill, when all sides round / To battle came the Carthaginian host, / And the times, shaken by tumultuous war, / Under the aery coasts of arching heaven / Shuddered and trembled, and all humankind / Doubted to which the empery should fall / By land and sea, thus when we are no more, / When comes that sundering of our body and soul / Through which we're fashioned to a single state, / Verily naught to us, us then no more, / Can come to pass, naught move our senses then— / No, not if earth confounded were with sea, / And sea with heaven. But if indeed do feel / The nature of mind and energy of soul, / After their severance from this body of ours, / Yet nothing 'tis to us who in the bonds / And wedlock of the soul and body live, / Through which we're fashioned to a single state. / And, even if time collected after death / The matter of our frames and set it all / Again in place as now, and if again / To us the light of life were given, O yet / That process too would not concern us aught, / When once the self-succession of our sense / Has been asunder broken. And now and here, / Little enough we're busied with the selves / We were aforetime, nor, concerning them, / Suffer a sore distress. For shouldst thou gaze / Backwards across all yesterdays of time / The immeasurable, thinking how manifold / The motions of matter are, then couldst thou well / Credit this too: often these very seeds / (From which we are to-day) of old were set / In the same order as they are to-day— / Yet this we can't to consciousness recall / Through the remembering mind. For there hath been / An interposed pause of life, and wide / Have all the motions wandered everywhere / From these our senses. For if woe and ail / Perchance are toward, then the man to whom / The bane can happen must himself be there / At that same time. But death precludeth this, / Forbidding life to him on whom might crowd / Such irk and care; and granted 'tis to know: / Nothing for us there is to dread in death, / No wretchedness for him who is no more, / The same estate as if ne'er born before, / When death immortal hath ta'en the mortal life.",
          "cite": "Lucretius, On the Nature of Things III, 830–869, trans. William Ellery Leonard",
          "book": "classic-lucretius-nature",
          "sec": 3,
          "anchor": "Therefore death to us / Is nothing"
        }
      ],
      [
        "Who would be harmed?",
        "Many readers find these arguments clever and still unconvincing. The most influential modern reply comes from Thomas Nagel, who argued in 1970 that death can be bad for a person by depriving them of the good things they would otherwise have had. A harm, on this view, does not have to be felt. If your friends mock you behind your back, it is bad for you even if you never find out. In the same way, death harms you by taking away the life you would have lived.",
        "Defenders of Epicurus ask when exactly this harm happens. Before death, the person has lost nothing yet. After death, there is no one left to have lost anything. Critics of the symmetry argument, Derek Parfit among them, ask a different question. Even if the time before birth and the time after death are alike, perhaps our attitudes to past and future are rightly different. Pains that are over rarely trouble us; pains still to come fill us with dread.",
        "Notice that both arguments are about being dead. Neither addresses the process of dying, which can be painful, or grief for people we lose. Epicurus allowed that either can be hard, and aimed at something narrower: removing the dread of not existing, which he thought poisoned people’s lives. The next module turns to the Garden’s great rival, the Stoics, who thought the key to a good life lay in judgment and virtue, with pleasure no part of the good at all."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Epicurus",
          "https://plato.stanford.edu/entries/epicurus/"
        ],
        [
          "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers, trans. C. D. Yonge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/diogenes-laertius/the-lives-and-opinions-of-eminent-philosophers/c-d-yonge"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Epicurus",
          "https://plato.stanford.edu/entries/epicurus/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Lucretius",
          "https://plato.stanford.edu/entries/lucretius/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Epicurus",
          "https://plato.stanford.edu/entries/epicurus/"
        ],
        [
          "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers, trans. C. D. Yonge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/diogenes-laertius/the-lives-and-opinions-of-eminent-philosophers/c-d-yonge"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Epicurus",
          "https://plato.stanford.edu/entries/epicurus/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Lucretius",
          "https://plato.stanford.edu/entries/lucretius/"
        ],
        [
          "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers, trans. C. D. Yonge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/diogenes-laertius/the-lives-and-opinions-of-eminent-philosophers/c-d-yonge"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Epicurus",
          "https://plato.stanford.edu/entries/epicurus/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Death",
          "https://plato.stanford.edu/entries/death/"
        ]
      ]
    ],
    "unit": "hellenistic",
    "era": "c. 307 BCE – 50 BCE",
    "year": -307,
    "region": "Greece",
    "place": "Athens; later Rome",
    "short": "Epicurus",
    "people": [
      [
        "Epicurus",
        "341–270 BCE"
      ],
      [
        "Lucretius",
        "c. 99–55 BCE"
      ]
    ]
  },
  {
    "id": "stoics",
    "title": "The Stoics: an insult and a judgment",
    "tags": [
      "Greek",
      "Roman",
      "Hellenistic",
      "Ethics",
      "Logic"
    ],
    "period": "Ancient",
    "book": "classic-aurelius-meditations",
    "sec": 2,
    "anchor": "Begin the morning by saying",
    "citation": "Marcus Aurelius · Meditations II.1",
    "read": "Read the first entry of Meditations Book II, which begins “Begin the morning by saying to thyself.” Find the reason Marcus gives for why he cannot be harmed by difficult people, and the separate reason he gives for continuing to work with them.",
    "terms": [
      "deduction",
      "virtue-ethics"
    ],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Stoicism",
        "https://plato.stanford.edu/entries/stoicism/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Epictetus",
        "https://plato.stanford.edu/entries/epictetus/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Marcus Aurelius",
        "https://plato.stanford.edu/entries/marcus-aurelius/"
      ]
    ],
    "sections": [
      [
        "An emperor talks to himself",
        "Around 170 CE, the most powerful man in the world was sitting in an army camp on the Danube frontier, writing notes to himself in Greek. Marcus Aurelius had been emperor of Rome for nearly a decade, much of it spent fighting Germanic tribes, managing plague and fighting a war with Parthia. The notes were never meant for publication. They survive under the title Meditations, though a better translation of their Greek title would be To Himself.",
        "Book II opens with an exercise for the morning. Today, Marcus tells himself, I will meet people who are meddling, ungrateful, arrogant, deceitful, envious and unsociable. They are like this because they do not know what is good and bad. But I do know, he goes on, and the person who does wrong is my kin, sharing in the same reason as I do. So none of them can harm me, since none of them can make me do wrong, and I cannot be angry with my own kin.",
        {
          "k": "passage",
          "x": "Begin the morning by saying to thyself, I shall meet with the busybody, the ungrateful, arrogant, deceitful, envious, unsocial. All these things happen to them by reason of their ignorance of what is good and evil. But I who have seen the nature of the good that it is beautiful, and of the bad that it is ugly, and the nature of him who does wrong, that it is akin to me, not only of the same blood or seed, but that it participates in the same intelligence and the same portion of the divinity, I can neither be injured by any of them, for no one can fix on me what is ugly, nor can I be angry with my kinsman, nor hate him. For we are made for cooperation, like feet, like hands, like eyelids, like the rows of the upper and lower teeth. To act against one another then is contrary to nature; and it is acting against one another to be vexed and to turn away.",
          "cite": "Marcus Aurelius, Meditations II.1, trans. George Long",
          "book": "classic-aurelius-meditations",
          "sec": 2,
          "anchor": "Begin the morning by saying to thyself"
        },
        "Then comes an image. We are made to work together, Marcus writes, like feet, hands, eyelids, or the upper and lower rows of teeth. To work against one another is contrary to nature, and being irritated with someone and turning away from them is a way of working against them. This is a private note by a man bracing himself to deal with difficult people, and every line of it applies a philosophy he had studied all his life: Stoicism."
      ],
      [
        "A painted porch, a slave and an emperor",
        "The Stoic school was founded in Athens around 300 BCE by Zeno, who came from Citium on Cyprus. Zeno had studied with the Cynic Crates, as you saw two modules ago. He taught in a public colonnade decorated with paintings, the Stoa Poikile or Painted Porch, and the school was named after it. A later head, Chrysippus, worked the system out in enormous detail, in logic, physics and ethics. Nearly all of the early Stoics’ writing is lost.",
        "What survives best is Roman Stoicism. Seneca, a statesman and playwright who advised the emperor Nero, wrote essays and letters on Stoic themes before Nero ordered his death in 65 CE. Epictetus was born a slave in the first century CE, was later freed, and taught in Greece. He wrote nothing himself. His student Arrian recorded his lectures as the Discourses and condensed them into a short Handbook.",
        "Marcus probably never met Epictetus. He had read his lectures, though, and quotes them in the Meditations. So the school’s best-known voices are a statesman, a former slave and an emperor. Stoics liked to point out that their philosophy worked equally well in any of those positions, since it located the good in the one thing nobody can take from you."
      ],
      [
        "What is up to us",
        "The Handbook of Epictetus begins with a division. Some things are up to us, and some are not. Up to us are our judgments, our intentions, our desires and aversions: in a word, whatever is our own doing. Not up to us are our bodies, our property, our reputations and our positions in society: everything that is not our own doing. The things up to us are by nature free. The rest are weak, dependent on others, and can be taken away.",
        {
          "k": "passage",
          "x": "Of things some are in our power, and others are not. In our power are opinion (ὑπόληψις), movement towards a thing (ὁρμή), desire, aversion (ἔκκλισις, turning from a thing); and in a word, whatever are our own acts: not in our power are the body, property, reputation, offices (magisterial power), and in a word, whatever are not our own acts. …",
          "cite": "Epictetus, Enchiridion 1, trans. George Long",
          "book": "course-schools",
          "sec": 5,
          "anchor": "Of things some are in our power, and others are not."
        },
        "Most unhappiness, Epictetus thinks, comes from confusing the two. If you set your heart on something outside your control, such as someone’s approval, you have handed your happiness to whoever controls it. If you set your heart only on acting well, nothing can prevent you.",
        "His most famous claim follows from this. What upsets people, he says, are their judgments about things. Epictetus points to Socrates, who met death calmly: what makes death terrible is the judgment that it is terrible. Apply this to an insult. When someone abuses you, Epictetus says in chapter 20 of the Handbook, remember that it is your own judgment that the abuse is an injury which has provoked you. The insult is a sound or a gesture. Whether it wounds you depends on what you make of it.",
        {
          "k": "passage",
          "x": "Men are disturbed not by the things which happen, but by the opinions about the things: for example, death is nothing terrible, for if it were, it would have seemed so to Socrates; for the opinion about death, that it is terrible, is the terrible thing. …",
          "cite": "Epictetus, Enchiridion 5, trans. George Long",
          "book": "course-schools",
          "sec": 5,
          "anchor": "Men are disturbed not by the things which happen"
        },
        {
          "k": "steps",
          "t": "Why an insult cannot harm you, on Epictetus’ view",
          "x": [
            "Only what is up to us can be good or bad for us.",
            "Another person’s words are not up to us.",
            "Our judgment about the words is up to us."
          ],
          "c": "What harms you is your own judgment that the words are an injury."
        }
      ],
      [
        "Emotions, nature and reason",
        "Behind this practical advice stands a full theory. The Stoics held that the universe is a single living whole, ordered by reason, which they also called god, nature or fate. Human beings share in that reason, and the good life is a life in agreement with nature: living as a rational part of a rational whole.",
        {
          "k": "passage",
          "x": "On which account Zeno was the first writer who, in his treatise on the Nature of Man, said that the chief good was confessedly to live according to nature; which is to live according to virtue, for nature leads us to this point. …",
          "cite": "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers VII, 87, trans. C. D. Yonge",
          "book": "course-schools",
          "sec": 2,
          "anchor": "On which account Zeno was the first writer who"
        },
        "From this follows the Stoics’ most demanding claim. Virtue is the only good and vice the only evil. Everything else, including health, wealth and even life itself, is indifferent: it makes no difference to whether you live well. Some indifferents are naturally preferred, like health, and it is sensible to choose them when you can. But a person who loses them loses nothing that matters to goodness.",
        "The Stoics also had a striking account of emotions. A violent emotion, such as fear, grief or rage, is a judgment: the mind’s assent to an impression that something terrible or wonderful is happening. Since these judgments rest on the mistake of treating indifferent things as good or evil, the wise person will be free of such emotions. Seneca allowed for an involuntary first jolt, a start of alarm or a flush of anger that comes before any judgment. The emotion proper begins only when the mind agrees that something bad has happened."
      ],
      [
        "Why a Stoic still owes others",
        "All this can sound cold. Epictetus tells his students that when they kiss their child, they should remind themselves that the child is mortal, so that its death will not overturn them. Many readers recoil. If everything outside our own choices is indifferent, why should a Stoic care about anyone?",
        {
          "k": "passage",
          "x": "… If you are kissing your child or wife, say that it is a human being whom you are kissing, for when the wife or child dies, you will not be disturbed.",
          "cite": "Epictetus, Enchiridion 3, trans. George Long",
          "book": "course-schools",
          "sec": 5,
          "anchor": "In everything which pleases the soul"
        },
        "The Stoics had an answer, and Marcus’s morning note shows it. Caring for others is itself part of acting well, which is up to us. Epictetus taught that each of us has roles, as a child, a parent, a citizen, a human being, and each role brings duties. The Stoics also held that every human being shares in reason, which makes all people kin and the whole world a single city. Marcus cannot be harmed by the busybody, and he still owes the busybody cooperation.",
        "Cicero, explaining Stoic ethics, used the image of an archer. The archer does everything in his power to hit the target, and that effort is his whole task; whether the arrow lands depends partly on things outside his control. A Stoic works as hard as anyone for good outcomes, and stakes his happiness only on the effort.",
        {
          "k": "passage",
          "x": "Seek not that the things which happen should happen as you wish; but wish the things which happen to be as they are, and you will have a tranquil flow of life.",
          "cite": "Epictetus, Enchiridion 8, trans. George Long",
          "book": "course-schools",
          "sec": 5,
          "anchor": "Seek not that the things which happen should happen as you wish"
        },
        "Epicureans and Stoics disagreed about almost everything except one thing: both claimed to know how the world is and how to live in it. The last module of the Ancient period meets the philosophers who doubted that anyone knows either, the Sceptics."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Marcus Aurelius",
          "https://plato.stanford.edu/entries/marcus-aurelius/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Stoicism",
          "https://plato.stanford.edu/entries/stoicism/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Stoicism",
          "https://plato.stanford.edu/entries/stoicism/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Epictetus",
          "https://plato.stanford.edu/entries/epictetus/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Seneca",
          "https://plato.stanford.edu/entries/seneca/"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Epictetus",
          "https://plato.stanford.edu/entries/epictetus/"
        ],
        [
          "Epictetus, The Enchiridion, trans. George Long (Standard Ebooks)",
          "https://standardebooks.org/ebooks/epictetus/short-works/george-long"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Stoicism",
          "https://plato.stanford.edu/entries/stoicism/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Seneca",
          "https://plato.stanford.edu/entries/seneca/"
        ],
        [
          "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers, trans. C. D. Yonge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/diogenes-laertius/the-lives-and-opinions-of-eminent-philosophers/c-d-yonge"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Epictetus",
          "https://plato.stanford.edu/entries/epictetus/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Marcus Aurelius",
          "https://plato.stanford.edu/entries/marcus-aurelius/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Stoicism",
          "https://plato.stanford.edu/entries/stoicism/"
        ],
        [
          "Epictetus, The Enchiridion, trans. George Long (Standard Ebooks)",
          "https://standardebooks.org/ebooks/epictetus/short-works/george-long"
        ]
      ]
    ],
    "unit": "hellenistic",
    "era": "c. 300 BCE – 180 CE",
    "year": -300,
    "region": "Rome",
    "place": "Athens, then Rome",
    "short": "The Stoics",
    "people": [
      [
        "Zeno of Citium",
        "c. 334–262 BCE"
      ],
      [
        "Epictetus",
        "c. 50–135 CE"
      ],
      [
        "Marcus Aurelius",
        "121–180 CE"
      ]
    ]
  },
  {
    "id": "skeptics",
    "title": "Pyrrho and Sextus: suspending judgment",
    "tags": [
      "Greek",
      "Epistemology",
      "Ethics"
    ],
    "period": "Ancient",
    "book": "course-schools",
    "sec": 6,
    "anchor": "For that which is related of Apelles the painter",
    "citation": "Sextus Empiricus, Outlines of Pyrrhonism I · Mary Mills Patrick’s translation",
    "read": "Read chapters I, IV, XI, XII and XIII of Sextus’ Outlines of Pyrrhonism I in Patrick’s translation. Then take one belief you hold firmly and build the strongest argument you can against it, the way Sextus does. Did the two arguments come out equal?",
    "terms": [],
    "sources": [
      [
        "Stanford Encyclopedia of Philosophy · Pyrrho (Richard Bett)",
        "https://plato.stanford.edu/entries/pyrrho/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Ancient Skepticism (Katja Vogt)",
        "https://plato.stanford.edu/entries/skepticism-ancient/"
      ],
      [
        "Internet Encyclopedia of Philosophy · Renaissance Skepticism",
        "https://iep.utm.edu/renaissance-skepticism/"
      ],
      [
        "Stanford Encyclopedia of Philosophy · Montaigne",
        "https://plato.stanford.edu/entries/montaigne/"
      ],
      [
        "Sextus Empiricus, Outlines of Pyrrhonism I, trans. Mary Mills Patrick (Project Gutenberg)",
        "https://www.gutenberg.org/ebooks/17556"
      ],
      [
        "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers, trans. C. D. Yonge (Standard Ebooks)",
        "https://standardebooks.org/ebooks/diogenes-laertius/the-lives-and-opinions-of-eminent-philosophers/c-d-yonge"
      ]
    ],
    "sections": [
      [
        "A painter who went to India",
        "Pyrrho came from Elis, in the western Peloponnese, and lived from about 360 to about 270 BCE. He started out as a painter. He then joined Alexander’s expedition to the east with the philosopher Anaxarchus, and in India the two are said to have met the naked wise men whom the Greeks called gymnosophists.",
        {
          "k": "passage",
          "x": "And he was a pupil of Bryson, the son of Stilpon, as we are told by Alexander in his Chronicles. After that he attached himself to Anaxarchus, and attended him everywhere; so that he even went as far as the Gymnosophists, in India, and the Magi.\n\nOwing to which circumstance, he seems to have taken a noble line in philosophy, introducing the doctrine of incomprehensibility, and of the necessity of suspending one’s judgment, as we learn from Ascanius of Abdera. For he used to say that nothing was honorable, or disgraceful, or just, or unjust. And on the same principle he asserted that there was no such thing as downright truth; but that men did everything in consequence of custom and law. For that nothing was any more this than that. …",
          "cite": "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers IX, 61, trans. C. D. Yonge",
          "book": "course-schools",
          "sec": 3,
          "anchor": "And he was a pupil of Bryson"
        },
        "Diogenes Laertius, citing one Ascanius of Abdera, says the journey shaped Pyrrho’s philosophy. Richard Bett, whose account this module follows, notes that it is not clear what basis, if any, that claim has. You met the Buddha’s teaching earlier in the course. Christopher Beckwith has argued that Pyrrho took his ideas from early Buddhism. The surviving evidence is thin, and the question remains open.",
        "Pyrrho wrote nothing that survives. Most of what we know comes through his devoted follower Timon of Phlius, a poet, and through later writers who summarised what Timon said. Pyrrho lived to nearly ninety, and his calm was famous."
      ],
      [
        "Nothing more this than that",
        "The most important report of Pyrrho’s thought is a summary of Timon’s account by Aristocles, a Peripatetic philosopher, which survives because a later Christian writer, Eusebius, copied it out. According to it, things are adiaphora, indifferent or undifferentiated; astathmēta, unstable or unmeasurable; and anepikrita, undecidable. So our perceptions and opinions are neither true nor false, and we should hold no opinions about how things are. A person who takes this attitude reaches first aphasia, saying nothing definite, and then ataraxia, freedom from disturbance.",
        {
          "k": "steps",
          "t": "Pyrrho’s road to calm, on the manuscript text",
          "x": [
            "Things are indifferent, unstable and undecidable.",
            "So our perceptions and opinions are neither true nor false.",
            "So we should hold no opinions about how things are."
          ],
          "c": "So we reach first aphasia and then ataraxia, freedom from disturbance."
        },
        "Scholars read the report in two ways. On the metaphysical reading, Pyrrho claimed that things themselves are indeterminate: there is no fixed fact about what they are. On the epistemological reading, he claimed only that we cannot find out what they are. Part of the dispute turns on one small word in the manuscripts: a change some scholars propose reverses the direction of the inference, and there is no agreement on it. Bett keeps the manuscript text and defends the metaphysical reading. On it, Pyrrho reached his calm through a firm conclusion about the nature of things, which makes him a very different figure from the later sceptics who took his name.",
        "Diogenes Laertius sets two pictures of Pyrrho side by side.",
        {
          "k": "passage",
          "x": "… And his life corresponded to his principles; for he never shunned anything, and never guarded against anything; encountering everything, even wagons for instance, and precipices, and dogs, and everything of that sort; committing nothing whatever to his senses. So that he used to be saved, as Antigonus the Carystian tells us, by his friends who accompanied him. And Aenesidemus says that he studied philosophy on the principle of suspending his judgment on all points, without however, on any occasion acting in an imprudent manner, or doing anything without due consideration. And he lived to nearly ninety years of age.\n\n… And once, when Anaxarchus had fallen into a pond, he passed by without assisting him; and when someone blamed him for this, Anaxarchus himself praised his indifference and absence of all emotion.",
          "cite": "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers IX, 62–63, trans. C. D. Yonge",
          "book": "course-schools",
          "sec": 3,
          "anchor": "Owing to which circumstance"
        },
        "In the first picture, from the biographer Antigonus of Carystus, Pyrrho walks toward carts and cliffs and his friends pull him back. Bett suggests these stories turned a hostile criticism into anecdote, and should not be read as biography. In the second, from Aenesidemus, he suspends judgment and still acts with care. The pond story shows what Pyrrho’s admirers prized: an evenness of mind that nothing could shake.",
        {
          "k": "think",
          "q": "If Pyrrho held no opinions about carts, how could he get out of the way of one?",
          "a": "This is the oldest objection to scepticism, and this module comes back to it in the section Living without beliefs. Aenesidemus’ answer, in the passage, is that Pyrrho acted with care all the same. Sextus later explains how: the sceptic acts on how things appear, without claiming to know how they are."
        }
      ],
      [
        "Sextus and the sceptical method",
        "About two centuries after Pyrrho, in the first century BCE, Aenesidemus left Plato’s Academy, which had itself turned sceptical, and revived a more radical scepticism under Pyrrho’s name. Our fullest account of this Pyrrhonism comes from Sextus Empiricus, a doctor who lived around 160 to 210 CE. His surname marks him as a member of the Empiricist school of medicine, which based treatment on observed experience, though he says himself that scepticism is closer to the rival Methodist school.",
        "Sextus opens his Outlines of Pyrrhonism by sorting philosophers into three kinds.",
        {
          "k": "passage",
          "x": "… Some have said, accordingly, in regard to the things sought in philosophy, that they have found the truth, while others have declared it impossible to find, and still others continue to seek it. Those who think that they have found it are those who are especially called Dogmatics, as for example, the Schools of Aristotle and Epicurus, the Stoics and some others. Those who have declared it impossible to find are Clitomachus, Carneades, with their respective followers, and other Academicians. Those who still seek it are the Sceptics. …",
          "cite": "Sextus Empiricus, Outlines of Pyrrhonism I.2–3, trans. Mary Mills Patrick",
          "book": "course-schools",
          "sec": 6,
          "anchor": "It is probable that those who seek after anything whatever"
        },
        "Aristotle, Epicurus and the Stoics, whom you have met in this course, all count as dogmatists: they claim to have found the truth. The Academics claim that it cannot be found, and Sextus counts that as a dogma too. The sceptic keeps looking, which is what the Greek skeptikos, inquirer, means. Then Sextus defines his method.",
        {
          "k": "passage",
          "x": "The dynamis of the Sceptical School is to place the phenomenal in opposition to the intellectual \"in any way whatever,\" and thus through the equilibrium of the reasons and things (isostheneia ton logon) opposed to each other, to reach, first the state of suspension of judgment, epoche and afterwards that of imperturbability, ataraxia. …\n\n… By equilibrium, we mean equality in regard to trustworthiness and untrustworthiness, so that of the reasons that are placed in opposition to each other, one should not excel another in trustworthiness. Epoche is a holding back of the opinion, in consequence of which we neither deny nor affirm anything. Ataraxia is repose and tranquillity of soul. …",
          "cite": "Sextus Empiricus, Outlines of Pyrrhonism I.8, 10, trans. Mary Mills Patrick",
          "book": "course-schools",
          "sec": 6,
          "anchor": "The dynamis of the Sceptical School"
        },
        "Three Greek words carry the method. Isostheneia is equal strength: for every argument, the sceptic finds an opposing argument of the same weight. Epochē is suspension of judgment: since neither side wins, the sceptic neither affirms nor denies. Ataraxia is freedom from disturbance, the calm that follows.",
        "Patrick keeps the Greek word dynamis and glosses it as the force of the system. By the phenomenal Sextus means what appears to the senses, and by the intellectual, what is reached by thought."
      ],
      [
        "The tower and the sponge",
        "Suspension comes from setting one appearance or argument against another. Sextus gives three examples.",
        {
          "k": "passage",
          "x": "Since we have said that ataraxia follows the suspension of judgment in regard to everything, it behooves us to explain how the suspension of judgment takes place. Speaking in general it takes place through placing things in opposition to each other. We either place phenomena in opposition to phenomena, or the intellectual in opposition to the intellectual, or reciprocally. For example, we place phenomena in opposition to phenomena when we say that this tower appears round from a distance but square near by; the intellectual in opposition to the intellectual, when to the one who from the order of the heavens builds a tower of reasoning to prove that a providence exists, we oppose the fact that adversity often falls to the good and prosperity to the evil, and that therefore we draw the conclusion that there is no providence. The intellectual is placed in opposition to phenomena, as when Anaxagoras opposed the fact that snow is white, by saying that snow is frozen water, and, as water is black, snow must also be black. …",
          "cite": "Sextus Empiricus, Outlines of Pyrrhonism I.31–33, trans. Mary Mills Patrick",
          "book": "course-schools",
          "sec": 6,
          "anchor": "Since we have said that ataraxia"
        },
        "Each example shows one kind of opposition. Two appearances clash: the tower looks round from far off and square up close. Two arguments clash: the order of the heavens suggests a providence, and the suffering of good people suggests there is none. An argument clashes with an appearance: Anaxagoras reasoned that snow, being frozen water, must be black, though it looks white.",
        {
          "k": "steps",
          "t": "How suspension happens",
          "x": [
            "The sceptic asks whether the tower is round or square.",
            "From far off it looks round; up close it looks square.",
            "Neither view has a better claim to show the tower as it really is."
          ],
          "c": "So the sceptic suspends judgment about its shape, and reports only how it appears from each place."
        },
        "Then comes the surprise in Sextus’ story. The sceptic started inquiring in order to find the truth and so be at peace. The peace arrived when he stopped trying to decide.",
        {
          "k": "passage",
          "x": "… For he who is of the opinion that anything is either good or bad by nature is always troubled, and when he does not possess those things that seem to him good he thinks that he is tortured by the things which are by nature bad, and pursues those that he thinks to be good. Having acquired them, however, he falls into greater perturbation, because he is excited beyond reason and without measure from fear of a change, and he does everything in his power to retain the things that seem to him good. But he who is undecided, on the contrary, regarding things that are good and bad by nature, neither seeks nor avoids anything eagerly, and is therefore in a state of ataraxia. For that which is related of Apelles the painter happened to the Sceptic. It is said that as he was once painting a horse he wished to represent the foam of his mouth in the picture, but he could not succeed in doing so, and he gave it up and threw the sponge at the picture with which he had wiped the colors from the painting. As soon, however, as it touched the picture it produced a good copy of the foam. The Sceptics likewise hoped to gain ataraxia by forming judgments in regard to the anomaly between phenomena and the things of thought, but they were unable to do this, and so they suspended their judgment; and while their judgment was in suspension ataraxia followed, as if by chance, as the shadow follows a body. …",
          "cite": "Sextus Empiricus, Outlines of Pyrrhonism I.27–29, trans. Mary Mills Patrick",
          "book": "course-schools",
          "sec": 6,
          "anchor": "It follows naturally in order"
        },
        "Sextus adds at once that the sceptic is still troubled by cold, thirst and the like. His aim is calm in matters of opinion, and moderate feeling in what cannot be avoided.",
        {
          "k": "think",
          "q": "Sextus says the person who thinks things are good or bad by nature is always troubled. Is he right?",
          "a": "His argument: if you believe wealth is good by nature, you suffer without it and fear losing it once you have it. Suspend that belief and both troubles shrink. The Stoics in the previous module reached a similar calm with a different tool: they judged wealth indifferent, while Sextus declines to judge. Epicurus would say the trouble comes from empty desires."
        }
      ],
      [
        "Living without beliefs",
        "The objection is as old as the stories about carts. If the sceptic believes nothing, how can he act? Critics called this the charge of inaction, apraxia. Sextus answers it in his chapter on the criterion, the standard by which we choose what to do.",
        {
          "k": "passage",
          "x": "It is evident that we pay careful attention to phenomena from what we say about the criterion of the Sceptical School. The word criterion is used in two ways. First, it is understood as a proof of existence or non-existence, in regard to which we shall speak in the opposing argument. Secondly, when it refers to action, meaning the criterion to which we give heed in life, in doing some things and refraining from doing others, and it is about this that we shall now speak. We say, consequently, that the criterion of the Sceptical School is the phenomenon, and in calling it so, we mean the idea of it. It cannot be doubted, as it is based upon susceptibility and involuntary feeling. Hence no one doubts, perhaps, that an object appears so and so, but one questions if it is as it appears. Therefore, as we cannot be entirely inactive as regards the observances of daily life, we live by giving heed to phenomena, and in an unprejudiced way. But this observance of what pertains to the daily life, appears to be of four different kinds. Sometimes it is directed by the guidance of nature, sometimes by the necessity of the feelings, sometimes by the tradition of laws and of customs, and sometimes by the teaching of the arts. It is directed by the guidance of nature, for by nature we are capable of sensation and thought; by the necessity of the feelings, for hunger leads us to food, and thirst to drink; by the traditions of laws and customs, for according to them we consider piety a good in daily life, and impiety an evil; by the teaching of the arts, for we are not inactive in the arts we undertake. We say all these things, however, without expressing a decided opinion.",
          "cite": "Sextus Empiricus, Outlines of Pyrrhonism I.21–24, trans. Mary Mills Patrick",
          "book": "course-schools",
          "sec": 6,
          "anchor": "It is evident that we pay careful attention to phenomena"
        },
        "The sceptic acts on appearances. Hungry, he eats. At the temple, he follows the custom of his city. As a doctor, he practises his craft. What he holds back is a further claim: that food is good by nature, that piety is good in itself, that his medicine works for the reasons the theorists give. He lives as other people live, without their theories.",
        "Whether this is coherent is the most argued question about ancient scepticism of the past forty years. Michael Frede argued that a life guided by appearances could look quite ordinary. Myles Burnyeat and Jonathan Barnes pressed the question of whether anyone can live without beliefs at all.",
        {
          "k": "think",
          "q": "Try a small case. You reach for a glass of water. What, exactly, do you need to believe?",
          "a": "You need the glass to look like water, and you need to be thirsty. Sextus says that is enough. A critic will reply that reaching for it shows you believe it is water. The debate turns on whether going along with an appearance already counts as a belief."
        }
      ],
      [
        "Ten modes, five modes and a long afterlife",
        "Sextus collects the standard arguments for suspension, which he calls modes or tropes. The ten older modes are usually credited to Aenesidemus. They show how appearances vary.",
        {
          "k": "passage",
          "x": "Certain Tropes were commonly handed down by the older Sceptics, by means of which epoche seems to take place. They are ten in number, and are called synonymously logoi and tropoi. They are these: The first is based upon the differences in animals; the second upon the differences in men; the third upon the difference in the constitution of the organs of sense; the fourth upon circumstances; the fifth upon position, distance, and place; the sixth upon mixtures; the seventh upon the quantity and constitution of objects; the eighth upon relation; the ninth upon frequency or rarity of occurences; the tenth upon systems, customs, laws, mythical beliefs, and dogmatic opinions. We make this order ourselves. …",
          "cite": "Sextus Empiricus, Outlines of Pyrrhonism I.36–38, trans. Mary Mills Patrick",
          "book": "course-schools",
          "sec": 6,
          "anchor": "Certain Tropes were commonly handed down"
        },
        "The tenth mode reaches back to the Sophists and to Diogenes: customs and laws differ from people to people, so custom cannot tell us what is right by nature. The sceptic draws a different lesson from the Cynic. Diogenes rejected custom. The sceptic follows it, as the chapter on the criterion says, and suspends judgment about whether it is right by nature.",
        "Five later modes, which Diogenes Laertius credits to Agrippa, are sharper. Any claim meets disagreement. To settle the disagreement you need a proof. That proof needs its own proof, and so on forever; or you stop at an assumption nobody has proved; or the proof circles back to what it was meant to prove.",
        {
          "k": "passage",
          "x": "The later Sceptics, however, teach the following five Tropes of epoche: first, the one based upon contradiction; second, the regressus in infinitum; third, relation; fourth, the hypothetical; fifth, the circulus in probando. The one based upon contradiction is the one from which we find, that in reference to the thing put before us for investigation, a position has been developed which is impossible to be judged, either practically, or theoretically, and therefore, as we are not able to either accept or reject anything, we end in suspending the judgment. The one based upon the regressus in infinitum is that in which we say that the proof brought forward for the thing set before us calls for another proof, and that one another, and so on to infinity, so that, not having anything from which to begin the reasoning, the suspension of judgment follows. The one based upon relation, as we have said before, is that one in which the object appears of this kind or that kind, as related to the judge and to the things regarded together with it, but we suspend our judgment as to what it is in reality. The one based upon hypothesis is illustrated by the Dogmatics, when in the regressus in infinitum they begin from something that they do not found on reason, but which they simply take for granted without proof. The Trope, circulus in probando, arises when the thing which ought to prove the thing sought for, needs to be sustained by the thing sought for, and as we are unable to take the one for the proof of the other, we suspend our judgment in regard to both. …",
          "cite": "Sextus Empiricus, Outlines of Pyrrhonism I.164–169, trans. Mary Mills Patrick",
          "book": "course-schools",
          "sec": 6,
          "anchor": "The later Sceptics, however, teach the following five Tropes"
        },
        {
          "k": "aside",
          "t": "Agrippa’s trilemma",
          "x": "Modern philosophers call three of these modes, the regress, the hypothesis and the circle, Agrippa’s trilemma: a chain of reasons runs on forever, stops at an assumption, or goes in a circle. How a chain of reasons can properly end is still argued over in the theory of knowledge."
        },
        "Sextus’ works were hard to find in western Europe until 1562, when the printer and scholar Henri Estienne published a Latin translation of the Outlines. The arguments then spread quickly. Montaigne read it, had sayings from Sextus carved on the beams of his library, and drew on it for his longest essay, the Apology for Raymond Sebond. Descartes, in the next century, began his Meditations by calling all his beliefs into question.",
        "This is the last module of the Ancient period. You have now met the questions that the rest of philosophy keeps returning to: what lies beneath everything, how anything can change and stay the same, what a self is, what a definition is, why be just, what knowledge is, what explains a thing, how to live well, how to face death, how to rule, and whether we can know any of it. Pass this test and the Ancient assignment will open, your chance to put one of these arguments into your own words."
      ]
    ],
    "refs": [
      [
        [
          "Stanford Encyclopedia of Philosophy · Pyrrho (Richard Bett)",
          "https://plato.stanford.edu/entries/pyrrho/"
        ],
        [
          "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers, trans. C. D. Yonge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/diogenes-laertius/the-lives-and-opinions-of-eminent-philosophers/c-d-yonge"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Pyrrho (Richard Bett)",
          "https://plato.stanford.edu/entries/pyrrho/"
        ],
        [
          "Diogenes Laertius, The Lives and Opinions of Eminent Philosophers, trans. C. D. Yonge (Standard Ebooks)",
          "https://standardebooks.org/ebooks/diogenes-laertius/the-lives-and-opinions-of-eminent-philosophers/c-d-yonge"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Ancient Skepticism (Katja Vogt)",
          "https://plato.stanford.edu/entries/skepticism-ancient/"
        ],
        [
          "Sextus Empiricus, Outlines of Pyrrhonism I, trans. Mary Mills Patrick (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/17556"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Ancient Skepticism (Katja Vogt)",
          "https://plato.stanford.edu/entries/skepticism-ancient/"
        ],
        [
          "Sextus Empiricus, Outlines of Pyrrhonism I, trans. Mary Mills Patrick (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/17556"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Ancient Skepticism (Katja Vogt)",
          "https://plato.stanford.edu/entries/skepticism-ancient/"
        ],
        [
          "Sextus Empiricus, Outlines of Pyrrhonism I, trans. Mary Mills Patrick (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/17556"
        ]
      ],
      [
        [
          "Stanford Encyclopedia of Philosophy · Ancient Skepticism (Katja Vogt)",
          "https://plato.stanford.edu/entries/skepticism-ancient/"
        ],
        [
          "Sextus Empiricus, Outlines of Pyrrhonism I, trans. Mary Mills Patrick (Project Gutenberg)",
          "https://www.gutenberg.org/ebooks/17556"
        ],
        [
          "Internet Encyclopedia of Philosophy · Renaissance Skepticism",
          "https://iep.utm.edu/renaissance-skepticism/"
        ],
        [
          "Stanford Encyclopedia of Philosophy · Montaigne",
          "https://plato.stanford.edu/entries/montaigne/"
        ]
      ]
    ],
    "unit": "hellenistic",
    "short": "The Sceptics",
    "era": "c. 360 BCE – 210 CE",
    "year": -320,
    "region": "Greece",
    "place": "Elis, and the Roman Empire",
    "people": [
      [
        "Pyrrho of Elis",
        "c. 360–270 BCE"
      ],
      [
        "Aenesidemus",
        "1st century BCE"
      ],
      [
        "Sextus Empiricus",
        "c. 160–210 CE"
      ]
    ]
  }
];
const COURSE_BANK = {
  "foundations": [
    {
      "s": 0,
      "q": "Two groups agree on exactly who asked first for the room. What is left for them to argue about?",
      "options": [
        "Which principle should decide who gets it",
        "Whose account of the booking dates is more accurate",
        "What the booking records say about the order of requests",
        "Which group’s request reached the centre first"
      ],
      "e": "The facts are settled. The open question is which fact should count, and that needs a principle and reasons for it.",
      "target": "What answers it, if anything does, is a principle"
    },
    {
      "s": 0,
      "q": "Which question is most likely to survive after every fact is known?",
      "options": [
        "Is it fair to favour whoever asked first?",
        "Which group sent its request to the centre first?",
        "How many rooms are free at the centre on Saturday?",
        "Could the orchestra practise anywhere else this month?"
      ],
      "e": "Questions about timing and availability are settled by looking. Whether a rule is fair is still open after the looking is done.",
      "target": "A philosophical question is one that survives after all the looking is done."
    },
    {
      "s": 1,
      "q": "Every plank of Theseus’ ship has been replaced. Which branch asks whether it is still the same ship?",
      "options": [
        "Metaphysics",
        "Epistemology",
        "Aesthetics",
        "Logic"
      ],
      "e": "Asking what makes a thing the same thing over time is a question about identity, which belongs to metaphysics.",
      "target": "That is a metaphysical question, about identity."
    },
    {
      "s": 1,
      "q": "Why would a complete repair log leave the ship puzzle unresolved?",
      "options": [
        "The log records what happened; the puzzle asks what that history amounts to.",
        "No log could record every plank, so some of the ship’s history would always be missing.",
        "Only an expert shipwright could read the log, and none is available.",
        "A log is only testimony, so it can never give anyone knowledge of the past."
      ],
      "e": "Even a perfect record of every replaced plank leaves open whether the result counts as the same ship.",
      "target": "the log tells you what happened and the question is what that history amounts to"
    },
    {
      "s": 1,
      "q": "You ask how anyone knows this is the ship Theseus actually sailed. What kind of question is that?",
      "options": [
        "Epistemological",
        "Metaphysical",
        "Political",
        "Logical"
      ],
      "e": "You are asking what entitles anyone to believe the claim, which is the business of epistemology.",
      "target": "You are asking what entitles you to believe a claim."
    },
    {
      "s": 2,
      "q": "You promised to help a friend move, and a neighbour needs a lift to hospital. What does ethics ask about this?",
      "options": [
        "Which claim on you is stronger, and why",
        "What most people in your position would actually do",
        "Which choice the law requires of you in this situation",
        "Which choice would leave you feeling better about yourself afterwards"
      ],
      "e": "Ethics asks what you ought to do and what makes one obligation outweigh another. A survey of behaviour leaves that open.",
      "target": "Ethics studies questions like that: what makes a promise binding, whether urgent need outranks a commitment, and why."
    },
    {
      "s": 2,
      "q": "A majority always outvotes the same minority. Which question belongs to political philosophy?",
      "options": [
        "Does the vote still give the rules authority over that minority?",
        "How many people voted, and how often has the minority lost?",
        "Which voting method counts the votes most quickly and cheaply?",
        "Why do members of the minority tend to vote the way they do?"
      ],
      "e": "Political philosophy asks what gives rules and rulers legitimate authority.",
      "target": "does the vote still give the rules authority over that minority?"
    },
    {
      "s": 2,
      "q": "Why can the Republic be a book about the good life and about the ideal city at once?",
      "options": [
        "A principle about treating people can become a principle for designing institutions.",
        "Plato wrote it as a handbook for the working politicians of Athens.",
        "Plato wanted readers to treat ethics and politics as one subject with no difference between them.",
        "It is two shorter books, one on each subject, that later editors joined together."
      ],
      "e": "Ethics and politics meet wherever a view about how to treat people shapes how a society should be arranged.",
      "target": "Ethics and politics meet whenever a principle about how to treat people becomes a principle for designing institutions."
    },
    {
      "s": 3,
      "q": "Two listeners disagree about a slow performance. What shows they are doing aesthetics?",
      "options": [
        "They point to features of the music as reasons.",
        "They each say how much they enjoyed it.",
        "They agree to settle it by asking the rest of the audience.",
        "They clap at different moments during the performance."
      ],
      "e": "Pointing to a held note or a late entry gives the other person something to check, which makes the judgment answerable to reasons.",
      "target": "Each can point to things in the music, a held note or a late entry, and ask the other to listen again."
    },
    {
      "s": 3,
      "q": "“Everyone applauded, so the performance was excellent.” What does this argument need?",
      "options": [
        "A reason to think popularity tracks artistic merit",
        "An exact count of how many people in the hall clapped",
        "A recording showing that the applause really happened",
        "Evidence that the audience applauded for a long time"
      ],
      "e": "Applause shows popularity. A further premise is needed to get from popularity to merit.",
      "target": "it would take a further argument to show that popularity tracks artistic merit"
    },
    {
      "s": 3,
      "q": "A complete map of your brain while you taste coffee raises which question in philosophy of mind?",
      "options": [
        "Would the map tell anyone what the coffee tastes like to you?",
        "Which parts of your brain are active while you taste coffee?",
        "How should the coffee be brewed to taste its best?",
        "Could anyone actually make so complete a map of a living brain?"
      ],
      "e": "The question is whether a physical description captures what an experience is like for the person having it.",
      "target": "Would that map tell her what the coffee tastes like to you?"
    },
    {
      "s": 3,
      "q": "Why is a judge’s “I sentence you to five years” called a speech act?",
      "options": [
        "Saying it changes the person’s legal situation.",
        "It is spoken aloud in a public courtroom.",
        "It reports a decision the judge reached earlier in private.",
        "It expresses how the judge feels about the crime."
      ],
      "e": "In the right setting, the words themselves do the deed: they impose the sentence.",
      "target": "she changes someone’s legal situation by speaking"
    },
    {
      "s": 4,
      "q": "Why, on Russell’s account, can no single colour simply be called the table’s real colour?",
      "options": [
        "Its colour changes with where you stand, and no viewpoint has the better claim.",
        "Colour words are too vague to apply to something as ordinary as a table.",
        "The table keeps changing colour as it ages, so any colour you name is soon out of date.",
        "Only a scientist measuring the light could say what the colour is."
      ],
      "e": "Each observer sees a different distribution of colour, and nothing makes one position the privileged one.",
      "target": "no position has a better claim than the others"
    },
    {
      "s": 4,
      "q": "Which sentence reports an appearance, in Russell’s sense?",
      "options": [
        "From my chair, the left edge looks almost white.",
        "The table is brown, whoever looks at it.",
        "The table goes on existing when nobody sees it.",
        "The table is made of wood that has been varnished."
      ],
      "e": "A report of appearance says how something looks from a particular point of view.",
      "target": "Some report how the table looks from somewhere."
    },
    {
      "s": 0,
      "q": "Russell asks whether any knowledge is so certain that no reasonable person could doubt it. Why is “I know my own name” a weak reply?",
      "options": [
        "Russell asks what makes such knowledge certain.",
        "Russell counts only scientific knowledge as knowledge.",
        "Knowing a name is too trivial to count as knowledge.",
        "Names can change, so such knowledge never lasts."
      ],
      "e": "Russell grants that we rely on such knowledge. His question is what makes it certain, and his book shows how hard that is to answer.",
      "target": "showing how hard it is to say what makes any of that certain"
    },
    {
      "s": 0,
      "q": "What does philosophy do with things we rely on every day, such as knowledge and fairness?",
      "options": [
        "It asks what they are and what entitles us to them.",
        "It measures how often people rely on them.",
        "It replaces them with stricter scientific versions.",
        "It ranks them by how popular they are."
      ],
      "e": "Philosophy takes what we rely on and asks what it is and what entitles us to it. Counting and ranking are jobs for other inquiries.",
      "target": "asks what they are and what entitles us to them"
    },
    {
      "s": 3,
      "q": "What can make the same sentence a promise, a warning or a joke?",
      "options": [
        "Who says it, and where",
        "The grammar of the sentence itself",
        "Whether the words in it are true",
        "The dictionary meanings of its words"
      ],
      "e": "The lesson says the difference depends on who says the sentence and where; working out what fixes it is a problem in philosophy of language.",
      "target": "depending on who says it and where"
    },
    {
      "s": 3,
      "q": "Which question belongs to philosophy of language?",
      "options": [
        "What fixes whether a sentence is a promise, a warning or a joke?",
        "Which modern languages are descended from the ancient Greek of Plato?",
        "How many words does a child know at the age of five?",
        "Which areas of the brain are active during speech?"
      ],
      "e": "Philosophy of language asks how words mean and what we do with them. The others are questions for linguistics, psychology and neuroscience.",
      "target": "working out what fixes the difference is a philosophical problem in its own right"
    },
    {
      "s": 4,
      "q": "Reading Russell, what do you need to move from “the table looks brown from here” to “the table is brown”?",
      "options": [
        "A further reason linking how things look to how they are",
        "A second observer, standing elsewhere, who agrees that it looks brown",
        "A better view, with the lights turned up",
        "Nothing more, since looking brown is being brown"
      ],
      "e": "A report of how the table looks, from any position or from many, stays a report of appearance. Getting to reality needs an extra reason; that gap is Russell’s problem.",
      "target": "Notice what extra reason you would need to move from the first kind to the second"
    },
    {
      "s": 4,
      "q": "Which sentence makes a claim about reality, in Russell’s sense?",
      "options": [
        "The table is smooth, whoever touches it.",
        "From the doorway, the table looks dark brown.",
        "To my fingers just now, the table feels cool.",
        "In this light, the edge looks almost white to me."
      ],
      "e": "Russell separates how things seem from a point of view from what they are, whoever is looking. Only “The table is smooth, whoever touches it” claims what the table is like for anyone.",
      "target": "Others claim what the table is like, whoever is looking"
    }
  ],
  "arguments": [
    {
      "s": 0,
      "q": "“The orchestra should get the room, since it has nowhere else to practise.” What is the conclusion?",
      "options": [
        "The orchestra should get the room.",
        "The orchestra has nowhere else to practise.",
        "A group with nowhere else to go deserves priority.",
        "Other groups would also like to use the room."
      ],
      "e": "The conclusion is what the argument asks you to accept; “since” introduces the reason offered for it.",
      "target": "The conclusion is that the orchestra should get the room."
    },
    {
      "s": 0,
      "q": "Which unstated premise links the orchestra’s situation to the conclusion?",
      "options": [
        "Other things equal, a group with no alternative deserves priority.",
        "The orchestra has nowhere else to practise.",
        "Rooms should go to whichever group has the most members.",
        "The orchestra practises every week and needs a regular room."
      ],
      "e": "Without some such principle, lacking a room is just a fact; the premise turns it into a reason for priority.",
      "target": "when other things are equal, a group with no alternative deserves priority"
    },
    {
      "s": 0,
      "q": "You add a premise the author never wrote. What should your reconstruction do with it?",
      "options": [
        "Mark it as your own addition.",
        "Put it in quotation marks as the author’s words.",
        "Leave it out, since the author never wrote it.",
        "Present it as the author’s, since the argument needs it."
      ],
      "e": "Marking supplied premises keeps you from putting words in the author’s mouth while still making the argument complete.",
      "target": "mark any premise you supplied yourself, so you never put words in an author’s mouth"
    },
    {
      "s": 1,
      "q": "The lamp turns out to be steel. What has gone wrong with the argument that it is wooden?",
      "options": [
        "It is valid, but a premise is false, so it is unsound.",
        "It is invalid, because its conclusion turned out false.",
        "It is sound, but its conclusion happens to be false.",
        "It is neither valid nor sound, because a premise is false."
      ],
      "e": "The reasoning is fine: if the premises were true, the conclusion would be. The first premise is false.",
      "target": "The argument is still valid; it is unsound, because the first premise is false."
    },
    {
      "s": 1,
      "q": "What shows that an argument is invalid?",
      "options": [
        "One possible situation with true premises and a false conclusion",
        "One premise that turns out to be false in the actual world",
        "A conclusion that most people would find surprising or hard to accept",
        "A conclusion that turns out to be false"
      ],
      "e": "Invalidity means the premises could all be true while the conclusion is false; a single such case proves it.",
      "target": "To show that an argument is invalid, describe one possible situation in which the premises are true and the conclusion is false."
    },
    {
      "s": 1,
      "q": "“Every moving performance gets applause; this one got applause; so it was moving.” Which case exposes the flaw?",
      "options": [
        "A dull performance applauded out of politeness",
        "A moving performance that the audience applauded",
        "A moving performance that nobody came to see",
        "A dull performance that nobody applauded at all"
      ],
      "e": "A dull but applauded performance makes both premises true and the conclusion false.",
      "target": "an audience can applaud a dull performance out of politeness"
    },
    {
      "s": 2,
      "q": "“If it rained, the street is wet. The street is dry. So it did not rain.” Which form is this?",
      "options": [
        "Modus tollens, a valid form",
        "Modus ponens, a valid form",
        "Affirming the consequent, an invalid form",
        "Denying the antecedent, an invalid form"
      ],
      "e": "The second premise denies the consequent (the street is not wet), and the conclusion denies the antecedent. That is modus tollens, which is valid.",
      "target": "A second valid pattern, modus tollens, runs the other way"
    },
    {
      "s": 2,
      "q": "“If she is in Paris, she is in France. She is in France. So she is in Paris.” What is wrong with it?",
      "options": [
        "It affirms the consequent: she could be in Lyon.",
        "Nothing: it has the valid form modus ponens.",
        "Its first premise is false, so it is unsound.",
        "It denies the antecedent, so its conclusion is false."
      ],
      "e": "Being in France fits many cities besides Paris, so the premises can be true while the conclusion is false. That is the gap affirming the consequent leaves open.",
      "target": "Affirming the consequent runs: if P then Q; Q; so P."
    },
    {
      "s": 2,
      "q": "What makes a formal fallacy formal?",
      "options": [
        "The mistake shows in its shape, whatever it is about.",
        "It breaks the rules of formal academic writing.",
        "Its premises are false, whatever the argument is about.",
        "Its conclusion is false, whatever the argument is about."
      ],
      "e": "A formal fallacy can be seen from the form alone, before you know anything about the subject. Its premises and conclusion may happen to be true.",
      "target": "mistakes you can see from the form alone"
    },
    {
      "s": 2,
      "q": "An argument has the broken shape of affirming the consequent. What is the quickest way to show its flaw?",
      "options": [
        "Imagine another way the second claim could have come true.",
        "Check whether the conclusion is actually true.",
        "Show that the first premise is false.",
        "Rewrite it as modus ponens and then test the new version again."
      ],
      "e": "A counterexample needs true premises and a false conclusion. Another route to the second claim, such as politeness producing applause, supplies one.",
      "target": "imagining another way the second claim could have come true"
    },
    {
      "s": 3,
      "q": "“Every swan Europeans had seen was white, so all swans are white.” What kind of argument is this?",
      "options": [
        "An inductive argument, judged by how strong its support is",
        "A valid deductive argument that happens to have a false premise",
        "A formal fallacy, affirming the consequent",
        "A description of swans that offers no reasons at all"
      ],
      "e": "Its premises could be true with its conclusion false, as the black swans showed. Arguments like this are judged by strength.",
      "target": "Such arguments are judged by strength"
    },
    {
      "s": 3,
      "q": "What is a cogent argument?",
      "options": [
        "A strong argument whose premises are true",
        "A valid argument whose premises are true",
        "An argument that persuades most of its listeners",
        "A strong argument whose conclusion is true"
      ],
      "e": "Cogent is the counterpart of sound: strength in place of validity, with true premises. A valid argument with true premises is sound.",
      "target": "A strong argument with true premises is called cogent"
    },
    {
      "s": 3,
      "q": "A new premise is added to a valid argument. What happens to its validity?",
      "options": [
        "It stays valid, whatever is added.",
        "It becomes invalid if the new premise is false.",
        "It may grow weaker, as an inductive argument can.",
        "It becomes sound, since it now has more support."
      ],
      "e": "The old premises still guarantee the conclusion, so the argument stays valid. Only strength, the measure for inductive arguments, can be weakened by new information.",
      "target": "Adding premises never makes a valid argument invalid"
    },
    {
      "s": 3,
      "q": "What does Shanahan suggest about the line between deductive and inductive arguments?",
      "options": [
        "Drop it, and ask whether an argument is valid or, if not, how strong.",
        "Classify arguments only by what the people making them intend.",
        "Treat every argument as deductive, since only valid arguments are good.",
        "Treat every argument as inductive, since nothing can be certain."
      ],
      "e": "Shanahan finds problems with each way of drawing the line and suggests evaluating every argument for validity and, failing that, strength.",
      "target": "we do better to drop the classification"
    },
    {
      "s": 4,
      "q": "A passage can be read two ways: one gives a weak argument, the other a strong one, and nothing else decides between them. What does the principle of charity advise?",
      "options": [
        "Take the reading that makes the argument strongest.",
        "Take the weaker reading, since it is easier to test.",
        "Refuse to reconstruct the argument at all.",
        "Take whichever reading most other readers have chosen."
      ],
      "e": "Charity asks for the strongest reading the passage allows, since refuting a weak version teaches nothing about the view.",
      "target": "choose the one that makes the argument strongest"
    },
    {
      "s": 4,
      "q": "An author states a claim clearly and without qualification. Why does Govier warn against softening it in your reconstruction?",
      "options": [
        "Rewriting a clear claim into a safer one misreads the author.",
        "Charity forbids adding any premise the author did not write.",
        "A softer claim always makes the argument invalid.",
        "Claims stated clearly are always true, so they need no help."
      ],
      "e": "Govier keeps charity for passages whose wording, context and pattern leave several readings open. A clear claim leaves no such room.",
      "target": "quietly rewriting it into a safer claim is a misreading"
    },
    {
      "s": 5,
      "q": "In the reconstruction of Descartes’ dream argument, which premise was supplied by us?",
      "options": [
        "If there is no sure mark of waking, my senses give me no certainty.",
        "There is no sure mark by which waking can be told from dreaming.",
        "I have often dreamt that I was dressed and sitting by the fire.",
        "Whether I am awake or dreaming, two and three make five."
      ],
      "e": "Descartes states that no certain marks distinguish waking from sleep. The conditional linking that to doubt about the senses is ours, and it is marked as ours.",
      "target": "Premise 1 is ours"
    },
    {
      "s": 5,
      "q": "The dream argument, as reconstructed, has the form modus ponens. Where should a critic push?",
      "options": [
        "On its premises, since the form is valid",
        "On its form, since modus ponens is invalid",
        "On its conclusion, by showing that Descartes is in fact awake",
        "Nowhere, since a valid argument cannot be questioned"
      ],
      "e": "A valid form means the conclusion follows if the premises are true, so the argument stands or falls with them.",
      "target": "the work lies in the premises"
    },
    {
      "s": 5,
      "q": "Which beliefs does the dream argument leave standing?",
      "options": [
        "Simple arithmetic, such as two and three making five",
        "Beliefs about the fire and the paper in front of him",
        "Beliefs about his own body and hands",
        "None at all, since everything could be part of a dream"
      ],
      "e": "Descartes notes that two and three make five whether he is awake or dreaming. Doubting arithmetic needs the stronger doubt he raises later.",
      "target": "The dream doubt reaches beliefs that depend on the senses"
    },
    {
      "s": 5,
      "q": "Which objection to dreaming arguments does Newman discuss?",
      "options": [
        "Comparing dreams with waking life seems to require telling them apart.",
        "It proves too much, since it would make arithmetic doubtful too.",
        "Dreams are always less vivid than waking life, so they are easy to spot.",
        "The argument affirms the consequent, so it is invalid."
      ],
      "e": "If we can compare dreams with waking life, it seems we can tell them apart. Newman argues that Descartes avoids this by speaking of what we think is waking or dreaming.",
      "target": "comparing dreams with waking life seems to require telling them apart"
    }
  ],
  "upanishads": [
    {
      "s": 0,
      "q": "What does Uddalaka ask his proud son?",
      "options": [
        "Whether he has asked for the teaching by which what cannot be known becomes known",
        "Whether he can recite every hymn of the Vedas from memory",
        "Which of his teachers taught him the most important rituals",
        "Why he stayed away from home for twelve whole years"
      ],
      "e": "Svetaketu knows the Vedas. His father asks about the one teaching that makes everything known.",
      "target": "Uddalaka wants the one thing that, once known, makes everything else known."
    },
    {
      "s": 0,
      "q": "What does the example of the clay show?",
      "options": [
        "Know the material, and you know what all the things made from it are.",
        "Clay is the most valuable material in the world.",
        "Pots and bricks are only words, and do not exist at all.",
        "Everything in the world is literally made of clay."
      ],
      "e": "A pot and a brick differ in shape and name; knowing clay tells you what both are.",
      "target": "know clay and you know what all of them are"
    },
    {
      "s": 0,
      "q": "When were the oldest Upanishads probably composed?",
      "options": [
        "Between about 700 and 500 BCE, earlier than the Buddha",
        "Around 300 CE, under the Gupta kings",
        "In the eighth century CE, in Shankara’s time",
        "In the nineteenth century, when Müller translated them"
      ],
      "e": "The Brihadaranyaka and the Chandogya are generally dated between about 700 and 500 BCE.",
      "target": "are generally dated between about 700 and 500 BCE"
    },
    {
      "s": 0,
      "q": "How were the Upanishads composed and handed down?",
      "options": [
        "Orally, in Sanskrit, probably by many authors",
        "In writing, by a single author, on palm leaves",
        "Carved on temple walls by royal priests",
        "In Greek, and later translated into Sanskrit"
      ],
      "e": "They were composed and passed on orally, and collect many voices.",
      "target": "They were composed and handed down orally, in Sanskrit, probably by many authors"
    },
    {
      "s": 1,
      "q": "What does Svetaketu see inside the broken banyan seed?",
      "options": [
        "Nothing at all",
        "A tiny tree",
        "A drop of water",
        "Grains of salt"
      ],
      "e": "He sees nothing, and yet the tree grows from that invisible essence.",
      "target": "sees nothing inside"
    },
    {
      "s": 1,
      "q": "What do both the seed and the salt demonstrations show?",
      "options": [
        "Something real can be present where the eye cannot find it.",
        "Salt is the essence of all things.",
        "The senses can never be trusted about anything.",
        "Water turns everything it touches into itself."
      ],
      "e": "In both cases something is there that cannot be seen: the essence of the tree, the dissolved salt.",
      "target": "In both, something real is present that the eye cannot find."
    },
    {
      "s": 1,
      "q": "Which step of the salt argument carries the most weight?",
      "options": [
        "That the finest essence of the world is like the salt",
        "That the salt cannot be seen in the water",
        "That the water tastes salty at the top and the bottom",
        "That the son did as his father told him"
      ],
      "e": "The other steps are observations; the comparison with the world’s essence is what does the work.",
      "target": "Notice that step 4 carries the weight."
    },
    {
      "s": 1,
      "q": "What can an analogy such as the salt do by itself?",
      "options": [
        "Show what a claim means, leaving its truth to be supported further",
        "Prove the claim beyond any reasonable doubt",
        "Show that the claim is false",
        "Remove the need for any further argument"
      ],
      "e": "An analogy clarifies a claim; whether the claim is true needs further support.",
      "target": "An analogy shows what a claim means"
    },
    {
      "s": 2,
      "q": "What are the Sanskrit words of the refrain Müller translates “thou art it”?",
      "options": [
        "tat tvam asi",
        "neti neti",
        "atman brahman",
        "om shanti"
      ],
      "e": "Tat tvam asi: you are that.",
      "target": "In Sanskrit the last words are tat tvam asi, you are that."
    },
    {
      "s": 2,
      "q": "How did Shankara read tat tvam asi?",
      "options": [
        "As a strict identity: your true self is brahman",
        "As a comparison: you are like the salt water",
        "As an instruction about how to perform rituals",
        "As a statement that no self exists at all"
      ],
      "e": "For Advaita, atman and brahman are one and the same.",
      "target": "Shankara took the sentence as a strict identity"
    },
    {
      "s": 2,
      "q": "How does Patrick Olivelle translate tat tvam asi?",
      "options": [
        "And that’s how you are, Svetaketu.",
        "You alone exist, Svetaketu.",
        "That is your father, Svetaketu.",
        "You are the whole universe, Svetaketu."
      ],
      "e": "Olivelle’s translation reads the sentence as a description: the son shares the fine essence of everything.",
      "target": "Patrick Olivelle translates it"
    },
    {
      "s": 2,
      "q": "What does Brian Black say about tat tvam asi?",
      "options": [
        "It links part and whole, and it was Shankara who read it as identity.",
        "It was added to the text by Müller.",
        "It means that the self does not exist.",
        "It is a ritual formula with no philosophical content."
      ],
      "e": "Black reads it as linking part and whole and credits the identity reading to Shankara.",
      "target": "reads it as linking the part to the whole"
    },
    {
      "s": 3,
      "q": "Why does Maitreyi turn down her share of the wealth?",
      "options": [
        "Wealth cannot make her immortal.",
        "She wants the whole estate for herself.",
        "She plans to leave for the forest first.",
        "Yajnavalkya’s other wife needs it more."
      ],
      "e": "No, says Yajnavalkya: there is no hope of immortality by wealth. So she asks for what he knows.",
      "target": "She has seen what wealth cannot do"
    },
    {
      "s": 3,
      "q": "On the lesson’s reading, why is anything dear, according to Yajnavalkya?",
      "options": [
        "Because of the Self in it, the Self in which all is known",
        "Because it is useful to the person who loves it",
        "Because the gods command people to love it",
        "Because love is a feeling that needs no reason"
      ],
      "e": "The Self he means is the one in which all this is known; what we love, we love because of it.",
      "target": "whatever you love, you love because of the Self in it"
    },
    {
      "s": 4,
      "q": "Why, according to Yajnavalkya, can the Self not be known as an object?",
      "options": [
        "It is always the knower, with no further knower behind it.",
        "It is too small for anyone to perceive.",
        "It exists only after a person dies.",
        "It changes too quickly to be grasped."
      ],
      "e": "Knowing it as an object would need another knower behind it, and the question would repeat.",
      "target": "If the Self is what does all the knowing, it is always on the knower’s side."
    },
    {
      "s": 4,
      "q": "What does Yajnavalkya tell Ushasta?",
      "options": [
        "You could not see the seer of sight.",
        "The Self is whatever the eye can see.",
        "The Self is visible to anyone who is wise.",
        "The Self is the king of Videha."
      ],
      "e": "The seer of sight is what does the seeing, so it is never among the things seen.",
      "target": "His answer: you could not see the seer of sight."
    },
    {
      "s": 4,
      "q": "Which later philosopher argued that the “I” that thinks is presupposed by experience and never appears in it as an object?",
      "options": [
        "Immanuel Kant",
        "Shankara",
        "Thales",
        "Ramanuja"
      ],
      "e": "Kant held that the thinking ‘I’ accompanies experience without ever appearing in it as an object.",
      "target": "Immanuel Kant argued that the ‘I’ that thinks is presupposed by experience"
    },
    {
      "s": 4,
      "q": "On what question will the Upanishads and the Buddha disagree?",
      "options": [
        "Whether there is a Self to find at all",
        "Whether the gods exist",
        "Whether the world is made of water",
        "Whether rituals should be performed in Sanskrit"
      ],
      "e": "The Upanishads seek the Self; the Buddha denies that any lasting self can be found.",
      "target": "whether there is a Self to find at all"
    },
    {
      "s": 5,
      "q": "What makes these Upanishad passages philosophy, according to the lesson?",
      "options": [
        "They give reasons, and answer challenges to them.",
        "They were written by trained philosophers.",
        "They avoid every mention of gods and ritual.",
        "They were the first texts ever written down in India."
      ],
      "e": "Uddalaka and Yajnavalkya argue, and Maitreyi presses for answers.",
      "target": "These passages are philosophy because they argue."
    },
    {
      "s": 5,
      "q": "Who challenges Yajnavalkya in public debate at Janaka’s court, as the lesson mentions?",
      "options": [
        "Gargi",
        "Svetaketu’s mother",
        "The Buddha",
        "Shankara"
      ],
      "e": "Gargi, a woman, debates Yajnavalkya in public.",
      "target": "Gargi, who challenges Yajnavalkya in public debate"
    }
  ],
  "milesians": [
    {
      "s": 0,
      "q": "What was Aristotle’s olive-press story about Thales meant to show?",
      "options": [
        "That a philosopher could become rich if he chose to",
        "That philosophy is useless for practical life, as his critics said",
        "That Thales cared more about money than about the heavens",
        "That a good olive harvest depends on careful study of the soil"
      ],
      "e": "Thales was mocked for being poor; cornering the olive presses showed his poverty was a choice.",
      "target": "The point, Aristotle says, was to show that philosophers could be rich if they wanted to be."
    },
    {
      "s": 0,
      "q": "How much of Thales’ own writing survives?",
      "options": [
        "None",
        "One complete book on water",
        "A handful of verse fragments",
        "Several sentences quoted by Aristotle"
      ],
      "e": "Everything we know about Thales comes from later reports, such as those of Herodotus, Plato and Aristotle.",
      "target": "If Thales wrote anything, none of it survives."
    },
    {
      "s": 1,
      "q": "How does Hesiod’s Theogony explain the order of the world?",
      "options": [
        "By telling who was born from whom and who defeated whom",
        "By naming the single stuff that everything is made of",
        "By measuring the movements of the sun, moon and stars",
        "By describing how the gods made the world out of water"
      ],
      "e": "The Theogony is a genealogy: the present order follows from births, quarrels and victories among gods.",
      "target": "Things are arranged as they are because of who was born from whom and who defeated whom."
    },
    {
      "s": 1,
      "q": "What does archē mean, as later writers applied it to the Milesians?",
      "options": [
        "A beginning and a first principle",
        "A god who rules the underworld",
        "A proof that starts from premises",
        "The boundless stuff from which the opposites separate"
      ],
      "e": "The Milesians looked for the archē: what things come from and what underlies them.",
      "target": "a word that means both a beginning and a first principle"
    },
    {
      "s": 1,
      "q": "Which question is characteristically Milesian?",
      "options": [
        "What underlying stuff do all things come from?",
        "Which god first separated the earth from the sky?",
        "Who were the parents of Zeus, and whom did he defeat?",
        "How should a city be governed so that it lasts?"
      ],
      "e": "The Milesians asked about the material source of things, where Hesiod asked about divine family history.",
      "target": "what underlying stuff do all things come from, and what do they turn back into?"
    },
    {
      "s": 1,
      "q": "Aristotle reports that Thales said all things are full of gods. What does that suggest?",
      "options": [
        "The new kind of explanation coexisted with talk of the divine.",
        "Thales served as a priest and wrote hymns to Zeus.",
        "Thales accepted Hesiod’s genealogy of the gods in full.",
        "Thales gave up looking for a natural principle of things."
      ],
      "e": "The shape of the explanation changed, to a natural principle with reasons, while the gods stayed in the picture.",
      "target": "They kept the gods: Aristotle reports that Thales said all things are full of gods."
    },
    {
      "s": 2,
      "q": "Which claim does Aristotle report as Thales’ own view?",
      "options": [
        "Thales held that water is the principle of all things.",
        "Thales argued that all seeds are moist, so water must be the source.",
        "Thales wrote a treatise explaining why all nourishment is moist.",
        "Thales held that the earth rests on a column of compressed air."
      ],
      "e": "Aristotle reports the water thesis as Thales’ view; the reasoning about seeds is Aristotle’s own guess.",
      "target": "Thales, the founder of this kind of philosophy, said the principle is water."
    },
    {
      "s": 2,
      "q": "How should you classify Aristotle’s remarks about moist seeds and nourishment?",
      "options": [
        "As Aristotle’s own guess at Thales’ reasons",
        "As a quotation Aristotle copied from Thales’ book",
        "As a report of an experiment Thales ran with seeds",
        "As Theophrastus’ summary of what Thales taught"
      ],
      "e": "As far as we know, Aristotle had no text by Thales; he reconstructs a possible line of thought.",
      "target": "the reasons for the choice are Aristotle’s reconstruction"
    },
    {
      "s": 2,
      "q": "Living things depend on water. What extra premise do you need to conclude that everything is water?",
      "options": [
        "What living things need is also what stones and fire are made of.",
        "Seeds need moisture before they can sprout and grow.",
        "Water can be found in almost every place and in almost every living thing on earth.",
        "Living things die quickly when they are deprived of water."
      ],
      "e": "Dependence on water shows something about life; a further, doubtful premise is needed to extend it to everything.",
      "target": "what living things need must also be what stones and fire are made of"
    },
    {
      "s": 2,
      "q": "Why does Thales’ answer matter even though it is wrong?",
      "options": [
        "It offered one natural principle with reasons others could examine.",
        "It turned out to be correct about the chemistry of water.",
        "It ended belief in the gods among the people of Miletus.",
        "It was the first answer to come with a proof as strict as the proofs of geometry."
      ],
      "e": "Because the claim came with reasons, others could disagree with it on the merits, which is what happened next.",
      "target": "Thales offered one natural principle to explain many things, with reasons anyone could inspect."
    },
    {
      "s": 3,
      "q": "Why does Anaximander’s earth stay where it is?",
      "options": [
        "It is at the centre, equally far from everything, so it has no reason to go one way.",
        "It floats on water, as a log floats on a lake.",
        "It rests on a cushion of compressed air beneath it.",
        "It is held in place by the gods, who keep it fixed until the long cycle of the opposites ends."
      ],
      "e": "Anaximander needs no support for the earth: symmetry leaves it no direction to fall.",
      "target": "it has no more reason to move in one direction than in any other, so it stays put"
    },
    {
      "s": 3,
      "q": "Why did Anaximander reject water as the source of everything?",
      "options": [
        "Water’s qualities would long since have destroyed their opposites, fire among them.",
        "Water is too scarce, compared with earth and air, to make up everything there is in the world.",
        "Water cannot be divided into parts, so it cannot make many things.",
        "Thales offered no evidence that living things need water."
      ],
      "e": "A source with a definite character, wet and cold, would destroy its opposites; the source must have none of them.",
      "target": "its qualities would long since have destroyed their opposites, fire among them"
    },
    {
      "s": 3,
      "q": "What is the apeiron?",
      "options": [
        "A boundless, indefinite source without any particular character",
        "A fifth element, finer and hotter than fire",
        "The god who first separated the earth from the sky",
        "Air in its thinnest and most spread-out state, just before it turns into fire"
      ],
      "e": "Anaximander’s source has no limits and none of the opposed qualities, which separate out of it.",
      "target": "an inexhaustible source, without limits and without any particular character"
    },
    {
      "s": 3,
      "q": "Anaximander’s surviving sentence speaks of things paying penalty to one another in time. What is it usually read as describing?",
      "options": [
        "Opposites taking turns, so no one of them wins for good",
        "The gods punishing human beings for their wrongdoing",
        "The single moment at which the world was first created",
        "The boundless itself being slowly used up as things form"
      ],
      "e": "Heat oversteps in summer and is paid back in winter; balance comes from the exchange.",
      "target": "The world stays in balance because no opposite wins for good."
    },
    {
      "s": 4,
      "q": "What did Anaximenes add to Milesian thought?",
      "options": [
        "A mechanism for change: thinning and thickening",
        "A new god standing behind the four elements",
        "The idea of a boundless source without any qualities",
        "The proof that the earth floats on a great ocean of water"
      ],
      "e": "Anaximander left the separation of opposites unexplained; Anaximenes made one process do all the work.",
      "target": "His contribution was a mechanism."
    },
    {
      "s": 4,
      "q": "According to Anaximenes, what does air become when it is thinned?",
      "options": [
        "Fire",
        "Stone",
        "Cloud",
        "Water"
      ],
      "e": "Thinning yields fire; thickening runs the other way, through wind and cloud to water, earth and stone.",
      "target": "When air is thinned, it becomes fire."
    },
    {
      "s": 4,
      "q": "In what order does condensing air produce new things?",
      "options": [
        "Wind, cloud, water, earth, stone",
        "Fire, cloud, water, earth, stone",
        "Cloud, wind, water, stone, earth",
        "Stone, earth, water, cloud, wind"
      ],
      "e": "Each step packs the same stuff more tightly.",
      "target": "When it is condensed, it becomes wind; condensed further, cloud; then water; then earth; and finally stone."
    },
    {
      "s": 4,
      "q": "The breath on your hand was offered as evidence for what?",
      "options": [
        "A link between how dense air is and how warm it feels",
        "The claim that the soul is made of breath",
        "The claim that air is always warmer than water",
        "A link between how fast air moves and how loud it sounds"
      ],
      "e": "Compressed breath feels cold and relaxed breath warm, so density and temperature go together.",
      "target": "Compressed air is cold, relaxed air is warm, so density and temperature are linked."
    },
    {
      "s": 5,
      "q": "What did each Milesian do with his predecessor’s answer?",
      "options": [
        "Rejected the answer and kept the question",
        "Repeated it in new words to honour his teacher",
        "Proved it true with the help of mathematics",
        "Kept the answer but asked a new question about it"
      ],
      "e": "Each offered a better account of the same problem, which made disagreement a way of making progress.",
      "target": "Each rejected the previous answer and kept the question."
    },
    {
      "s": 5,
      "q": "How do we know what the Milesians thought?",
      "options": [
        "Through later writers who reported and quoted them",
        "From their own books, which survive complete",
        "From inscriptions found in the ruins of Miletus",
        "From the records kept at the oracle of Delphi"
      ],
      "e": "Their books are lost; Aristotle, Theophrastus and commentators like Simplicius preserve their views.",
      "target": "We know their views through later writers"
    }
  ],
  "confucius": [
    {
      "s": 0,
      "q": "When and where did Confucius live?",
      "options": [
        "551–479 BCE, in the state of Lu in eastern China",
        "c. 700 BCE, on the Ganges plain",
        "c. 500 BCE, in Ephesus",
        "221 BCE, at the court of the first emperor"
      ],
      "e": "By the traditional dates; he lived in Lu, in what is now Shandong, while the Zhou royal house had lost real power.",
      "target": "he lived from 551 to 479 BCE"
    },
    {
      "s": 0,
      "q": "What does Confucius’s account of his life, from fifteen to seventy, end with?",
      "options": [
        "What he wanted and what was right had become the same.",
        "He had finally been given high office.",
        "He had stopped learning, since he knew enough.",
        "He had written the Analects himself."
      ],
      "e": "At seventy he could follow his heart’s desire without transgressing what was right.",
      "target": "what he wants and what is right have become the same thing"
    },
    {
      "s": 0,
      "q": "By the traditional account, how was the Analects put together?",
      "options": [
        "His students and their students collected his sayings and conversations.",
        "Confucius wrote it himself as a single treatise.",
        "A ruler of Lu commissioned it as a law code.",
        "Legge assembled it from scattered inscriptions."
      ],
      "e": "By the traditional account, the Analects is a collection gathered after his death; some scholars date its present shape centuries later.",
      "target": "By the traditional account, his students and their students collected his sayings and conversations into the Analects"
    },
    {
      "s": 0,
      "q": "How does Confucius describe himself in Analects VII.1?",
      "options": [
        "As a transmitter and not a maker, who loves the ancients",
        "As the inventor of a new philosophy",
        "As a prophet who speaks for Heaven",
        "As a ruler who governs by example"
      ],
      "e": "He presents himself as handing on the ways of the early Zhou, though scholars note he changed what he handed on.",
      "target": "Confucius presents himself as handing on the ways of the early Zhou rulers."
    },
    {
      "s": 1,
      "q": "What is knowledge, according to Analects II.17?",
      "options": [
        "Holding that you know what you know, and allowing that you do not know what you do not",
        "Memorizing the old texts and rites",
        "Being certain of everything you claim",
        "Knowing the decrees of Heaven"
      ],
      "e": "Knowledge includes an honest account of its own limits.",
      "target": "Confucius defines knowledge partly as admitting what you do not know."
    },
    {
      "s": 1,
      "q": "What does learning involve, for Confucius?",
      "options": [
        "Study of the old texts and rites with constant reflection on your own conduct",
        "Debating opponents until they contradict themselves",
        "Retreating alone to meditate in the forest",
        "Observing nature to find what everything is made of"
      ],
      "e": "Study and self-examination together aim at becoming a better person.",
      "target": "learning means study of the old texts and rites combined with constant reflection on your own conduct"
    },
    {
      "s": 2,
      "q": "How did Confucius answer Fan Ch’ih’s question about benevolence?",
      "options": [
        "It is to love all men.",
        "It is to obey the ruler.",
        "It is to perform every rite exactly.",
        "It is to know yourself."
      ],
      "e": "Ren is care for others developed into character.",
      "target": "Ren is care for others developed into a settled character."
    },
    {
      "s": 2,
      "q": "Which single word did Confucius offer as a rule for all of life?",
      "options": [
        "Reciprocity: what you do not want done to yourself, do not do to others",
        "Obedience: do what your superiors command",
        "Courage: never retreat in battle",
        "Moderation: nothing in excess"
      ],
      "e": "Shu, reciprocity, asks you to picture yourself in the other person’s place.",
      "target": "Confucius chose shu, which Legge translates as reciprocity"
    },
    {
      "s": 2,
      "q": "How did Confucius change the meaning of junzi?",
      "options": [
        "From a matter of birth to a matter of character",
        "From a matter of character to a matter of birth",
        "From a soldier’s rank to a priest’s title",
        "From a teacher to a student"
      ],
      "e": "Junzi once meant a ruler’s son; Confucius made it an achievement open to anyone who learns.",
      "target": "Confucius made it a matter of character, open to anyone who learns."
    },
    {
      "s": 2,
      "q": "Why does following the rule of reciprocity require imagination?",
      "options": [
        "You have to picture yourself in the other person’s place.",
        "You have to invent new rites for each case.",
        "You have to predict what the ruler will decide.",
        "You have to remember every rule of the ancients."
      ],
      "e": "To know what not to impose, you must see the situation from the other side.",
      "target": "you have to picture yourself in the other person’s place"
    },
    {
      "s": 3,
      "q": "What is li?",
      "options": [
        "Ritual propriety: the shared forms of sacrifice, greeting, mourning and address",
        "Humaneness: care for others developed into character",
        "Filial piety: the bond of parent and child",
        "The ruler’s power to punish"
      ],
      "e": "Legge renders li as propriety or the rules of propriety.",
      "target": "The second key word is li, ritual propriety"
    },
    {
      "s": 3,
      "q": "How, according to the lesson, does practising ritual change a person?",
      "options": [
        "It trains feeling, as scales train a musician’s hands.",
        "It replaces feeling with habit.",
        "It makes a person fear punishment.",
        "It changes nothing, since only intentions matter."
      ],
      "e": "Done with care, a form makes respect visible and teaches the person to feel it.",
      "target": "Practising the forms attentively trains a person’s feelings"
    },
    {
      "s": 3,
      "q": "What did Confucius think of ritual performed without ren?",
      "options": [
        "It is worthless.",
        "It is still fully virtuous.",
        "It is the highest form of ritual.",
        "It is better than none, since the form still trains the body."
      ],
      "e": "Analects III.3: without the virtues proper to humanity, what has a man to do with the rites?",
      "target": "Ritual without ren is worthless"
    },
    {
      "s": 3,
      "q": "On the lesson’s account, how are ren and li related?",
      "options": [
        "They grow together: ren needs a form, and the forms need ren.",
        "Li is a later corruption of ren.",
        "Ren belongs to rulers and li to the people.",
        "They are two names for the same rule."
      ],
      "e": "Each without the other falls short.",
      "target": "The two are meant to grow together."
    },
    {
      "s": 4,
      "q": "What did Confucius say must come first in government?",
      "options": [
        "Rectifying names",
        "Raising an army",
        "Writing clear laws",
        "Building ancestral temples"
      ],
      "e": "If names are not correct, language does not match things, and affairs fail.",
      "target": "Confucius said he would rectify names"
    },
    {
      "s": 4,
      "q": "What does “when the father is father, and the son is son” mean?",
      "options": [
        "Each person should live up to the name of their role.",
        "Fathers should always obey their sons.",
        "Names of family members should never change.",
        "Only fathers should hold office."
      ],
      "e": "A role is a name, and it carries duties.",
      "target": "wears a name he does not live up to"
    },
    {
      "s": 4,
      "q": "How does Confucius answer the Duke of She’s praise of a son who testified against his father?",
      "options": [
        "Uprightness lies in father and son concealing each other’s misconduct.",
        "He praises the son for his honesty.",
        "He says the father should be executed.",
        "He says the son should testify and then ask for mercy."
      ],
      "e": "Confucius sets the bond of parent and child above impartial testimony.",
      "target": "Confucius locates uprightness in father and son covering for each other."
    },
    {
      "s": 4,
      "q": "What does the stolen-sheep passage show about Confucian ethics?",
      "options": [
        "Your duties depend on who you are to the other person.",
        "All duties are the same for everyone.",
        "Family bonds do not matter to the state.",
        "Telling the truth outranks every other duty."
      ],
      "e": "Confucian ethics is role-based, which sets it apart from an ethics of impartial rules.",
      "target": "Your duties depend on who you are to the other person."
    },
    {
      "s": 5,
      "q": "What happens when people are led by laws and punishments, according to Confucius?",
      "options": [
        "They avoid punishment but have no sense of shame.",
        "They become good of their own accord.",
        "They rebel at once against the ruler.",
        "They learn to love the laws."
      ],
      "e": "Punishment teaches avoidance; virtue and ritual change what people want.",
      "target": "Punishment teaches people how to avoid being caught."
    },
    {
      "s": 5,
      "q": "How should injury be repaid, according to Confucius?",
      "options": [
        "With justice, keeping kindness to repay kindness",
        "With kindness, always",
        "With an equal injury",
        "With silence and forgetting"
      ],
      "e": "If you repay injury with kindness, he asks, what is left to repay kindness?",
      "target": "Recompense injury with justice"
    }
  ],
  "heraclitus": [
    {
      "s": 0,
      "q": "Why did later Greeks call Heraclitus the Obscure?",
      "options": [
        "His sayings were compressed and paradoxical, like riddles.",
        "He lived in hiding from the Persians and wrote nothing down.",
        "None of his words survived, only later reports of them.",
        "He taught in a dialect that few other Greeks could read."
      ],
      "e": "His surviving sayings deliberately pack opposites together, which made him famously hard to read.",
      "target": "wrote a book so compressed and paradoxical that later Greeks nicknamed him the Obscure"
    },
    {
      "s": 0,
      "q": "What do ancient biographers report about Heraclitus’ book?",
      "options": [
        "He deposited it in the temple of Artemis at Ephesus.",
        "He burned it before he died.",
        "He wrote it in Egypt.",
        "He gave it to Plato’s Academy."
      ],
      "e": "The report cannot be checked, but it is part of the ancient tradition about him.",
      "target": "he deposited his book in the great temple of Artemis at Ephesus"
    },
    {
      "s": 0,
      "q": "What does Heraclitus mean by the logos?",
      "options": [
        "An underlying order that holds for everything",
        "The words the gods spoke to the people of Ephesus",
        "A rule of grammar for building correct sentences",
        "A secret name for Zeus known only to priests"
      ],
      "e": "The logos is the account or order behind things, which most people fail to grasp.",
      "target": "there is a logos, an account or underlying order, which holds for everything"
    },
    {
      "s": 0,
      "q": "What does Burnet’s word “Word” translate in Heraclitus’ first fragment?",
      "options": [
        "logos",
        "archē",
        "apeiron",
        "eidos"
      ],
      "e": "Logos can mean a word, an account, a reckoning or a proportion.",
      "target": "Burnet’s ‘Word’ translates logos"
    },
    {
      "s": 0,
      "q": "Sea water is drinkable for fish and deadly for people. What is Heraclitus illustrating?",
      "options": [
        "Opposites can belong to one and the same thing.",
        "Fish are wiser than people about what is good.",
        "Water is the source from which everything comes.",
        "What is good for one creature is good for all of them."
      ],
      "e": "The same sea is both pure and foul, depending on who drinks it: a unity of opposites.",
      "target": "Sea water is the purest and the foulest"
    },
    {
      "s": 1,
      "q": "Sea water is good for fish and deadly for people. Which kind of unity of opposites is this?",
      "options": [
        "One thing with opposite properties for different creatures",
        "One thing described in opposite ways from different viewpoints",
        "A thing held together by opposing tensions",
        "Opposites that follow one another in time"
      ],
      "e": "The same water has opposite effects on fish and on people.",
      "target": "one thing has opposite properties for different creatures"
    },
    {
      "s": 1,
      "q": "A strung bow holds together because its parts pull against one another. Which point of Heraclitus does it illustrate?",
      "options": [
        "Opposition can be what holds a thing together.",
        "One thing can be good for fish and bad for people.",
        "The road up and the road down are one road.",
        "Everything is made of fire in different measures."
      ],
      "e": "Slacken the string and the bow stops working: its unity is made of opposing tensions.",
      "target": "On this picture, opposition is what holds a thing together."
    },
    {
      "s": 2,
      "q": "According to Heraclitus, what would happen if the strife between opposites stopped?",
      "options": [
        "The world would fall apart.",
        "The world would reach perfect and lasting peace.",
        "Everything would turn back into water.",
        "The opposites would finally merge into one fire."
      ],
      "e": "Opposites depend on one another; their struggle is what keeps things in being.",
      "target": "Take away the struggle between them and the world would fall apart"
    },
    {
      "s": 2,
      "q": "Why is fire a good emblem for Heraclitus’ view?",
      "options": [
        "A flame stays one thing only by constantly consuming fuel.",
        "Fire was the most valuable thing in Ephesus.",
        "Fire never changes, however long it burns or whatever fuel is put on it.",
        "Fire destroys everything and leaves nothing behind."
      ],
      "e": "The flame’s stability is a pattern sustained by exchange, which is how Heraclitus sees the world.",
      "target": "Its stability is a pattern in constant exchange."
    },
    {
      "s": 2,
      "q": "Why does Heraclitus compare the exchange of fire and all things with gold and wares?",
      "options": [
        "Things change hands while the measure is conserved.",
        "Fire is as valuable as gold.",
        "Merchants worship fire in Ephesus.",
        "Gold never changes, unlike fire."
      ],
      "e": "In trade, goods change hands and value is kept; in nature, fire and all things exchange in measures.",
      "target": "the value is conserved"
    },
    {
      "s": 3,
      "q": "Who reports that Heraclitus said all things pass and you cannot step into the same river twice?",
      "options": [
        "Plato",
        "Thales",
        "Parmenides",
        "Zeno"
      ],
      "e": "The famous slogan reaches us through Plato, and it may be a paraphrase.",
      "target": "Plato reports it as Heraclitus’ view"
    },
    {
      "s": 3,
      "q": "Why does the wording of the river saying matter so much?",
      "options": [
        "One version denies any stability; the other explains stability through change.",
        "One version is in prose and the other is in verse.",
        "Only one of the versions mentions water at all.",
        "One version is by Heraclitus and the other by Parmenides, who answered him in his poem."
      ],
      "e": "“Never the same river” and “the same rivers, different waters” make opposite claims about identity.",
      "target": "Plato’s version says the river is never the same, so nothing is stable."
    },
    {
      "s": 3,
      "q": "On the reading Graham favours, what keeps a river one river?",
      "options": [
        "Its water keeps moving.",
        "Its water never changes.",
        "People keep stepping into it.",
        "Its banks stay in the same place."
      ],
      "e": "Read this way, the fragment says the river stays the same because the waters change.",
      "target": "a river stays one river because its water keeps moving"
    },
    {
      "s": 3,
      "q": "What did Cratylus say, going further than Heraclitus?",
      "options": [
        "You cannot step into the same river even once.",
        "You can step into the same river as often as you like.",
        "Rivers are made of fire.",
        "Only Heraclitus could understand the river."
      ],
      "e": "Cratylus pushed the flux reading to the point of refusing to speak.",
      "target": "you cannot step into the same river even once"
    },
    {
      "s": 3,
      "q": "What is the difference between a fragment and a testimony?",
      "options": [
        "A fragment quotes the author; a testimony reports what the author thought.",
        "A fragment is a damaged papyrus; a testimony is a court record.",
        "A fragment is a paraphrase; a testimony gives the author’s exact words.",
        "There is no difference; scholars use the two words interchangeably."
      ],
      "e": "Fragments preserve words; testimonies paraphrase or describe, and paraphrases can drift.",
      "target": "A fragment is a quotation preserved by a later author; a testimony is a report about what someone thought."
    },
    {
      "s": 3,
      "q": "Before arguing with a saying attributed to Heraclitus, what should you ask first?",
      "options": [
        "Whether it quotes his words or reports his view in someone else’s",
        "Whether it rhymes in the original Greek",
        "Whether Plato agreed with it",
        "Whether it mentions fire or water"
      ],
      "e": "Paraphrases can drift; a quotation and a report carry different weight.",
      "target": "it is worth asking which of the two you are holding"
    },
    {
      "s": 4,
      "q": "Why does Heraclitus say the learning of many things does not teach understanding?",
      "options": [
        "Understanding means grasping the pattern that connects the facts.",
        "Learning is useless, so nobody should study.",
        "Only the gods can understand anything.",
        "Hesiod and Pythagoras knew too little."
      ],
      "e": "Understanding needs the logos, the account that connects the facts.",
      "target": "Understanding means grasping the pattern that connects the facts"
    },
    {
      "s": 4,
      "q": "What contrast does Heraclitus draw between the waking and the sleeping?",
      "options": [
        "The waking share one common world; sleepers each turn to a world of their own.",
        "The waking see fire; sleepers see water.",
        "Only the sleeping can grasp the logos.",
        "The waking are gods; the sleeping are mortals."
      ],
      "e": "The truth is common, and people retreat into private worlds as if dreaming.",
      "target": "The truth is common, open to anyone awake"
    },
    {
      "s": 5,
      "q": "How does Parmenides’ view relate to Heraclitus’?",
      "options": [
        "He argues almost the reverse: real being cannot change at all.",
        "He agrees that the world is an ever-living fire.",
        "He says the river is the same because its waters change.",
        "He holds that strife is the father of all."
      ],
      "e": "Heraclitus makes change hold the world together; Parmenides denies that real being changes.",
      "target": "Real being, he says, cannot change at all."
    },
    {
      "s": 5,
      "q": "Is Parmenides’ complaint about “two-headed” mortals aimed at Heraclitus?",
      "options": [
        "Scholars disagree: some hear Heraclitus in it, others doubt he meant anyone in particular.",
        "Yes, Parmenides names Heraclitus in the poem.",
        "No, it is aimed at Thales.",
        "No, Parmenides wrote long before Heraclitus."
      ],
      "e": "The lesson records both views.",
      "target": "Some scholars have heard Heraclitus in that complaint"
    }
  ],
  "parmenides": [
    {
      "s": 0,
      "q": "In what form did Parmenides write his philosophy?",
      "options": [
        "An epic poem",
        "A dialogue",
        "A collection of letters",
        "A book of short riddles"
      ],
      "e": "Parmenides wrote in verse, framing his argument as a goddess’s teaching.",
      "target": "He wrote philosophy in the form of an epic poem."
    },
    {
      "s": 0,
      "q": "How much of Parmenides’ poem survives?",
      "options": [
        "About 160 lines, from a poem that may have run to some 800",
        "The whole poem, in a single papyrus",
        "Three words, quoted by Plato",
        "Nothing: we know it only from summaries"
      ],
      "e": "Later writers quoted about 160 lines.",
      "target": "Roughly 160 lines of the poem survive"
    },
    {
      "s": 0,
      "q": "On the evidence of Plato’s dialogue, when was Parmenides born?",
      "options": [
        "About 515 BCE",
        "About 624 BCE",
        "About 469 BCE",
        "About 384 BCE"
      ],
      "e": "Plato makes him about sixty-five when Socrates is about twenty; Socrates died in 399 BCE at about seventy.",
      "target": "puts Parmenides’ birth at about 515 BCE"
    },
    {
      "s": 1,
      "q": "What does the goddess say most mortals do?",
      "options": [
        "Wander a confused road on which things both are and are not",
        "Follow the road of what is, but too slowly",
        "Refuse to inquire into anything at all",
        "Take the road of what is not and find nothing there"
      ],
      "e": "Ordinary thinking mixes being and not-being when it talks of coming to be and passing away.",
      "target": "Ordinary thinking, the goddess says, wanders along a third road that mixes the two"
    },
    {
      "s": 1,
      "q": "Why does the goddess close the road of “it is not”?",
      "options": [
        "Nothing that is not can be known or pointed out.",
        "It leads down into the underworld.",
        "It is too long for any mortal to travel.",
        "It is the road the senses travel, and the senses always deceive."
      ],
      "e": "Pure nothing gives thought no object, so no inquiry can follow that road.",
      "target": "You could never come to know what is not, she says, and you could never point it out."
    },
    {
      "s": 1,
      "q": "According to the goddess, how are thinking and being related?",
      "options": [
        "It is the same thing that can be thought and that can be.",
        "Whatever is thought is false.",
        "Being comes first, and thought copies it badly.",
        "Thinking creates whatever it thinks about."
      ],
      "e": "What can be thought must be; what is not cannot be thought.",
      "target": "Pure nothing gives thought nothing to think about."
    },
    {
      "s": 2,
      "q": "What is the core of Parmenides’ argument against coming into being?",
      "options": [
        "It would have to come from what is not, which cannot be thought.",
        "Nobody has ever seen anything come into being.",
        "The gods forbid anything new to be born.",
        "Everything that comes into being must one day pass away again, and the world never does."
      ],
      "e": "Any beginning needs a source; the only alternative to what is, is nothing.",
      "target": "It cannot have come from what is not, because what is not cannot be thought or spoken of."
    },
    {
      "s": 2,
      "q": "“What need would have made it start at one moment instead of another?” What is this question for?",
      "options": [
        "To show nothing could have prompted a beginning at one time over another",
        "To prove that the world began very recently",
        "To show that time does not exist at all",
        "To show that the gods must have chosen the moment at which the world was created"
      ],
      "e": "With nothing before it, there is no reason for being to begin at any particular moment.",
      "target": "And what need would have made it start at one moment instead of another?"
    },
    {
      "s": 2,
      "q": "Why does Parmenides rule out motion?",
      "options": [
        "To move, a thing would have to go where it is not.",
        "Moving things wear out and eventually stop.",
        "The senses cannot detect motion at all.",
        "Every motion needs a mover, and nothing moves the whole of what is."
      ],
      "e": "Motion, change and division all seem to require not-being somewhere, which Parmenides has ruled out.",
      "target": "a thing would have to go where it is not"
    },
    {
      "s": 3,
      "q": "What does the second part of Parmenides’ poem contain?",
      "options": [
        "An account of the world as mortals experience it, including astronomy",
        "A retraction of everything argued in the first part",
        "A list of laws written for the city of Elea",
        "A line-by-line reply to Heraclitus’ sayings about the river and about fire"
      ],
      "e": "The poem goes on to describe a cosmos built from light and night, and seems to explain the moon’s borrowed light.",
      "target": "gives an account of the world as mortals experience it, built from two forms, light and night"
    },
    {
      "s": 3,
      "q": "What does the strict monist reading say Parmenides holds?",
      "options": [
        "Only one unchanging thing exists, and the world of change is a deception.",
        "Many unchanging things exist, each like a sphere.",
        "Everything changes, so nothing can be known.",
        "The world of change is the only reality."
      ],
      "e": "Strict monism takes the first part at full strength.",
      "target": "On the strict monist reading, Parmenides holds that only one unchanging thing exists"
    },
    {
      "s": 3,
      "q": "Which reading does John Palmer favour in the Stanford Encyclopedia?",
      "options": [
        "A modal reading, on which Parmenides separates what must be from what is but need not be.",
        "The strict monist reading",
        "A reading on which the poem is a parody of philosophy",
        "The atomist reading of the poem"
      ],
      "e": "On Palmer’s reading the second part is an account of the things that change.",
      "target": "John Palmer, who wrote the Stanford Encyclopedia entry, favours a modal reading"
    },
    {
      "s": 4,
      "q": "Why is pointing out that things obviously change no answer to Parmenides?",
      "options": [
        "He already grants that things appear to change; his argument targets real being.",
        "He never mentions appearances at all.",
        "His argument was about the heavens, which never seem to change.",
        "Everyone in his time already agreed that the senses never show us anything changing at all."
      ],
      "e": "Parmenides’ challenge is an argument, so it needs an argument in reply.",
      "target": "To insist that things obviously change is to repeat what Parmenides already granted about appearances."
    },
    {
      "s": 4,
      "q": "What did Zeno contribute to Parmenides’ cause?",
      "options": [
        "Paradoxes, such as Achilles and the tortoise",
        "A cosmology built from light and night",
        "A theory of atoms moving in the void",
        "A defence of change against Parmenides"
      ],
      "e": "Zeno’s paradoxes made the difficulties of motion and plurality vivid.",
      "target": "His follower Zeno sharpened the challenge with paradoxes"
    },
    {
      "s": 4,
      "q": "How, according to Plato’s Parmenides, did Zeno defend Parmenides?",
      "options": [
        "By showing that the view that there are many things leads to worse absurdities",
        "By proving that the moon borrows its light from the sun",
        "By travelling to Athens to teach Socrates the poem",
        "By writing a second poem in Parmenides’ name"
      ],
      "e": "Zeno turned the tables on the pluralists.",
      "target": "those who say there are many things, he argues, land in absurdities worse than any they find in Parmenides"
    },
    {
      "s": 4,
      "q": "Why, in the Achilles, can the runner apparently never catch the tortoise?",
      "options": [
        "He must first reach where it was, and by then it has moved on, without end.",
        "The tortoise is secretly faster than Achilles.",
        "Achilles stops to rest at every point.",
        "The race track is infinitely long."
      ],
      "e": "Each time Achilles reaches the tortoise’s last position, it is a little further on.",
      "target": "the runner must always first reach the point where the one ahead started"
    },
    {
      "s": 4,
      "q": "How does Aristotle answer the paradox of the flying arrow?",
      "options": [
        "Time is not made of indivisible moments.",
        "Arrows are never really at rest.",
        "Motion is an illusion, as Zeno says.",
        "The arrow moves only between moments, never at one."
      ],
      "e": "The arrow paradox assumes time is composed of moments; Aristotle denies it.",
      "target": "by denying that time is made of indivisible moments"
    },
    {
      "s": 4,
      "q": "What does the theory of infinite series show about the Achilles?",
      "options": [
        "An infinite series of distances can add up to a finite distance.",
        "Achilles really never catches the tortoise.",
        "Space is made of indivisible points.",
        "Zeno’s premises are all true and his conclusion false."
      ],
      "e": "The shrinking distances have a finite sum; whether infinitely many tasks can be completed is a further question.",
      "target": "an infinite series of distances can have a finite sum"
    },
    {
      "s": 5,
      "q": "How do Heraclitus and Parmenides differ on change?",
      "options": [
        "Heraclitus makes change hold the world together; Parmenides argues real being cannot change.",
        "Both deny that anything really changes.",
        "Both say that change is the only reality.",
        "Parmenides makes change hold the world together; Heraclitus argues real being cannot change."
      ],
      "e": "They reject ordinary talk of change from opposite directions.",
      "target": "Heraclitus says the world holds together through change"
    },
    {
      "s": 5,
      "q": "How did the atomists try to save change?",
      "options": [
        "Tiny unchanging bits of being rearrange themselves in empty space.",
        "Each atom slowly turns into other stuff, as air thickens into water.",
        "They said that everything is fire.",
        "They said that being changes slowly, too slowly for anyone to notice."
      ],
      "e": "Each atom keeps Parmenides’ unchanging being; change becomes rearrangement.",
      "target": "The atomists said that tiny unchanging bits of being rearrange themselves in empty space."
    }
  ],
  "buddhism": [
    {
      "s": 0,
      "q": "Why did Siddhattha Gotama abandon severe fasting?",
      "options": [
        "He chose a middle way between indulgence and self-torture.",
        "He reached awakening by fasting.",
        "He decided that pleasure was the true path after all.",
        "He decided the body must be fed so that the soul could leave it."
      ],
      "e": "After nearly dying of fasting, he rejected both extremes.",
      "target": "choosing a middle way between indulgence and self-torture"
    },
    {
      "s": 0,
      "q": "To whom was the discourse on not-self traditionally given?",
      "options": [
        "Five former companions from his years of fasting",
        "A king of Varanasi",
        "The monks of a monastery he had founded",
        "The teachers he had studied meditation with"
      ],
      "e": "The Buddha’s first teachings at Isipatana were given to five companions.",
      "target": "According to tradition, the discourse on not-self that you will read was among the first, given to those same five."
    },
    {
      "s": 0,
      "q": "How were the Buddha’s teachings preserved before they were written down?",
      "options": [
        "They were memorized and recited orally.",
        "The Buddha wrote them on palm leaves.",
        "Students copied them into books as he spoke.",
        "Each monastery kept its own written copy."
      ],
      "e": "The Pali discourses were written down in Sri Lanka around the first century BCE.",
      "target": "His teachings were memorized, recited and passed down orally for centuries"
    },
    {
      "s": 0,
      "q": "What view of the self was the Buddha’s teaching aimed at?",
      "options": [
        "A permanent, unchanging true self, or atman",
        "The view that the gods give each person a self at birth",
        "The view that a person is a bundle of perceptions",
        "The view that the self is made of atoms"
      ],
      "e": "Upanishadic thought held that each person has a permanent atman.",
      "target": "each person has an atman, a true self: permanent, unchanging"
    },
    {
      "s": 1,
      "q": "What does dukkha cover?",
      "options": [
        "Every kind of unsatisfactoriness, from pain to the sense that nothing lasts",
        "Only physical pain",
        "Only the pain of illness and old age",
        "The punishment that comes from wrongs done in earlier lives, and nothing else"
      ],
      "e": "Dukkha is broader than the English word suffering.",
      "target": "covering every kind of unsatisfactoriness"
    },
    {
      "s": 1,
      "q": "According to the four noble truths, what is the origin of dukkha?",
      "options": [
        "Craving",
        "The gods",
        "Bad luck",
        "Having a body"
      ],
      "e": "The second truth identifies craving, the thirst for pleasure and existence, as the cause.",
      "target": "Dukkha has an origin: craving"
    },
    {
      "s": 1,
      "q": "Why do scholars compare the four noble truths to a doctor’s reasoning?",
      "options": [
        "They give the illness, its cause, its cure and the treatment.",
        "The Buddha trained as a doctor.",
        "They treat suffering as a disease of the body.",
        "They promise to cure bodily illness as well as suffering."
      ],
      "e": "The structure mirrors diagnosis, cause, prognosis and treatment.",
      "target": "here is the illness, here is its cause, it can be cured, and here is the treatment"
    },
    {
      "s": 1,
      "q": "What is the point of the parable of the poisoned arrow?",
      "options": [
        "Some questions do nothing to end suffering and can wait forever.",
        "The Buddha did not know the answers, so he set the questions aside.",
        "Before curing suffering you must learn exactly where it came from.",
        "Every question has an answer if you look hard enough."
      ],
      "e": "The wounded man dies before his idle questions are answered.",
      "target": "He will die before he finds out."
    },
    {
      "s": 2,
      "q": "What are the five khandhas?",
      "options": [
        "Form, feeling, perception, choices and consciousness",
        "Earth, water, air, fire and the space in which they move",
        "Five stages of meditation",
        "Body, mind, soul, will and memory"
      ],
      "e": "These five heaps are everything a person is made of.",
      "target": "The first is form: the physical body."
    },
    {
      "s": 2,
      "q": "Why go through the five heaps one by one?",
      "options": [
        "The list is meant to be complete, so a self should turn up in one of them.",
        "To show that some heaps are holy",
        "To find the heap a person should care for most",
        "To show that each heap is permanent, so that one of them could serve as a lasting self"
      ],
      "e": "If the self is anywhere, it should be in one of the heaps.",
      "target": "So if there is a self, it should turn up in one of them."
    },
    {
      "s": 3,
      "q": "What does the argument from control assume a self would be?",
      "options": [
        "Something under your control that never turns against you",
        "Something permanent",
        "Something that feels whatever happens to you",
        "Something you can always find and observe whenever you look inward at your mind"
      ],
      "e": "A self would be in charge; each aggregate fails that test.",
      "target": "something that is truly yours would be under your control and would never turn against you"
    },
    {
      "s": 3,
      "q": "Why is form not-self, according to the first argument?",
      "options": [
        "You cannot command your body to be as you wish.",
        "The body is impermanent.",
        "The body is the one thing outside the five heaps.",
        "The body is made by your parents, so it belongs to them more than to you."
      ],
      "e": "The body sickens and ages whatever you want, so it is not under your control.",
      "target": "If form were self, it would not lead to affliction, and you could command it"
    },
    {
      "s": 3,
      "q": "How does the Buddha’s line around control differ from Epictetus’?",
      "options": [
        "The Buddha places choices and consciousness outside it too.",
        "The Buddha places the body inside it.",
        "Both place everything outside it except the body.",
        "Epictetus places judgments outside it; the Buddha keeps them inside."
      ],
      "e": "Epictetus kept judgment and choice as our own; the Buddha’s list leaves nothing inside to be the controller.",
      "target": "The Buddha’s list puts choices and consciousness among the heaps that cannot be commanded."
    },
    {
      "s": 4,
      "q": "What assumption does the argument from impermanence rely on?",
      "options": [
        "A self would be permanent and a source of lasting satisfaction.",
        "A self would be under our control.",
        "A self would be what others see when they look at you.",
        "A self would have to be all five heaps taken together, never any single one of them."
      ],
      "e": "The aggregates are impermanent and unsatisfactory, so none can be the self.",
      "target": "a self, if there were one, would be permanent and a source of lasting satisfaction"
    },
    {
      "s": 4,
      "q": "What do the mendicants answer when asked whether form is permanent?",
      "options": [
        "Impermanent",
        "Permanent",
        "Neither",
        "Both"
      ],
      "e": "The dialogue secures agreement step by step.",
      "target": "Impermanent, the mendicants answer."
    },
    {
      "s": 4,
      "q": "What practice does the discourse recommend?",
      "options": [
        "Regarding every aggregate with the thought: this is not mine, I am not this, this is not my self",
        "Training each heap until it is under your control",
        "Praying to the atman",
        "Regarding one aggregate, consciousness, as the true self that the others belong to, and the rest as not-self"
      ],
      "e": "The conclusion is a way of seeing applied to all five heaps.",
      "target": "this is not mine, I am not this, this is not my self"
    },
    {
      "s": 4,
      "q": "What does the discourse itself claim about the self?",
      "options": [
        "That none of the five heaps is the self",
        "That no self exists anywhere",
        "That the self is the body",
        "That the self is all five heaps together"
      ],
      "e": "The discourse makes the narrower claim; later thinkers drew the stronger conclusion.",
      "target": "The discourse itself makes the narrower claim about each heap."
    },
    {
      "s": 4,
      "q": "What does Nagasena’s chariot comparison argue?",
      "options": [
        "A name refers to an arrangement of parts, with no extra thing beyond them.",
        "A person is the driver who controls the chariot of the body.",
        "Since the word chariot names nothing extra, the parts do not exist either.",
        "A chariot is something over and above its wheels, axle and frame."
      ],
      "e": "As “chariot” names wheels, axle and frame, a person’s name refers to the aggregates.",
      "target": "there is no extra thing, the chariot itself, beyond the parts"
    },
    {
      "s": 5,
      "q": "How does the Buddha’s question connect to Heraclitus and Parmenides?",
      "options": [
        "He turns their question about change and permanence inward, to the self.",
        "He agrees with Parmenides that nothing changes.",
        "He borrows their arguments from Greek travellers in India.",
        "He agrees with Heraclitus that a single logos orders everything that changes in the world."
      ],
      "e": "If every part of you changes, what is the you that persists?",
      "target": "The Buddha turns the same question inward"
    },
    {
      "s": 5,
      "q": "What did David Hume report finding when he looked inward?",
      "options": [
        "Only a bundle of perceptions, with no self beneath them",
        "A permanent soul",
        "A self that stays the same beneath every perception",
        "A self that thinks, and so certainly exists"
      ],
      "e": "Hume’s report invites comparison with the Buddha’s argument.",
      "target": "he found only a bundle of perceptions, with no self beneath them"
    }
  ],
  "atomists": [
    {
      "s": 0,
      "q": "What problem were the atomists answering?",
      "options": [
        "Parmenides’ argument that change and plurality are impossible",
        "Thales’ claim that everything is made of water",
        "The Buddha’s argument that none of the five heaps is self",
        "Heraclitus’ claim that you cannot step twice into the same river"
      ],
      "e": "They tried to keep the world of change without breaking Parmenides’ rules.",
      "target": "Parmenides had argued that what is cannot come from what is not"
    },
    {
      "s": 0,
      "q": "Who credited Leucippus with the theory of atoms?",
      "options": [
        "Aristotle and Theophrastus",
        "Epicurus and Lucretius",
        "Plato and Socrates",
        "Heraclitus and Parmenides"
      ],
      "e": "Epicurus even claimed Leucippus never existed; Aristotle and Theophrastus treated him as real.",
      "target": "Aristotle and his student Theophrastus treated him as real and credited him with the theory of atoms."
    },
    {
      "s": 0,
      "q": "Where did Democritus come from?",
      "options": [
        "Abdera, on the coast of Thrace",
        "Athens, the largest Greek city",
        "Miletus, the home of Thales",
        "Elea, the home of Parmenides"
      ],
      "e": "Abdera was also the home city of Protagoras.",
      "target": "His younger follower Democritus came from Abdera"
    },
    {
      "s": 0,
      "q": "Why is the theory usually credited to both Leucippus and Democritus?",
      "options": [
        "Later writers could no longer tell their ideas apart.",
        "They signed every one of their books together.",
        "Democritus insisted that the theory was his teacher’s.",
        "Aristotle refused to say which of them came first."
      ],
      "e": "Their works were gathered together and later writers could not separate them.",
      "target": "Later writers could no longer tell the two men’s ideas apart"
    },
    {
      "s": 1,
      "q": "Which premise of the Eleatic argument did Leucippus deny?",
      "options": [
        "That what is not cannot exist at all",
        "That motion needs a void to move into",
        "That empty space would be what is not",
        "That what truly is must be full and solid"
      ],
      "e": "He kept the first two premises and said the void is what is not, and exists all the same.",
      "target": "He denied the third premise."
    },
    {
      "s": 1,
      "q": "What did Leucippus accept from the Eleatics?",
      "options": [
        "That motion needs a void, and what truly is is full",
        "That nothing in the world ever really moves at all",
        "That there is only one thing, with no parts",
        "That the senses deceive us about everything"
      ],
      "e": "He kept as much of their reasoning as he could.",
      "target": "Leucippus accepted the first premise."
    },
    {
      "s": 1,
      "q": "What does the void make possible, on Leucippus’ view?",
      "options": [
        "Many full things, moving through empty space",
        "One motionless whole that fills all of space",
        "Things coming to be out of nothing at all",
        "Atoms slowly changing into one another"
      ],
      "e": "With a real void, plurality and motion are back.",
      "target": "Then there can be many full things, separated by emptiness and moving through it."
    },
    {
      "s": 1,
      "q": "What does the lesson point out about Leucippus’ method?",
      "options": [
        "He denied one premise and kept the rest.",
        "He rejected every step of the argument.",
        "He ignored the argument and trusted his senses.",
        "He appealed to the authority of the gods."
      ],
      "e": "A targeted denial keeps as much of the opponent’s reasoning as possible.",
      "target": "found the one premise he could deny and kept the rest"
    },
    {
      "s": 2,
      "q": "What does the Greek word atomos mean?",
      "options": [
        "Uncuttable",
        "Invisible",
        "Smallest",
        "Eternal"
      ],
      "e": "An atom is a piece of what is that cannot be split.",
      "target": "The Greek word atomos means uncuttable."
    },
    {
      "s": 2,
      "q": "Which features of Parmenides’ what-is does each atom have?",
      "options": [
        "It never comes to be or perishes, and cannot be split.",
        "It is the only thing there is, and fills all of space.",
        "It is alive and thinks, like the soul of the world.",
        "It turns into fire and back again in measures."
      ],
      "e": "Each atom is like a small Parmenidean One.",
      "target": "Each atom has the features Parmenides gave to what is"
    },
    {
      "s": 2,
      "q": "Which three differences does Aristotle name?",
      "options": [
        "Shape, order and position",
        "Colour, taste and smell",
        "Heat, cold and moisture",
        "Age, weight and speed"
      ],
      "e": "A and N differ in shape, AN and NA in order, M and W in position.",
      "target": "Aristotle names three: shape, order and position."
    },
    {
      "s": 2,
      "q": "On the atomists’ view, what is change?",
      "options": [
        "Atoms coming together and moving apart",
        "One element turning into another element",
        "Something coming to be out of nothing whatever",
        "An illusion with nothing real behind it"
      ],
      "e": "What truly is stays; arrangements come to be and perish.",
      "target": "Change is atoms coming together and moving apart."
    },
    {
      "s": 3,
      "q": "How do worlds form, on the atomists’ account?",
      "options": [
        "Atoms collide in a whirl, and like gathers with like.",
        "A god shapes them out of shapeless matter, like a potter.",
        "Mind sorts everything into its proper place.",
        "Love draws the four roots into a single sphere."
      ],
      "e": "The vortex sorts atoms by size and shape.",
      "target": "Ancient summaries of Leucippus describe a whirl."
    },
    {
      "s": 3,
      "q": "How many worlds are there, according to the atomists?",
      "options": [
        "Countless, forming and breaking up in the void",
        "Exactly one, which has always existed and always will",
        "Two, one visible and one invisible",
        "None; the world is only an appearance"
      ],
      "e": "Endless atoms in endless void make many worlds.",
      "target": "the atomists held that there are countless worlds"
    },
    {
      "s": 3,
      "q": "What did Aristotle complain the atomists left unexplained?",
      "options": [
        "Where motion itself comes from",
        "Why atoms have different shapes",
        "Why there are many worlds",
        "How the senses report colours"
      ],
      "e": "Aristotle says they left the source of motion unexplained.",
      "target": "Aristotle complained that the atomists never said where motion itself comes from."
    },
    {
      "s": 3,
      "q": "What does Leucippus’ surviving sentence say?",
      "options": [
        "Nothing happens at random; all happens by necessity.",
        "Everything that happens, happens by pure chance.",
        "Mind is the cause of order in all things.",
        "The gods decide everything that happens."
      ],
      "e": "The reason is mechanical: earlier collisions.",
      "target": "nothing happens at random; everything happens for a reason and by necessity"
    },
    {
      "s": 4,
      "q": "What does Democritus mean by saying sweet exists by convention?",
      "options": [
        "Sweetness is how atoms affect us; in reality there are atoms and void.",
        "People in each city vote on which foods should count as sweet.",
        "Sweetness is a law that each city makes and can change when it likes.",
        "Honey contains special atoms that are themselves sweet."
      ],
      "e": "The atoms stay the same; what varies is how they affect us.",
      "target": "Democritus meant that tastes and colours are how atoms affect creatures like us."
    },
    {
      "s": 4,
      "q": "Why does honey taste bitter to someone with jaundice?",
      "options": [
        "Their way of being affected changes; the honey stays the same.",
        "The illness changes the shape of the honey’s atoms.",
        "Bitterness is the honey’s true taste, hidden from others.",
        "The tongue of a sick person can no longer taste anything at all."
      ],
      "e": "That variation is Democritus’ reason for calling qualities conventional.",
      "target": "What changes is our way of being affected; the atoms in the honey stay the same."
    },
    {
      "s": 4,
      "q": "What problem did Democritus see in his own theory?",
      "options": [
        "The evidence for atoms comes through the senses his theory distrusts.",
        "Atoms are too large to explain colours and tastes.",
        "There is no room for a void in a full world.",
        "Conventions about taste differ from one city to the next."
      ],
      "e": "The senses answer back: our overthrow is your own fall.",
      "target": "All our evidence about atoms comes through the senses"
    },
    {
      "s": 5,
      "q": "What did Democritus praise as the aim of a good life?",
      "options": [
        "Euthumia, a calm and cheerful state of mind",
        "Glory won in war and remembered long after death",
        "Wealth, and as many pleasures as a person can get",
        "Perfect knowledge of the gods and the heavens"
      ],
      "e": "It comes from moderation and wanting what you can have.",
      "target": "He praised euthumia, a word usually translated as cheerfulness"
    }
  ],
  "sophists": [
    {
      "s": 0,
      "q": "Why was there demand for teachers of speaking in fifth-century Athens?",
      "options": [
        "Citizens spoke in the assembly and argued their own cases.",
        "Only trained speakers were allowed to vote in the assembly.",
        "The city paid large prizes for the best festival speeches.",
        "Laws had to be read aloud by a trained speaker."
      ],
      "e": "In a democracy, skill in speaking could win power or protect property and life.",
      "target": "A man who could speak well could win power"
    },
    {
      "s": 0,
      "q": "What did Protagoras promise his students would learn?",
      "options": [
        "Good judgement in private and public affairs",
        "Calculation, astronomy, geometry and music",
        "The rituals needed to become a priest",
        "The hidden teachings of the mystery cults"
      ],
      "e": "He contrasts himself with Sophists who drag students back into the arts.",
      "target": "Plato’s Protagoras shows him explaining what a student will learn."
    },
    {
      "s": 0,
      "q": "What did the word sophistēs first mean?",
      "options": [
        "An expert or a wise man",
        "A liar paid to deceive",
        "A lawyer who argues cases",
        "A student of Socrates"
      ],
      "e": "The negative meaning came later, largely through Plato.",
      "target": "The Greek word sophistēs first meant an expert or a wise man."
    },
    {
      "s": 0,
      "q": "Why do we know the Sophists mostly through Plato?",
      "options": [
        "Their own books are almost all lost.",
        "They never wrote anything down at all.",
        "Plato was one of their paid students.",
        "Athens burned every copy of their books."
      ],
      "e": "Plato’s portrait made ‘sophist’ an insult, which is one reason to read it with care.",
      "target": "Their own books are almost all lost, so we know them mostly through others, above all Plato."
    },
    {
      "s": 1,
      "q": "On the reading Plato gives, what does ‘a human being is the measure of all things’ mean?",
      "options": [
        "Whatever appears to someone is so, for them.",
        "Human beings matter more than anything else.",
        "Everything should be measured in human units.",
        "Only the wise can judge what is really true."
      ],
      "e": "The wind is cold for me and warm for you, and neither of us is wrong.",
      "target": "Whatever appears to someone is so, for them."
    },
    {
      "s": 1,
      "q": "In the wind example, who is right about the wind?",
      "options": [
        "Each person, about how it is for them",
        "Only the person who feels it as cold",
        "Nobody, since the senses always deceive",
        "Whoever measures it with an instrument"
      ],
      "e": "On this view there is no further fact about the wind in itself.",
      "target": "neither of us is wrong"
    },
    {
      "s": 1,
      "q": "Which reading of Protagoras does Plato attack?",
      "options": [
        "The widest: every belief of every person",
        "The narrowest: perceptions of hot and cold",
        "A reading about each city’s own laws",
        "A reading about human beings in general"
      ],
      "e": "Protagoras may have meant something narrower; Plato attacks the widest version.",
      "target": "Plato reads it in the widest way"
    },
    {
      "s": 1,
      "q": "What did Protagoras say about the gods?",
      "options": [
        "He could not know whether they exist or what they are like.",
        "They certainly exist, and they rule every human life.",
        "They were invented by rulers to frighten their subjects.",
        "They are made of fine atoms, like everything else."
      ],
      "e": "The subject is obscure and human life is short.",
      "target": "he could not know whether the gods exist or what they are like"
    },
    {
      "s": 2,
      "q": "What is the point of Socrates’ joke about pigs and baboons?",
      "options": [
        "If every perception is true, why pay Protagoras?",
        "Animals cannot perceive anything at all.",
        "Protagoras had insulted the animals of the city.",
        "Only human beings have souls that can know."
      ],
      "e": "The doctrine seems to leave no room for Protagoras’ expertise.",
      "target": "why should Protagoras be paid as a teacher?"
    },
    {
      "s": 2,
      "q": "How does the self-refutation argument work?",
      "options": [
        "Many think Protagoras is wrong, and his doctrine makes that true for them.",
        "Protagoras admits that he invented the doctrine to earn his fees.",
        "Perception sometimes deceives us, as it does in dreams and madness.",
        "The gods themselves disagree with what Protagoras has written in his book."
      ],
      "e": "His doctrine grants the truth of his opponents’ belief.",
      "target": "it turns Protagoras’ claim against itself"
    },
    {
      "s": 2,
      "q": "Why do some scholars think the self-refutation argument is weaker than it looks?",
      "options": [
        "‘Wrong, for them’ may not contradict ‘right, for him’.",
        "Nobody in Athens actually disagreed with Protagoras.",
        "Protagoras never wrote the sentence Plato quotes.",
        "Socrates made a mistake in his arithmetic."
      ],
      "e": "Others, notably Myles Burnyeat, argue that it still succeeds.",
      "target": "Some scholars think it is weaker against someone who adds ‘for them’ every time"
    },
    {
      "s": 2,
      "q": "In the imagined reply, what does a wise teacher do, according to Protagoras?",
      "options": [
        "Changes worse appearances into better ones",
        "Replaces every false belief with a true one",
        "Shows that all beliefs are equally false",
        "Teaches people to ignore their senses"
      ],
      "e": "He judges beliefs by whether they are better for the person who holds them.",
      "target": "Plato has an imagined Protagoras reply with a different idea of what a teacher is for."
    },
    {
      "s": 3,
      "q": "What do the Greek words nomos and phusis mean?",
      "options": [
        "Law or custom, and nature",
        "Thought and the body",
        "Fire and running water",
        "Speech and silence"
      ],
      "e": "The contrast was central to the Sophists’ age.",
      "target": "Nomos means law, custom or convention"
    },
    {
      "s": 3,
      "q": "What does Herodotus’ story about the Persian king show?",
      "options": [
        "Each people is horrified by the other’s funeral customs.",
        "Persians and Greeks had exactly the same funeral customs.",
        "The Indian people burned their dead, as the Greeks did.",
        "Funeral customs never change from one century to another."
      ],
      "e": "If justice varies the same way, is it only custom?",
      "target": "Each was horrified."
    },
    {
      "s": 3,
      "q": "What does Callicles claim in Plato’s Gorgias?",
      "options": [
        "By nature, justice is the stronger having more.",
        "Justice is giving each person what is owed.",
        "The laws of Athens were given by the gods.",
        "Nature teaches that all people are equal."
      ],
      "e": "He says laws are a device the weak majority invented to restrain the strong.",
      "target": "Laws are a device the weak majority invented to restrain the strong"
    },
    {
      "s": 3,
      "q": "What did Antiphon write about the laws and witnesses?",
      "options": [
        "Respect the laws before witnesses, and follow nature when alone.",
        "Obey the laws always, whatever it may cost you in the end.",
        "Break the laws in public and keep them in private.",
        "Leave the city behind and live by nature alone."
      ],
      "e": "The thought anticipates the ring of Gyges in the Republic.",
      "target": "a person does best to respect the laws when there are witnesses and to follow nature when alone"
    },
    {
      "s": 4,
      "q": "Why does Socrates doubt that goodness can be taught?",
      "options": [
        "Anyone may advise the assembly, and great men fail to teach their sons.",
        "Goodness is fixed at birth, and nothing a teacher does can change it.",
        "Nobody in Athens is good, so there is nobody to learn goodness from.",
        "Teachers of goodness charge too much for most Athenians to pay."
      ],
      "e": "Pericles’ sons are his example.",
      "target": "Socrates asks how goodness can be taught"
    },
    {
      "s": 4,
      "q": "In Protagoras’ story, what did Zeus send to all human beings?",
      "options": [
        "Reverence and justice",
        "Fire and the arts",
        "Wealth and power",
        "Speech and writing"
      ],
      "e": "Cities cannot exist if only a few share in these virtues.",
      "target": "So Zeus sent Hermes with two more gifts."
    },
    {
      "s": 5,
      "q": "What distinction does Socrates draw in the Gorgias?",
      "options": [
        "Persuasion that gives knowledge, and persuasion that gives belief",
        "Speeches given in the courts, and speeches given in the assembly",
        "Speech in the Greek language, and speech in foreign languages",
        "Speeches written in advance, and speeches made up on the spot"
      ],
      "e": "Gorgias agrees that rhetoric in court gives only belief.",
      "target": "Socrates asks what kind of persuasion this is."
    },
    {
      "s": 5,
      "q": "Why did many Athenians confuse Socrates with the Sophists?",
      "options": [
        "He argued in public, and The Clouds mocked him as one.",
        "He charged high fees to the sons of the rich.",
        "He came from Abdera, like Protagoras and Democritus.",
        "He wrote handbooks on how to win cases in court."
      ],
      "e": "Socrates took no fees and claimed to know nothing.",
      "target": "Many Athenians could not tell Socrates from these teachers."
    }
  ],
  "socrates": [
    {
      "s": 0,
      "q": "Why is Euthyphro at the court of the king archon?",
      "options": [
        "He is prosecuting his own father for murder.",
        "He has come to defend Socrates against Meletus.",
        "He has been charged with impiety himself.",
        "He is suing a labourer who killed one of his slaves."
      ],
      "e": "Euthyphro has come to bring a charge against his father over the labourer’s death.",
      "target": "He is prosecuting his father for murder."
    },
    {
      "s": 0,
      "q": "How did the labourer in Euthyphro’s case die?",
      "options": [
        "Of cold and hunger after being tied up in a ditch",
        "In a fight with Euthyphro’s father over a slave",
        "From a sickness he caught on the voyage to Athens",
        "At the hands of the slave he had attacked"
      ],
      "e": "The father bound him and waited for advice from Athens; the man died in the meantime.",
      "target": "While he waited, the labourer died of cold and hunger."
    },
    {
      "s": 0,
      "q": "Why does Socrates want to learn what piety is from Euthyphro?",
      "options": [
        "He faces a charge of impiety and could use the knowledge in his defence.",
        "He wants to train as a priest and needs to know the rites properly.",
        "He hopes to prosecute Euthyphro’s father himself.",
        "He suspects Euthyphro is lying and wants to expose him in court."
      ],
      "e": "Socrates frames his questions as a request for help with his own trial.",
      "target": "If Euthyphro really knows what piety is, he can teach Socrates, and Socrates can use that knowledge in his own defence."
    },
    {
      "s": 1,
      "q": "What is the Socratic problem?",
      "options": [
        "Telling the historical Socrates apart from the portraits others wrote",
        "The question of why the Athenian jury convicted Socrates",
        "The puzzle of what the Delphic oracle meant about him",
        "Whether Socrates’ method of questioning can ever reach a definition"
      ],
      "e": "Socrates wrote nothing, and Plato, Xenophon and Aristophanes portray him differently.",
      "target": "Scholars call the puzzle of separating the two the Socratic problem."
    },
    {
      "s": 1,
      "q": "What did Socrates conclude after testing the Delphic oracle’s answer?",
      "options": [
        "He was wiser only in not thinking he knew what he did not know.",
        "The oracle had made a mistake about him.",
        "He was the wisest man in Athens, as the oracle said.",
        "He was wiser than the politicians because he knew more about virtue than they did."
      ],
      "e": "His one advantage over others was awareness of his own ignorance.",
      "target": "he did not think he knew what he did not know"
    },
    {
      "s": 1,
      "q": "Why is the setting of the Euthyphro ironic?",
      "options": [
        "The man accused of impiety asks what piety is, and the expert cannot say.",
        "Euthyphro is secretly one of Socrates’ accusers.",
        "The dialogue takes place inside a temple.",
        "Socrates, the defendant, teaches the prosecutor how to win a case for murder."
      ],
      "e": "Plato sets the dialogue just before the trial so readers feel the contrast.",
      "target": "The man accused of impiety is the one asking what piety is, and the man sure he knows cannot say."
    },
    {
      "s": 2,
      "q": "What does the elenchus try to show?",
      "options": [
        "That a person’s beliefs, taken together, contradict their definition",
        "That the person is lying about what they believe",
        "That the definition is the one most people accept",
        "That the person’s definition is false and Socrates’ own definition is true"
      ],
      "e": "Socrates secures agreement to further claims and shows they conflict with the definition.",
      "target": "Finally he shows that those claims, taken together, contradict the definition."
    },
    {
      "s": 2,
      "q": "A contradiction appears in someone’s beliefs. What does that alone establish?",
      "options": [
        "At least one of the beliefs is false, without saying which.",
        "The definition is false, since it was the first thing the person claimed.",
        "The person is ignorant of everything.",
        "The belief added most recently is the false one."
      ],
      "e": "A contradiction shows the beliefs cannot all be true together; which to give up is a further question.",
      "target": "It does not by itself show which belief is false."
    },
    {
      "s": 2,
      "q": "What kind of definition does Socrates want?",
      "options": [
        "The single feature that makes every pious act pious",
        "A list of the best-known pious acts",
        "The meaning that most Athenians give the word when they use it in court",
        "A rule for what to do at each religious festival"
      ],
      "e": "He wants the eidos, the form or character all pious acts share.",
      "target": "He wants the single feature that all pious actions share and that makes each of them pious."
    },
    {
      "s": 3,
      "q": "What is Socrates’ objection to “Piety is doing as I am doing”?",
      "options": [
        "It gives an example, and Socrates wants a definition.",
        "It is false, since prosecuting your own father is plainly an impious act.",
        "It is too short to count as a definition.",
        "It is circular, because it uses the word it defines."
      ],
      "e": "Socrates never calls it false; he needs what all pious acts have in common.",
      "target": "He says it is an example."
    },
    {
      "s": 3,
      "q": "Why does “piety is what is dear to the gods” fail?",
      "options": [
        "The gods quarrel, so one act could be both pious and impious.",
        "The gods love nothing that humans do.",
        "Nobody can know what the gods love, so the definition could never be applied.",
        "It only gives one example of piety."
      ],
      "e": "If gods disagree about right and wrong, the definition makes the same act both pious and impious.",
      "target": "So the same act could be loved by one god and hated by another, and would be both pious and impious."
    },
    {
      "s": 3,
      "q": "State the Euthyphro dilemma.",
      "options": [
        "Is the pious loved by the gods because it is pious, or pious because they love it?",
        "Should a son prosecute his father, or protect him?",
        "Are there many gods or only one?",
        "Is piety one part of justice, or is justice only one part of a wider piety towards the gods?"
      ],
      "e": "The dilemma asks which comes first, the piety or the gods’ love.",
      "target": "Is the pious loved by the gods because it is pious, or is it pious because the gods love it?"
    },
    {
      "s": 3,
      "q": "Euthyphro says the gods love the pious because it is pious. Why does that sink his definition?",
      "options": [
        "Then the gods’ love responds to piety and leaves piety itself unexplained.",
        "Then the gods have no reason to love anything at all.",
        "Then piety becomes whatever humans decide it is.",
        "Then the gods would have to love impious acts as much as pious ones, which is absurd."
      ],
      "e": "The gods’ love becomes something that happens to pious things, leaving the nature of piety unexplained.",
      "target": "Euthyphro has named something that happens to pious things without saying what piety is"
    },
    {
      "s": 3,
      "q": "Where is the Euthyphro dilemma still used today?",
      "options": [
        "Against theories that ground morality in what a god commands",
        "In debates about the procedures of law courts",
        "In arguments about how large juries should be",
        "In arguments about whether children should report their parents’ crimes to the courts"
      ],
      "e": "The same structure asks whether God commands things because they are right or they are right because God commands them.",
      "target": "they apply it to any theory that grounds morality in what a god commands"
    },
    {
      "s": 3,
      "q": "What goes wrong with defining piety as knowing how to pray and sacrifice?",
      "options": [
        "It circles back to what pleases the gods, already rejected.",
        "Sacrifice was illegal in Athens at the time.",
        "Socrates did not believe in prayer.",
        "It describes what priests do, and most pious people are not priests at all."
      ],
      "e": "If the gods gain only gratification from the trade, piety is again what the gods love.",
      "target": "The answer has circled back to what the gods love, the definition already rejected."
    },
    {
      "s": 3,
      "q": "Why does Socrates compare Euthyphro’s answers to the statues of Daedalus?",
      "options": [
        "His definitions will not stay where he puts them.",
        "They are beautiful to look at but have no life in them.",
        "Daedalus was Euthyphro’s ancestor.",
        "They are copies of what others have said before him."
      ],
      "e": "Daedalus’ statues were said to move; Euthyphro’s answers keep walking away.",
      "target": "Euthyphro complains that their arguments keep walking away from him"
    },
    {
      "s": 4,
      "q": "What is aporia?",
      "options": [
        "Being at a loss, with no way through a problem",
        "A proof that a definition is correct",
        "A prayer asking the gods for wisdom",
        "The method of question and answer by which Socrates tests a definition"
      ],
      "e": "The dialogue ends without a definition, a typical Socratic aporia.",
      "target": "Scholars call this kind of ending aporia, a state of being at a loss, with no way through."
    },
    {
      "s": 4,
      "q": "What has Euthyphro gained by the end, on a sympathetic reading?",
      "options": [
        "He has lost a false confidence.",
        "He has found the definition of piety.",
        "He has won his case against his father.",
        "He has learned that piety cannot be defined."
      ],
      "e": "Losing false confidence is the first step toward real knowledge.",
      "target": "He has lost a false confidence, which is the first step toward real knowledge."
    },
    {
      "s": 4,
      "q": "Which claim about the examined life is attributed to Socrates?",
      "options": [
        "An unexamined life is not worth living.",
        "Only philosophers need to examine their lives.",
        "Examination makes people unhappy.",
        "A life becomes worth living once its questions have been answered."
      ],
      "e": "Socrates held that examination is what makes a life worth living.",
      "target": "Socrates held that an unexamined life is not worth living"
    },
    {
      "s": 4,
      "q": "Which question does Plato take up in the Republic?",
      "options": [
        "What justice is, and why anyone should care about it",
        "Whether Socrates was guilty as charged",
        "How to measure the movements of the stars",
        "What piety is, since the Euthyphro left it open"
      ],
      "e": "Plato carries the Socratic search for definitions into a full account of justice.",
      "target": "what is justice, and why should anyone care about it?"
    }
  ],
  "justice": [
    {
      "s": 0,
      "q": "What counterexample does Socrates give to Cephalus’ definition of justice?",
      "options": [
        "Returning a borrowed weapon to a friend who has gone mad",
        "Lying to an enemy to win a war for your city",
        "Refusing to pay taxes to a tyrant who has seized power",
        "Paying a debt to a moneylender who has cheated others"
      ],
      "e": "Paying back what you owe would require handing the weapon over, and nobody calls that just.",
      "target": "Suppose a friend lends you a weapon and later asks for it back after he has gone mad."
    },
    {
      "s": 0,
      "q": "What does Thrasymachus claim justice is?",
      "options": [
        "The advantage of the stronger",
        "Helping friends and harming enemies",
        "Telling the truth and paying your debts",
        "A compromise the weak agree to among themselves"
      ],
      "e": "Rulers write laws that serve themselves and call obedience justice.",
      "target": "Justice, he says, is simply the advantage of the stronger."
    },
    {
      "s": 0,
      "q": "How does Book I end?",
      "options": [
        "Thrasymachus falls silent, but nobody thinks the question is settled.",
        "Thrasymachus comes round to Socrates’ view and praises justice.",
        "They all agree to accept Cephalus’ definition after all.",
        "Socrates gives his own definition, and the others accept it."
      ],
      "e": "Socrates wins the exchange without answering the underlying question, which is why Book II restarts it.",
      "target": "nobody, Socrates included, thinks the question has really been answered"
    },
    {
      "s": 1,
      "q": "What does the ring of Gyges allow its wearer to do?",
      "options": [
        "Become invisible",
        "Read other people’s thoughts",
        "Live for ever",
        "Command the obedience of others"
      ],
      "e": "Invisibility removes any chance of being caught, which is the point of the story.",
      "target": "makes its wearer invisible when the setting is turned"
    },
    {
      "s": 1,
      "q": "What is Glaucon’s point in telling the story of Gyges?",
      "options": [
        "Given the chance to act unseen, a just person would act like an unjust one.",
        "Shepherds should never be allowed to become kings.",
        "Power always goes to those who are willing to lie.",
        "Only a person of good character can resist the temptations of power."
      ],
      "e": "If fear of being caught is all that keeps people just, invisibility would erase the difference.",
      "target": "Give a just person and an unjust person each such a ring, he says, and they would end up behaving the same way."
    },
    {
      "s": 1,
      "q": "On Glaucon’s account, where does justice come from?",
      "options": [
        "A compromise the weak agree to so they will not be wronged",
        "A gift the gods gave to human beings",
        "The natural kindness people feel for one another",
        "Laws the strong write to serve their own advantage"
      ],
      "e": "Since suffering wrong is worse than the gain from doing it, people agree to laws.",
      "target": "Justice is a compromise that the weak agree to"
    },
    {
      "s": 1,
      "q": "What must Socrates prove to meet Glaucon’s challenge?",
      "options": [
        "That justice is good for its own sake, apart from rewards and reputation",
        "That just people are always rewarded in the end",
        "That the unjust are always caught and punished",
        "That most people would choose to stay just even if they had the ring"
      ],
      "e": "Glaucon strips away reputation and reward so only justice itself is left to compare.",
      "target": "Socrates must prove that justice is good for its own sake, apart from any reward or reputation it brings."
    },
    {
      "s": 2,
      "q": "Why does Socrates look for justice in a city first?",
      "options": [
        "A city is bigger, so justice should be easier to see there.",
        "Only cities, and not individual people, can be just.",
        "Justice in a person is a matter of obeying the city’s laws.",
        "Glaucon asked about cities, so the city has to be the subject."
      ],
      "e": "It is like reading large letters before small ones.",
      "target": "as you would read large letters before small ones"
    },
    {
      "s": 2,
      "q": "When is the ideal city just?",
      "options": [
        "When each class does its own work and none takes over another’s",
        "When everyone shares in all the work equally",
        "When the producers rule, since they are the majority",
        "When the guardians are wise, whatever the other classes do"
      ],
      "e": "Producers, auxiliaries and guardians each keep to their own task.",
      "target": "The city is just when each class does its own work and none takes over another’s."
    },
    {
      "s": 2,
      "q": "What principle drives the argument that the soul has parts?",
      "options": [
        "The same thing cannot do or undergo opposites in the same respect at the same time.",
        "Every soul resembles the city it lives in.",
        "Desires are always irrational and must be suppressed.",
        "Whatever changes must have parts, since part of it stays the same while the rest changes."
      ],
      "e": "If one person both wants and refuses the same drink, two different sources must be at work.",
      "target": "the same thing cannot do or undergo opposite things in the same respect at the same time"
    },
    {
      "s": 2,
      "q": "A thirsty person refuses unsafe water. Which two parts of the soul are in conflict?",
      "options": [
        "Appetite and reason",
        "Spirit and appetite",
        "Reason and spirit",
        "Appetite and moderation"
      ],
      "e": "Appetite wants the drink; reason holds back because the water is unsafe.",
      "target": "there must be two sources: appetite, which wants the drink, and reason, which holds back"
    },
    {
      "s": 2,
      "q": "What does the story of Leontius show?",
      "options": [
        "Anger can turn against desire, so spirit is separate from appetite.",
        "Curiosity about death is a kind of virtue.",
        "Reason always defeats appetite in the end.",
        "Anger is a kind of appetite, since both are strong feelings."
      ],
      "e": "Leontius is angry with his own desire to look, so the anger cannot come from appetite.",
      "target": "His anger is aimed at his own desire, so it cannot be part of appetite."
    },
    {
      "s": 3,
      "q": "When is a soul just, according to Book IV?",
      "options": [
        "When reason rules, spirit supports it, and appetite keeps its place",
        "When appetite has been removed from the soul completely",
        "When all three parts take turns ruling the soul",
        "When spirit rules, and reason and appetite both obey it"
      ],
      "e": "Justice in the soul mirrors justice in the city: each part does its own work.",
      "target": "reason rules, because it can see what is good for the whole person; spirit backs reason up; and appetite, the largest part, is kept in its place"
    },
    {
      "s": 3,
      "q": "Which virtue belongs to the spirited part?",
      "options": [
        "Courage",
        "Wisdom",
        "Moderation",
        "Justice"
      ],
      "e": "Wisdom belongs to reason and moderation to the agreement of all three parts.",
      "target": "Wisdom belongs to reason, courage to spirit"
    },
    {
      "s": 3,
      "q": "Why does Socrates compare justice to health?",
      "options": [
        "Both are a natural order of parts, and their absence ruins a life.",
        "Just people tend to live longer and fall ill less often.",
        "Doctors were the first judges in Greek cities.",
        "Both can be bought by anyone who has enough money to pay for them."
      ],
      "e": "An unjust soul is like a diseased body, its parts at war.",
      "target": "A body is healthy when its parts stand in their natural order, and sick when that order is overturned."
    },
    {
      "s": 3,
      "q": "What does the portrait of the tyrant in Book IX show?",
      "options": [
        "The most unjust person lives in fear as a slave to his cravings.",
        "Tyrants are usually just, despite their reputation.",
        "Power makes people wise, whatever their character.",
        "The tyrant is happy, but only because nobody can punish him."
      ],
      "e": "The man who has everything he wants is ruled by appetite, the opposite of a well-ordered soul.",
      "target": "who has everything he wants and lives in fear, surrounded by flatterers, a slave to his own cravings"
    },
    {
      "s": 4,
      "q": "Why does Plato give his opponents such strong arguments?",
      "options": [
        "A defence of justice is only as good as the attack it survives.",
        "He secretly agreed with Thrasymachus.",
        "Athenian law required both sides of a case to be heard.",
        "He wanted the dialogue to end without a conclusion, as the Euthyphro does."
      ],
      "e": "Answering the strongest version of the challenge is what makes the defence worth having.",
      "target": "A defence of justice is only as good as the attack it survives."
    },
    {
      "s": 4,
      "q": "What gap did David Sachs point out?",
      "options": [
        "Inner order of the soul might not guarantee ordinary just behaviour.",
        "Plato never gives any definition of justice.",
        "The ideal city has too many classes to be stable.",
        "Glaucon’s ring could never exist, so his challenge is unfair to Socrates."
      ],
      "e": "Glaucon asked about not stealing or lying; Socrates answered with inner harmony.",
      "target": "why should someone with an ordered soul never steal or betray?"
    },
    {
      "s": 4,
      "q": "How do defenders of Plato reply to Sachs?",
      "options": [
        "A person ruled by reason would have no motive for most ordinary crimes.",
        "Sachs misread the Greek word for justice.",
        "Ordinary just behaviour does not matter to Plato.",
        "Plato meant the Republic as a story, so a gap in the argument does no harm."
      ],
      "e": "Greed and ambition drive most crimes, and a reason-ruled soul keeps them in check.",
      "target": "Defenders reply that a person ruled by reason would have no motive for most ordinary crimes"
    },
    {
      "s": 4,
      "q": "What did answering a question about how to live lead Plato to offer?",
      "options": [
        "Theories of the mind, the state and knowledge",
        "A new religion to replace the gods of Athens",
        "A history of the war between Athens and Sparta",
        "A list of laws for Athens to adopt"
      ],
      "e": "The Republic grows from ethics into psychology, politics and epistemology.",
      "target": "he found himself offering a theory of the mind, a theory of the state and, in the books that follow, a theory of knowledge"
    }
  ],
  "cave": [
    {
      "s": 0,
      "q": "What do the prisoners in the cave see?",
      "options": [
        "Shadows of carried objects cast on the wall in front of them",
        "The fire burning behind them",
        "The sun reflected in water",
        "The objects themselves, carried past in front of them"
      ],
      "e": "Chained facing the wall, they see only shadows of things carried along the low wall behind them.",
      "target": "The prisoners see only the shadows these things cast on the wall in front of them."
    },
    {
      "s": 0,
      "q": "What earns a prisoner honour inside the cave?",
      "options": [
        "Predicting which shadow will come next",
        "Escaping the chains and climbing out",
        "Carving the best statues for others to carry",
        "Persuading the others to stay in their chains"
      ],
      "e": "In a world of shadows, expertise means skill at forecasting shadows.",
      "target": "give prizes to whoever is best at predicting which shadow will come next"
    },
    {
      "s": 0,
      "q": "When the freed prisoner is first turned toward the fire, what does he think?",
      "options": [
        "The shadows he knew were clearer than the real objects.",
        "He has finally found the truth.",
        "He is glad to be free and wants to climb higher at once.",
        "The objects are real and the shadows were only their images."
      ],
      "e": "Pain and confusion make the familiar shadows seem more real than what produces them.",
      "target": "he thinks the shadows he knew were clearer"
    },
    {
      "s": 0,
      "q": "What is the last thing the freed prisoner learns to look at?",
      "options": [
        "The sun",
        "The fire in the cave",
        "His own reflection",
        "The stars at night"
      ],
      "e": "His eyes adjust in stages, ending with the sun, which governs everything visible.",
      "target": "and finally at the sun"
    },
    {
      "s": 1,
      "q": "What is a Form, in Plato’s theory?",
      "options": [
        "The single unchanging thing that many examples share, grasped by thought",
        "A physical shape that can be measured",
        "The appearance of something from a given angle",
        "An idea in a person’s mind, built up from the many examples they have seen"
      ],
      "e": "Beauty itself is what all beautiful things participate in.",
      "target": "They are unchanging and perfect, and they can only be grasped by thought."
    },
    {
      "s": 1,
      "q": "How does the theory of Forms connect to the Euthyphro?",
      "options": [
        "Socrates’ request for what all pious acts share was a request for a Form.",
        "Euthyphro is the first to state the theory of Forms.",
        "The Euthyphro rejects the Forms entirely.",
        "The Euthyphro shows that piety has no Form, since it could not be defined."
      ],
      "e": "The Socratic search for definitions becomes a claim about what exists.",
      "target": "he was asking about what Plato now calls a Form"
    },
    {
      "s": 1,
      "q": "In Book V, what are knowledge and opinion about?",
      "options": [
        "Knowledge is of what fully is; opinion is of the changing world of the senses.",
        "Both are about the same things, held with different degrees of confidence.",
        "Knowledge is of the senses; opinion is of the Forms.",
        "Knowledge is opinion that has been tested and found true."
      ],
      "e": "Plato ties the difference between knowledge and opinion to a difference in their objects.",
      "target": "Opinion deals with the changing, uncertain world the senses report."
    },
    {
      "s": 1,
      "q": "Why does Socrates compare the lover of sights who denies beauty itself to a dreamer?",
      "options": [
        "He takes a likeness for the thing it resembles.",
        "He sleeps through the day and misses the sights.",
        "He cannot remember what he saw.",
        "He enjoys beautiful things without being able to describe them."
      ],
      "e": "A dreamer mistakes images for reality, as the lover of sights mistakes beautiful things for beauty.",
      "target": "taking a likeness for the thing it resembles"
    },
    {
      "s": 2,
      "q": "What point does Socrates make with equal sticks in the Phaedo?",
      "options": [
        "Sticks can look both equal and unequal; equality itself never is unequal.",
        "Sticks are never really equal, so we have no idea of equality.",
        "Equality can be seen with the eyes if you measure carefully.",
        "Equality is only a name for sticks that happen to match."
      ],
      "e": "Since physical equals fall short, our judgment must rely on a standard we never saw.",
      "target": "Equality itself is never unequal."
    },
    {
      "s": 2,
      "q": "What does “compresence of opposites” mean?",
      "options": [
        "Sensible things combine a quality with its opposite.",
        "Opposites can never exist together in one thing.",
        "Every Form has an opposite Form.",
        "Forms and sensible things are present in the same place."
      ],
      "e": "A beautiful thing also appears ugly in some respect; a double is also a half.",
      "target": "sensible things combine a quality with its opposite"
    },
    {
      "s": 2,
      "q": "Why does noticing that examples fall short support the Forms?",
      "options": [
        "It shows we already grasp the standard they fall short of.",
        "It proves the senses are always wrong.",
        "It shows that beauty is a matter of opinion.",
        "It shows that perfect examples must exist somewhere in the world."
      ],
      "e": "To see that something falls short, you need some grasp of what it falls short of.",
      "target": "our minds already have some grasp of the standard they fall short of"
    },
    {
      "s": 2,
      "q": "A melody lovely at a wedding is grotesque at a funeral. What does this example illustrate?",
      "options": [
        "A beautiful thing can also appear ugly.",
        "Music has no beauty of its own.",
        "Weddings are happier occasions than funerals.",
        "Beauty depends entirely on the listener’s mood."
      ],
      "e": "Context shows that the melody does not have beauty purely and always.",
      "target": "a melody that is lovely at a wedding is grotesque at a funeral"
    },
    {
      "s": 3,
      "q": "In the sun analogy, what does the Form of the good do for the Forms?",
      "options": [
        "Makes them knowable and is the source of their being",
        "Makes them visible to the eyes",
        "Makes them depend on the minds that know them",
        "Copies them into the world of the senses"
      ],
      "e": "As the sun gives light and growth, the good gives knowability and being.",
      "target": "it makes them knowable, and it is the source of their being"
    },
    {
      "s": 3,
      "q": "On a common reading of the divided line, what sits just above physical things?",
      "options": [
        "The objects of mathematics",
        "The Forms",
        "Shadows and reflections",
        "The Form of the good"
      ],
      "e": "Above physical things come mathematical objects, then the Forms at the top.",
      "target": "Above those, on a common reading, are the objects of mathematics"
    },
    {
      "s": 3,
      "q": "How does dialectic differ from mathematical reasoning on the line?",
      "options": [
        "It questions every assumption until it reaches a first principle.",
        "It relies on drawn diagrams to make its proofs visible.",
        "It starts from assumptions it never questions.",
        "It works from images of the Forms."
      ],
      "e": "Mathematics reasons from unquestioned assumptions; dialectic examines them.",
      "target": "which dialectic reaches by questioning every assumption until it arrives at a first principle"
    },
    {
      "s": 3,
      "q": "What does the cave teach about education?",
      "options": [
        "Teaching turns the soul around toward what is real.",
        "Teaching puts sight into eyes that were blind.",
        "Teaching is memorizing what experts say.",
        "Teaching frees the soul by training the body."
      ],
      "e": "The power to learn is already there; education changes its direction.",
      "target": "Teaching is the art of turning the whole soul around"
    },
    {
      "s": 3,
      "q": "On the common reading of the cave and the line, what do the shadows on the wall stand for?",
      "options": [
        "Images",
        "Forms",
        "Mathematical objects",
        "Physical things"
      ],
      "e": "Shadows correspond to the lowest section of the line.",
      "target": "The shadows on the wall are images"
    },
    {
      "s": 4,
      "q": "Why does the returned prisoner do badly at predicting shadows?",
      "options": [
        "His eyes, used to daylight, cannot see in the dark.",
        "He has forgotten what shadows are.",
        "The other prisoners cheat to keep him from winning.",
        "He no longer cares about shadows, so he does not try."
      ],
      "e": "Coming back down takes time to adjust, and the prisoners mistake this for ruined sight.",
      "target": "His eyes, used to daylight, cannot see in the dark"
    },
    {
      "s": 4,
      "q": "Whom were Plato’s readers likely to think of when the prisoners would kill their liberator?",
      "options": [
        "Socrates",
        "Thales",
        "Thrasymachus",
        "Euthyphro"
      ],
      "e": "Socrates was executed for questioning his fellow citizens.",
      "target": "Plato’s readers knew who had been put to death for questioning his fellow citizens."
    },
    {
      "s": 4,
      "q": "What was Aristotle’s main objection to the Forms?",
      "options": [
        "If beauty exists apart from beautiful things, it cannot make them beautiful.",
        "There are too few Forms to explain the variety of things in the world.",
        "Forms are only thoughts in a mind, so nothing could take part in them.",
        "Only the Form of the good is real; the other Forms are images of it."
      ],
      "e": "Aristotle looked for explanation inside things themselves.",
      "target": "if beauty exists apart from beautiful things, it cannot be what makes them beautiful"
    }
  ],
  "causes": [
    {
      "s": 0,
      "q": "Where did Aristotle study for twenty years before founding his own school?",
      "options": [
        "Plato’s Academy",
        "The Lyceum",
        "The court of Macedon",
        "The school at Miletus"
      ],
      "e": "He joined the Academy at seventeen and stayed until Plato died.",
      "target": "At seventeen he went to Athens to study at Plato’s Academy and stayed for twenty years"
    },
    {
      "s": 0,
      "q": "Why were Aristotle’s followers called Peripatetics?",
      "options": [
        "He was said to teach while walking up and down.",
        "They travelled from city to city to teach.",
        "They studied the paths of the planets.",
        "They refused to settle in Athens after Plato died."
      ],
      "e": "Peripatetic means walking about, after his habit of teaching on the move.",
      "target": "He is said to have taught while walking up and down its covered walkway"
    },
    {
      "s": 0,
      "q": "Besides mathematics, what shaped Aristotle’s thinking about explanation?",
      "options": [
        "The study of living things",
        "Poetry and myth",
        "Astrology and the stars",
        "The law courts of Athens"
      ],
      "e": "His years of observing animals shaped how he thought about explanation.",
      "target": "Aristotle’s thinking about explanation was shaped just as much by the study of living things."
    },
    {
      "s": 0,
      "q": "Where does Aristotle locate a thing’s nature?",
      "options": [
        "Inside the thing, in its own form and capacities",
        "In a separate Form outside the world of the senses",
        "In the mind of the observer",
        "In the matter the thing is made of"
      ],
      "e": "He keeps Plato’s question and moves the answer into things themselves.",
      "target": "For Aristotle, it lies inside the thing, in its own form and its own capacities."
    },
    {
      "s": 1,
      "q": "Why do some scholars speak of Aristotle’s four becauses?",
      "options": [
        "Aitia means any reason or explanation, a wider idea than one event pushing another.",
        "Aristotle wrote four separate books, one on each cause.",
        "He had four different Greek words for cause.",
        "The Greek word for cause had already been used up by doctors, so Aristotle needed four new ones."
      ],
      "e": "English “cause” is narrower than aitia.",
      "target": "Aristotle’s word for a cause is aitia, which means roughly the reason or explanation for something."
    },
    {
      "s": 1,
      "q": "The bronze of a statue is which kind of cause?",
      "options": [
        "Material",
        "Formal",
        "Final",
        "Efficient"
      ],
      "e": "The material cause is what the thing is made from.",
      "target": "that is the material cause, what it is made from"
    },
    {
      "s": 1,
      "q": "The sculptor who made the statue is which kind of cause?",
      "options": [
        "Efficient",
        "Material",
        "Formal",
        "Final"
      ],
      "e": "The efficient cause is the source of the change that produced the thing.",
      "target": "a sculptor made it: that is the efficient cause"
    },
    {
      "s": 1,
      "q": "Someone walks after dinner to stay healthy. Health is which kind of cause?",
      "options": [
        "Final",
        "Efficient",
        "Material",
        "Formal"
      ],
      "e": "The final cause is that for the sake of which something is done.",
      "target": "The final cause of someone’s walking after dinner is health"
    },
    {
      "s": 1,
      "q": "What is the formal cause of an octave, in Aristotle’s example?",
      "options": [
        "A ratio of two to one",
        "The string that vibrates",
        "The musician who plays it",
        "The pleasure it gives the listener"
      ],
      "e": "The formal cause says what the thing is; an octave is a two-to-one ratio.",
      "target": "The formal cause of an octave is a ratio of two to one."
    },
    {
      "s": 1,
      "q": "Why, for Aristotle, did the Milesians leave so much unexplained?",
      "options": [
        "They looked almost entirely at material causes.",
        "They ignored material causes altogether.",
        "They used too many causes at once.",
        "They looked only at purposes and ignored matter."
      ],
      "e": "Naming what things are made of leaves form, origin and purpose unexplained.",
      "target": "The Milesians looked almost entirely at material causes"
    },
    {
      "s": 2,
      "q": "What distinguishes a natural thing from a made thing?",
      "options": [
        "It has within itself a source of change and rest.",
        "It is older than anything made.",
        "It cannot be destroyed.",
        "It is made of the four elements, and made things are not."
      ],
      "e": "An acorn grows by its own nature; a bed must be made by a carpenter.",
      "target": "A natural thing has within itself a source of change and of rest."
    },
    {
      "s": 2,
      "q": "What does Aristotle conclude from the buried bed?",
      "options": [
        "What reproduces itself is the form, so form has the stronger claim to be a thing’s nature.",
        "Matter is all there is to a thing’s nature, since what sprouts from the bed is wood.",
        "Beds are a kind of living thing.",
        "Made things have natures of their own, like living things."
      ],
      "e": "Antiphon used the example for matter; Aristotle points out that human comes from human, while bed never comes from bed.",
      "target": "So form has the stronger claim to be a thing’s nature"
    },
    {
      "s": 2,
      "q": "In living things, which cause stays separate from the others?",
      "options": [
        "The material cause",
        "The formal cause",
        "The final cause",
        "The efficient cause"
      ],
      "e": "Form, goal and origin tend to coincide in living things; matter stays distinct.",
      "target": "Only the material cause stays separate."
    },
    {
      "s": 3,
      "q": "How does Aristotle answer Parmenides’ argument against change?",
      "options": [
        "Change starts from something that was potentially what it becomes.",
        "Change comes from sheer nothing.",
        "Change is an illusion of the senses.",
        "Change is the rearrangement of tiny unchanging atoms in empty space."
      ],
      "e": "An acorn is potentially an oak, which is quite different from being nothing.",
      "target": "Each change starts from something that already had the capacity for it."
    },
    {
      "s": 3,
      "q": "A trained musician is asleep. In what sense is she a musician?",
      "options": [
        "Potentially",
        "Fully, in the same way as when she is playing",
        "Not at all",
        "In name only"
      ],
      "e": "She has the capacity; playing is its exercise.",
      "target": "A trained musician asleep is a musician potentially; playing, she is one actually."
    },
    {
      "s": 3,
      "q": "How do matter and form relate to potentiality and actuality?",
      "options": [
        "Matter is the capacity; form is its realization.",
        "Form is the capacity; matter is its realization.",
        "Matter is the thing’s purpose; form is what it is made of.",
        "Matter and form are both capacities, realized only by an efficient cause."
      ],
      "e": "Bronze is potentially a statue; the shaped bronze is actually one.",
      "target": "Matter is the capacity; form is its realization."
    },
    {
      "s": 3,
      "q": "Why does Aristotle say actuality comes first in definition?",
      "options": [
        "A capacity is defined by what it is a capacity for.",
        "Things always exist before their capacities.",
        "Actual things are larger than potential ones.",
        "Definitions must start from what can be seen, and capacities cannot be seen."
      ],
      "e": "You understand an acorn only when you know what an oak is.",
      "target": "a capacity is defined by what it is a capacity for"
    },
    {
      "s": 4,
      "q": "What objection to final causes does Aristotle consider in Physics II.8?",
      "options": [
        "Useful results, like rain helping crops, might be mere coincidence.",
        "Rain falls in order to make the crops grow.",
        "Final causes are only formal causes under another name.",
        "Living things are too complicated to have come about at all."
      ],
      "e": "The objector says rain falls because vapour cools, and any benefit is accidental.",
      "target": "If rain happens to help the crops, that is a coincidence."
    },
    {
      "s": 4,
      "q": "Why does Aristotle think chance cannot explain how teeth are shaped?",
      "options": [
        "Chance explains rare events; teeth come out suited to their work always or for the most part.",
        "Teeth are shaped by the animal’s own chewing as it grows.",
        "Chance does not exist at all, since every single event has a cause that makes it happen of necessity.",
        "Teeth that grew wrongly would have been noticed and corrected."
      ],
      "e": "Regularity calls for an explanation of its own.",
      "target": "Chance, he says, explains what happens rarely."
    },
    {
      "s": 4,
      "q": "What did Darwin’s natural selection offer that bears on Aristotle’s debate?",
      "options": [
        "A way for organs to suit their work without a purpose behind them",
        "Proof that Aristotle was right that a purpose stands behind every organ",
        "Proof that organs have no functions at all",
        "Proof that living things never change their form"
      ],
      "e": "Natural selection explains fit between organ and function by survival, a version of the view Aristotle rejected.",
      "target": "Natural selection accounts for how organs come to suit their work without any purpose behind them."
    }
  ],
  "character": [
    {
      "s": 0,
      "q": "According to the opening of the Ethics, what do all crafts and actions aim at?",
      "options": [
        "Some good",
        "Pleasure",
        "Wealth",
        "Honour"
      ],
      "e": "Medicine aims at health, shipbuilding at ships, and so on.",
      "target": "Every craft, every inquiry and every action seems to aim at some good."
    },
    {
      "s": 0,
      "q": "Why is eudaimonia better translated as flourishing than as a happy feeling?",
      "options": [
        "It describes how a whole life goes.",
        "It applies only to the gods, who never suffer misfortune.",
        "It means being wealthy.",
        "It names the pleasure of doing what you want."
      ],
      "e": "A feeling comes and goes; eudaimonia is a property of a life.",
      "target": "Eudaimonia describes how a whole life goes."
    },
    {
      "s": 0,
      "q": "Why does Aristotle reject honour as the highest good?",
      "options": [
        "It depends on others, and we seek it for being good, so goodness is deeper.",
        "Honour goes to the wealthy, and wealth is only a means.",
        "Honour lasts only as long as the honoured person lives.",
        "Honour is a kind of pleasure, and Aristotle has already shown that no pleasure can be the highest good."
      ],
      "e": "Seeking honour for goodness shows that goodness is the more basic aim.",
      "target": "Honour depends on other people’s opinions, and we want to be honoured for being good, so goodness must be the deeper aim."
    },
    {
      "s": 1,
      "q": "In the function argument, what is distinctive of human beings?",
      "options": [
        "The capacity to live by reason",
        "The capacity for growth",
        "The capacity for perception",
        "The capacity to feel pleasure and pain"
      ],
      "e": "Plants share growth and animals share perception; reason is what is distinctively human.",
      "target": "What is distinctive of human beings is the capacity to live by reason."
    },
    {
      "s": 1,
      "q": "What does the Greek word aretē mean?",
      "options": [
        "Excellence of any kind",
        "Obedience to the city’s laws and customs",
        "Strict obedience to one’s parents",
        "Moral goodness only, with no link to skill or craft"
      ],
      "e": "A sharp knife has the aretē of a knife; human virtue is human excellence.",
      "target": "The Greek word for virtue, aretē, means excellence of any kind"
    },
    {
      "s": 1,
      "q": "What does “one swallow does not make a spring” mean in Aristotle’s argument?",
      "options": [
        "Living well has to be judged over a complete life.",
        "Happiness comes and goes like the seasons, so no life is happy for long.",
        "Living well depends more on luck than on virtue.",
        "One good action is enough to show a person’s character."
      ],
      "e": "One good day does not make a person happy.",
      "target": "One swallow does not make a spring, he says (the English proverb says summer), and one good day does not make a person happy."
    },
    {
      "s": 1,
      "q": "What does the example of King Priam show?",
      "options": [
        "Terrible misfortune can ruin a good person’s happiness.",
        "External goods are worthless to a virtuous person.",
        "Priam’s fall shows he was never truly virtuous.",
        "A good person stays happy whatever misfortune strikes."
      ],
      "e": "Living well needs some external goods, and disaster can take them away.",
      "target": "terrible misfortune, like the disasters that fell on old King Priam of Troy, can ruin a good person’s happiness"
    },
    {
      "s": 2,
      "q": "How, according to Book II, is virtue of character acquired?",
      "options": [
        "By habit, through practice",
        "By birth",
        "By understanding what virtue is",
        "By being taught the rules"
      ],
      "e": "We are born able to acquire virtues, and practice completes them.",
      "target": "Book II asks how virtue of character is acquired, and the answer is habit."
    },
    {
      "s": 2,
      "q": "Why does Aristotle mention throwing a stone ten thousand times?",
      "options": [
        "To show that nothing can be trained against its nature",
        "To show that practice always works in the end",
        "To praise the patience of athletes",
        "To show that virtues are as fixed as a stone’s nature"
      ],
      "e": "The stone never learns to rise; the virtues are not like that.",
      "target": "you could throw it up ten thousand times without teaching it to rise"
    },
    {
      "s": 2,
      "q": "How do virtues differ from the senses?",
      "options": [
        "We had the senses before using them; virtues come from doing the acts.",
        "The senses come from practice too.",
        "Virtues are present at birth, as the senses are.",
        "Senses can be lost, but a virtue once gained can never be lost again."
      ],
      "e": "Sight came before any looking; justice comes from acting justly.",
      "target": "We had sight before we ever used it; we did not get it by looking."
    },
    {
      "s": 2,
      "q": "Why would nobody need a teacher if practice could not go wrong?",
      "options": [
        "Building badly makes bad builders, and teachers prevent that.",
        "Everyone builds well by nature.",
        "Teachers only explain theory.",
        "Practice is useless without a written book of rules to follow."
      ],
      "e": "Practice shapes you either way, so it matters how you practise.",
      "target": "If building makes builders, building badly makes bad builders, and if there were no such risk, nobody would need a teacher."
    },
    {
      "s": 2,
      "q": "Someone gives up an excessive pleasure and resents doing so. What does Aristotle call them?",
      "options": [
        "Self-indulgent",
        "Moderate",
        "Fully virtuous",
        "Courageous"
      ],
      "e": "Resenting the loss shows the appetite still has its way; the moderate person is glad to give the pleasure up.",
      "target": "someone who gives it up and resents it is, Aristotle says, self-indulgent"
    },
    {
      "s": 3,
      "q": "Courage is a mean between which two vices?",
      "options": [
        "Cowardice and rashness",
        "Stinginess and extravagance",
        "Irascibility and slavishness",
        "Fear and hope"
      ],
      "e": "Cowardice is too much fear; rashness is too much confidence.",
      "target": "Courage lies between cowardice, too much fear, and rashness, too much confidence."
    },
    {
      "s": 3,
      "q": "What does the example of Milo the wrestler show?",
      "options": [
        "The mean depends on the person and the situation.",
        "Everyone should eat as much as Milo does.",
        "Athletes have no need of virtue.",
        "The mean is the exact middle between too much and too little."
      ],
      "e": "The right amount for Milo is different from the right amount for a beginner.",
      "target": "The right amount depends on the person and the situation."
    },
    {
      "s": 3,
      "q": "Does the doctrine of the mean tell us always to feel things moderately?",
      "options": [
        "No: sometimes great anger or great fear is right.",
        "Yes: always halfway between the extremes.",
        "Yes, except in times of war.",
        "No: virtue means feeling nothing at all."
      ],
      "e": "The mean is the right response for the situation, which may be intense.",
      "target": "Sometimes the right response is great anger, or great fear."
    },
    {
      "s": 3,
      "q": "Which actions have no mean, according to Aristotle?",
      "options": [
        "Actions wrong in themselves, like murder and theft",
        "All actions that involve bodily pleasure, such as eating and drinking",
        "Actions done in anger",
        "Actions that only the young perform"
      ],
      "e": "There is no right amount or right time for such acts.",
      "target": "There is no right amount of murder or theft, no right time for adultery."
    },
    {
      "s": 4,
      "q": "How precise should ethics be, according to Aristotle?",
      "options": [
        "As precise as the subject allows, which is less than mathematics",
        "Exactly as precise as mathematics",
        "Only as precise as each person’s feelings about a case",
        "Precise enough to give a definite rule that settles every case in advance"
      ],
      "e": "An educated person expects only the precision the subject admits.",
      "target": "an educated person looks for only as much precision as the subject allows"
    },
    {
      "s": 4,
      "q": "What is phronēsis?",
      "options": [
        "Practical wisdom: seeing what a situation calls for and acting on it",
        "A virtue of character acquired by habit alone",
        "Cleverness that serves whatever ends you happen to have",
        "Theoretical wisdom: knowledge of the unchanging first principles of nature and the heavens"
      ],
      "e": "Practical wisdom fills the gap that rules leave.",
      "target": "the ability to see what a particular situation calls for and to act on it"
    },
    {
      "s": 4,
      "q": "Why can the young be brilliant at mathematics but lack practical wisdom?",
      "options": [
        "Practical wisdom comes from experience.",
        "Mathematics is easier than ethics, so it can be mastered faster.",
        "The young have no habits.",
        "The young have not yet read enough ethics."
      ],
      "e": "Judgment about how to live grows from experience of particular cases.",
      "target": "Practical wisdom comes from experience"
    },
    {
      "s": 4,
      "q": "What does Aristotle call cleverness without good character?",
      "options": [
        "Mere cunning",
        "Practical wisdom",
        "Courage",
        "Self-indulgence"
      ],
      "e": "Without good ends, cleverness serves whatever ends you happen to have.",
      "target": "Aristotle calls it mere cunning"
    }
  ],
  "mencius": [
    {
      "s": 0,
      "q": "What did the rulers of Mencius’ time mostly want from advisers?",
      "options": [
        "Plans to make their states rich and strong",
        "Advice on how to become humble scholars",
        "Help writing poetry for court festivals",
        "Instruction in rituals for their ancestors"
      ],
      "e": "Mencius offered Confucian advice that few of them took.",
      "target": "rulers wanted advisers who could make them rich and strong"
    },
    {
      "s": 0,
      "q": "What does Mencius tell King Hui instead of offering profit?",
      "options": [
        "Speak only of benevolence and righteousness.",
        "Seek profit for the people before the state.",
        "Make an alliance with the strongest state.",
        "Rely on laws and harsh punishments."
      ],
      "e": "If the king seeks profit, everyone below him will too, and the kingdom will be endangered.",
      "target": "Benevolence (ren) and righteousness (yi) hold a kingdom together; profit pulls it apart."
    },
    {
      "s": 0,
      "q": "Why is asking about profit dangerous, according to Mencius?",
      "options": [
        "Everyone below will seek their own profit, at the king’s cost.",
        "Heaven forbids rulers to speak of profit at court or in council.",
        "Merchants will use the talk to take control of the court.",
        "The people will stop working unless they are paid more."
      ],
      "e": "In the end someone will kill the king for his throne.",
      "target": "If the king asks only what profits him, his ministers will ask what profits them"
    },
    {
      "s": 0,
      "q": "Which two rival schools did Mencius argue against?",
      "options": [
        "The followers of Yang Zhu, and the Mohists",
        "The Buddhists, and the followers of Laozi",
        "The Legalists, and the School of Names",
        "The Sophists, and the Greek atomists"
      ],
      "e": "One taught care for oneself above all, the other equal care for everyone.",
      "target": "The followers of Yang Zhu taught care for oneself above all"
    },
    {
      "s": 1,
      "q": "What happens in Mencius’ thought experiment about the well?",
      "options": [
        "Anyone seeing a child about to fall in would feel alarm.",
        "Anyone seeing the child would run for help to win praise.",
        "Only trained Confucians would feel anything at the sight.",
        "People would feel alarm only if the child were their own."
      ],
      "e": "The feeling comes before any thought of reward or reputation.",
      "target": "They would feel alarm and distress at once."
    },
    {
      "s": 1,
      "q": "Why does Mencius say the feeling comes before any thought of reward?",
      "options": [
        "To show the feeling belongs to us, before any calculation",
        "To show that people are naturally selfish creatures",
        "To show that children should be kept away from wells",
        "To show that feelings are unreliable guides to action"
      ],
      "e": "If it comes before such thoughts, self-interest cannot explain it.",
      "target": "They would feel it before any thought of winning the parents’ friendship"
    },
    {
      "s": 1,
      "q": "Which sprout belongs to which virtue?",
      "options": [
        "Compassion is the sprout of benevolence.",
        "Shame is the sprout of wisdom.",
        "Deference is the sprout of righteousness.",
        "Approving is the sprout of ritual."
      ],
      "e": "Shame is the sprout of righteousness, deference of ritual, approving and disapproving of wisdom.",
      "target": "compassion, the sprout of benevolence"
    },
    {
      "s": 1,
      "q": "Does Mencius claim that everyone acts well?",
      "options": [
        "No: all have the beginnings of virtue, which may not win.",
        "Yes: every person always acts with perfect compassion.",
        "Yes: only those taught by Confucians ever act badly.",
        "No: most people have no moral feelings of any kind."
      ],
      "e": "A passer-by might feel the alarm and still do nothing.",
      "target": "The claim is only that the beginnings of virtue are part of every human being"
    },
    {
      "s": 2,
      "q": "Why did the king spare the bull?",
      "options": [
        "He could not bear its frightened look, like an innocent’s.",
        "Bulls were far too valuable to waste on a ceremony.",
        "A priest had told him that the bull was sacred to Heaven.",
        "The people in the hall begged him to save the animal."
      ],
      "e": "He ordered a sheep in its place.",
      "target": "The king could not bear the bull’s frightened look, as if it were an innocent person going to its death."
    },
    {
      "s": 2,
      "q": "What does Mencius find in the king’s small act?",
      "options": [
        "The sprout of benevolence, to be extended to his people",
        "Proof that the king is stingy about his own animals",
        "Evidence that the king is unfit to rule over anyone",
        "A sign that animals matter more to him than people"
      ],
      "e": "The task is to extend it from the bull he saw to the people he never sees.",
      "target": "His pity for one frightened animal is the sprout of benevolence."
    },
    {
      "s": 2,
      "q": "Why did the king not feel the same for the sheep?",
      "options": [
        "He did not see the sheep.",
        "Sheep were cheaper than bulls.",
        "The sheep was not afraid.",
        "He disliked sheep."
      ],
      "e": "The feeling was triggered by what he saw.",
      "target": "He did not feel it for the sheep because he did not see the sheep."
    },
    {
      "s": 2,
      "q": "What is the difference between being unable and being unwilling, for Mencius?",
      "options": [
        "Carrying a mountain is being unable; caring for people is being unwilling.",
        "Being unable is a grave fault; being unwilling is only a small weakness.",
        "There is no real difference between the two in matters of ethics.",
        "Kings are unable to care for the people; their ministers are unwilling."
      ],
      "e": "Caring for the people is like breaking off a branch when told to.",
      "target": "Caring for the people is like the branch."
    },
    {
      "s": 3,
      "q": "What was Gaozi’s willow image?",
      "options": [
        "Nature is like willow wood; goodness like cups carved from it.",
        "Human nature is like a willow that grows straight on its own.",
        "Goodness is like willow branches bending in the wind.",
        "People are like willows planted beside running water."
      ],
      "e": "Goodness, on this view, has to be carved into us.",
      "target": "human nature is like willow wood, and righteousness is like cups and bowls made from it"
    },
    {
      "s": 3,
      "q": "How did Mencius turn Gaozi’s water image around?",
      "options": [
        "Water always flows downward, however it is channelled.",
        "Water flows wherever a channel happens to be dug for it.",
        "Water stays perfectly still until the wind moves it.",
        "Water rises toward the sky as mist and then falls again."
      ],
      "e": "Human nature tends toward goodness as water tends downward.",
      "target": "it always flows downward"
    },
    {
      "s": 3,
      "q": "What does the story of Ox Mountain explain?",
      "options": [
        "How people with good natures can end up cruel",
        "Why mountains near cities have no trees",
        "Why cattle should be kept away from forests",
        "How Heaven punishes those who cut trees"
      ],
      "e": "The sprouts were there and were destroyed.",
      "target": "A person who has become cruel is like that mountain"
    },
    {
      "s": 3,
      "q": "What did Xunzi argue against Mencius?",
      "options": [
        "Human nature is bad; goodness comes from deliberate effort.",
        "Human nature is good, and needs no effort to stay good.",
        "There is no such thing as a human nature to speak of.",
        "Ritual is useless, and learning makes people worse."
      ],
      "e": "Both were Confucians who prized ritual and learning.",
      "target": "human nature is bad, and goodness is the product of deliberate effort"
    },
    {
      "s": 4,
      "q": "What went wrong for the farmer from Song?",
      "options": [
        "He pulled on his shoots to help them grow, and they withered.",
        "He never weeded his field, and the weeds won.",
        "He planted too late, and the frost killed the grain.",
        "He gave his grain to the king, and his family went hungry."
      ],
      "e": "Moral growth needs steady attention and cannot be forced.",
      "target": "His son ran out to look and found every plant withered."
    },
    {
      "s": 4,
      "q": "How does Mencius differ from Aristotle, according to the lesson?",
      "options": [
        "For Mencius the starting points are already moral feelings.",
        "Mencius thinks that virtue needs no practice at all.",
        "Aristotle thinks that virtue is fully present at birth.",
        "Aristotle thinks that people are naturally bad at heart."
      ],
      "e": "Aristotle says the virtues come neither by nature nor against nature.",
      "target": "Mencius goes further: the sprouts are already moral feelings"
    },
    {
      "s": 5,
      "q": "Which element of a state did Mencius call the most important?",
      "options": [
        "The people",
        "The ruler",
        "The army",
        "The ancestors"
      ],
      "e": "He called the ruler the least important.",
      "target": "Mencius said that the people are the most important element in a state and the ruler the least."
    },
    {
      "s": 5,
      "q": "Why did Mencius reject the Mohists’ equal care for everyone?",
      "options": [
        "It leaves no place for a father; care should start at home.",
        "It is too selfish a teaching to be called a virtue.",
        "It requires more rituals than a family can practise.",
        "It was a teaching borrowed from the Daodejing’s authors."
      ],
      "e": "Care for others should start at home and extend outward.",
      "target": "the second no place for a father"
    }
  ],
  "way": [
    {
      "s": 0,
      "q": "Why do modern scholars doubt the traditional story of Laozi?",
      "options": [
        "The Daodejing looks like a collection that grew over time.",
        "The Daodejing was written long after the year 1000 CE.",
        "Laozi’s own letters deny that he wrote the book.",
        "Confucius wrote that he had never heard of Laozi."
      ],
      "e": "Bamboo manuscripts from about 300 BCE contain early versions of parts of it.",
      "target": "The text looks like a collection that grew over time"
    },
    {
      "s": 0,
      "q": "What does the first chapter say about the way?",
      "options": [
        "The way that can be spoken of is not the constant way.",
        "The way is written down in the laws of the state.",
        "The way can be learned by studying rituals closely.",
        "The way is the path walked by the ancient kings."
      ],
      "e": "No name captures what lies at the root of everything.",
      "target": "The first line can be read: a way that can be spoken of is not the constant way."
    },
    {
      "s": 0,
      "q": "What do Legge’s round brackets mark?",
      "options": [
        "Words he added to make the Chinese read as English",
        "Lines that later scholars think are forgeries",
        "Passages found only in the Guodian manuscripts",
        "Places where the original text is damaged"
      ],
      "e": "Other translators fill the gaps differently.",
      "target": "Legge’s round brackets mark words he added"
    },
    {
      "s": 1,
      "q": "What does the second chapter say happens when people know the beautiful as beautiful?",
      "options": [
        "They also have the idea of the ugly.",
        "They stop caring about anything else.",
        "They become sages without effort.",
        "They agree on everything at once."
      ],
      "e": "Each name brings its opposite with it.",
      "target": "Each name brings its opposite with it."
    },
    {
      "s": 1,
      "q": "How does the Daodejing’s use of opposites differ from Heraclitus’?",
      "options": [
        "Heraclitus wants the unity grasped; the Daodejing, no pushing.",
        "Heraclitus denies that opposites exist; the Daodejing affirms them.",
        "Heraclitus borrowed the idea from China; the Daodejing from Greece.",
        "There is no difference; the two say the same thing in the same way."
      ],
      "e": "There is no evidence of contact; the likeness is a parallel.",
      "target": "Heraclitus wants you to grasp the unity behind the opposites."
    },
    {
      "s": 1,
      "q": "How does chapter XXV handle naming the way?",
      "options": [
        "‘Tao’ is only a designation; he does not know its name.",
        "It reveals the way’s true and secret name to the reader.",
        "It says the way has many names, all of them equally true.",
        "It says the way should be mentioned only by sages."
      ],
      "e": "No name captures what it labels.",
      "target": "‘Tao’ is only a designation"
    },
    {
      "s": 2,
      "q": "Why is water the model of excellence in chapter VIII?",
      "options": [
        "It benefits all things and takes the low place.",
        "It is the most valuable of all the elements in nature.",
        "It can be shaped into anything a craftsman wants.",
        "It flows upward toward heaven like the smoke of offerings."
      ],
      "e": "Its way is near to that of the Tao.",
      "target": "Water yields to everything"
    },
    {
      "s": 2,
      "q": "What does chapter XI say makes a wheel useful?",
      "options": [
        "The empty space at its hub",
        "The strength of its spokes",
        "The iron rim around it",
        "The skill of its maker"
      ],
      "e": "A bowl and a room work the same way.",
      "target": "A wheel turns because of the empty hole at its hub."
    },
    {
      "s": 2,
      "q": "How does the Daodejing rank softness and hardness?",
      "options": [
        "Softness and flexibility are strengths; stiffness is death’s.",
        "Hardness overcomes softness, as stone overcomes water.",
        "Both are equally useful, depending only on the situation.",
        "Softness is a weakness that should be trained away early."
      ],
      "e": "Living things are soft and supple; dead things are stiff.",
      "target": "softness, flexibility and the low position are strengths"
    },
    {
      "s": 3,
      "q": "What does wuwei mean?",
      "options": [
        "Acting without forcing",
        "Refusing to act at all",
        "Acting only by ritual",
        "Acting for profit alone"
      ],
      "e": "It is the unforced action of water.",
      "target": "It means acting without forcing"
    },
    {
      "s": 3,
      "q": "Why compare governing a large state to cooking a small fish?",
      "options": [
        "Too much stirring makes it fall apart.",
        "Both need a great deal of salt.",
        "Both should be done very quickly.",
        "Fish were a gift to the ancient kings."
      ],
      "e": "Too much interference ruins what it means to help.",
      "target": "which falls apart if you keep stirring it"
    },
    {
      "s": 3,
      "q": "What does chapter XLVIII contrast?",
      "options": [
        "Adding to learning each day; diminishing one’s doing each day",
        "Studying the classics, and then practising the rituals daily",
        "Ruling a large state, and ruling a small state in peace",
        "Living in the city, and retiring to live in the country"
      ],
      "e": "The follower of the way arrives at doing nothing on purpose.",
      "target": "Learning adds something every day; following the way takes something away every day"
    },
    {
      "s": 3,
      "q": "What does chapter LVII say more prohibitions and laws produce?",
      "options": [
        "Poorer people, and more thieves and robbers",
        "A richer state with fewer crimes",
        "A people who love and praise their ruler",
        "A state that wins all its wars"
      ],
      "e": "The more display of legislation, the more thieves.",
      "target": "More prohibitions make the people poorer, and more display of laws makes more thieves."
    },
    {
      "s": 4,
      "q": "According to the Daodejing, when do benevolence and righteousness appear?",
      "options": [
        "When the great way is abandoned",
        "When a wise king takes the throne",
        "When children are taught the rituals",
        "When the harvest is especially good"
      ],
      "e": "Talk of virtue is a symptom of loss.",
      "target": "When the great way is abandoned, one chapter says, then benevolence and righteousness appear."
    },
    {
      "s": 4,
      "q": "Why would nobody praise filial sons in a harmonious family?",
      "options": [
        "Praise of a virtue starts when the real thing is missing.",
        "Filial piety is not counted as a virtue in the Daodejing.",
        "Harmonious families have no sons for anyone to praise.",
        "Praising sons is forbidden by the rules of family ritual."
      ],
      "e": "Its complaint is about praising virtue.",
      "target": "Nobody praises filial sons in a family where everyone gets along."
    },
    {
      "s": 4,
      "q": "What does the Daodejing worry the Confucian tending of virtue does?",
      "options": [
        "Turns natural kindness into a performance",
        "Makes people too generous with strangers",
        "Takes too long to show any results",
        "Gives too much power to the common people"
      ],
      "e": "Rules, rituals and praise are its target.",
      "target": "turns natural kindness into a performance"
    },
    {
      "s": 5,
      "q": "In Daodejing XVII, what is the best kind of ruler?",
      "options": [
        "One the people barely know exists",
        "One the people love and praise",
        "One the people fear and obey",
        "One who writes the wisest laws"
      ],
      "e": "Love and praise come second; fear third; contempt last.",
      "target": "The best are those the people barely know exist."
    },
    {
      "s": 5,
      "q": "When the best ruler’s work is done, what do the people say?",
      "options": [
        "That it happened of itself, by their own doing",
        "That the ruler deserves all the credit for it",
        "That Heaven sent them a good harvest that year",
        "That the new laws finally worked as planned"
      ],
      "e": "Who gets the credit is the point of the chapter.",
      "target": "the people all say that it happened of itself, by their own doing"
    },
    {
      "s": 5,
      "q": "How does the Confucian ruler differ from the Daoist ruler?",
      "options": [
        "The Confucian is a visible example; the Daoist withdraws.",
        "The Confucian rules by fear; the Daoist rules by love.",
        "The Confucian writes laws; the Daoist burns them all.",
        "The Confucian is elected; the Daoist inherits power."
      ],
      "e": "The Daoist’s success is measured by how little anyone notices him.",
      "target": "The Confucian ruler is visible"
    },
    {
      "s": 5,
      "q": "What does the small state at the end of the book look like?",
      "options": [
        "Few people, unused boats and weapons, plain food enjoyed",
        "A large empire with good roads and a strong standing army",
        "A city of scholars debating the classics day and night",
        "A trading port full of ships, merchants and markets"
      ],
      "e": "Neighbouring states can hear each other’s dogs and chickens, yet nobody visits.",
      "target": "the book sketches its ideal: a small state with few people"
    }
  ],
  "zhuangzi": [
    {
      "s": 0,
      "q": "Which chapters of the Zhuangzi are usually credited to Zhuangzi himself?",
      "options": [
        "The first seven, the Inner Chapters",
        "All thirty-three, written in one sitting",
        "Only the last chapter, a summary of the rest",
        "None; the book was written by Hui Shi"
      ],
      "e": "The rest were added by followers and others over the next century or two.",
      "target": "the first seven, the Inner Chapters, are usually credited to Zhuangzi himself"
    },
    {
      "s": 0,
      "q": "How does the Zhuangzi make its points?",
      "options": [
        "Through stories, jokes and dialogues",
        "Through numbered definitions and proofs",
        "Through laws for rulers to follow",
        "Through hymns to the gods of heaven"
      ],
      "e": "It argues through stories, jokes and talking animals.",
      "target": "It argues through stories, jokes, dialogues with talking animals"
    },
    {
      "s": 0,
      "q": "Who was Hui Shi?",
      "options": [
        "Zhuangzi’s friend and rival, famous for paradoxes",
        "The ruler who employed Zhuangzi as a minister",
        "Zhuangzi’s teacher, a follower of Confucius",
        "A Mohist who wrote the Inner Chapters"
      ],
      "e": "The two disagree about almost everything and enjoy it.",
      "target": "a thinker famous for paradoxes and clever arguments about names and things"
    },
    {
      "s": 0,
      "q": "Why is the useless tree safe?",
      "options": [
        "It serves nobody’s purposes, so nobody cuts it.",
        "It grows in a sacred grove guarded by priests.",
        "Its wood is poisonous to the carpenters.",
        "It is too young to be worth cutting yet."
      ],
      "e": "Things that are useful get used up.",
      "target": "Something that serves nobody’s purposes is left to grow old in peace."
    },
    {
      "s": 1,
      "q": "Why can’t a third person settle a dispute between you and me, in Zhuangzi’s second chapter?",
      "options": [
        "One who agrees with either of us is no judge; one who agrees with neither can’t judge.",
        "A third person would know less about the matter in dispute than the two people arguing it.",
        "Disputes about right and wrong are for the ruler of the state to settle, by decree.",
        "A third person would charge a fee, and whichever of us paid more would win the dispute."
      ],
      "e": "Every judge stands somewhere.",
      "target": "If he agrees with one of us, he cannot judge fairly"
    },
    {
      "s": 1,
      "q": "What can the frog in the well not imagine?",
      "options": [
        "That there is anything beyond its well",
        "That other frogs could be happy too",
        "That the turtle could swim at all",
        "That the well might one day dry up"
      ],
      "e": "Its happiness is real; its view is narrow.",
      "target": "What it cannot imagine is that there is anything beyond the well."
    },
    {
      "s": 1,
      "q": "What does the frog story suggest about our certainties?",
      "options": [
        "They may be as narrow as the frog’s view of the world.",
        "They are always correct, if we feel them strongly.",
        "They come from the gods and cannot be questioned.",
        "They should be decided by majority vote."
      ],
      "e": "The sea is wider than the well.",
      "target": "our certainties about right and wrong are like the frog’s certainty about the world"
    },
    {
      "s": 1,
      "q": "What does the turtle describe to the frog?",
      "options": [
        "The sea, which neither flood nor drought can change",
        "A deeper well with cleaner water than the frog’s",
        "A river where the fishing is good all year round",
        "A mountain lake that freezes over every winter"
      ],
      "e": "The frog is left speechless.",
      "target": "The turtle describes the sea, which neither flood nor drought can change"
    },
    {
      "s": 2,
      "q": "What does Zhuangzi not know when he wakes?",
      "options": [
        "Whether he was a man dreaming, or is a butterfly dreaming",
        "Whether butterflies can dream at all, in the way people can",
        "How long he had been asleep before he finally woke up",
        "Why he dreamt of a butterfly and not of a bird"
      ],
      "e": "He reports his uncertainty without distress.",
      "target": "He reports that he does not know"
    },
    {
      "s": 2,
      "q": "How do most modern translators render the last words of the butterfly passage?",
      "options": [
        "The transformation of things",
        "The passing of a soul into another body",
        "The end of all dreaming",
        "The return to the true self"
      ],
      "e": "Giles renders them as metempsychosis.",
      "target": "Most modern translators render the Chinese, wu hua, as the transformation of things."
    },
    {
      "s": 2,
      "q": "How does Zhuangzi react to not knowing whether he is dreaming?",
      "options": [
        "He moves on without distress.",
        "He sets out to prove that he is awake.",
        "He decides that nothing exists at all.",
        "He asks Hui Shi to settle the matter."
      ],
      "e": "He leaves the question open.",
      "target": "He reports that he does not know, and moves on without distress."
    },
    {
      "s": 2,
      "q": "On the transformation reading, what is the butterfly story about?",
      "options": [
        "Change: one passing form turning into another",
        "The immortality of the individual soul",
        "The cruelty of insects to one another",
        "The difference between rulers and subjects"
      ],
      "e": "Zhuangzi and the butterfly are two passing forms.",
      "target": "On that reading the story is about change"
    },
    {
      "s": 3,
      "q": "Why has the cook’s blade stayed sharp for nineteen years?",
      "options": [
        "He follows the ox’s natural joints and never forces it.",
        "He sharpens it every single morning before he starts work.",
        "He cuts only soft meat, and never touches bone or sinew.",
        "It was forged by a famous master from a special steel."
      ],
      "e": "A good cook cuts and an ordinary cook hacks; this cook slips his blade into the spaces.",
      "target": "he follows its natural joints and spaces, and the blade never dulls"
    },
    {
      "s": 3,
      "q": "What changed after the cook’s first three years?",
      "options": [
        "He no longer saw whole oxen.",
        "He bought a much better chopper.",
        "He began to cut with his eyes shut.",
        "He started to work faster than others."
      ],
      "e": "He saw the ox in its parts and spaces.",
      "target": "After three years he no longer saw whole oxen"
    },
    {
      "s": 3,
      "q": "What does the cook do at a difficult place?",
      "options": [
        "He slows down and moves with great care.",
        "He hacks through as quickly as he can.",
        "He skips that part and moves on.",
        "He hands the work to an apprentice."
      ],
      "e": "Even mastery stays alert.",
      "target": "When he comes to a difficult place, he slows down"
    },
    {
      "s": 3,
      "q": "What does the ruler learn from the cook?",
      "options": [
        "How to nourish life",
        "How to cook an ox",
        "How to win wars",
        "How to choose his ministers"
      ],
      "e": "The skill is a model for living.",
      "target": "from the cook he has learned how to nourish life"
    },
    {
      "s": 4,
      "q": "What is Hui Shi’s objection on the bridge?",
      "options": [
        "Zhuangzi is not a fish, so he cannot know what fish enjoy.",
        "Fish cannot feel pleasure, being cold-blooded creatures.",
        "Zhuangzi misread the movement of the fish in the river.",
        "Only a sage can know the minds of other people."
      ],
      "e": "He applies the same principle to himself and Zhuangzi.",
      "target": "Hui Shi’s objection is that Zhuangzi, not being a fish, cannot know what fish enjoy."
    },
    {
      "s": 4,
      "q": "How does Zhuangzi finally answer?",
      "options": [
        "He knew it here, standing on the bridge.",
        "He admits that he cannot know it at all.",
        "He says that he was once a fish himself.",
        "He says the fish told him what they felt."
      ],
      "e": "‘How do you know’ can also mean ‘from where do you know’.",
      "target": "he knew it here, standing on the bridge"
    },
    {
      "s": 5,
      "q": "Why was Hui Shi shocked at Zhuangzi after his wife died?",
      "options": [
        "Zhuangzi was drumming on a bowl and singing.",
        "Zhuangzi had refused to attend the funeral.",
        "Zhuangzi had married again within the week.",
        "Zhuangzi blamed Hui Shi for her death."
      ],
      "e": "Not shedding a tear would be bad enough, Hui Shi says.",
      "target": "He finds his friend sitting on the ground, drumming on a bowl and singing."
    },
    {
      "s": 5,
      "q": "Why does Zhuangzi refrain from weeping?",
      "options": [
        "Her death is part of the same change as the seasons.",
        "He believes she will return to life next spring.",
        "Weeping is forbidden by the rules of ritual.",
        "He never loved her and felt nothing at all."
      ],
      "e": "He grieved at first, and then he thought it through.",
      "target": "she has returned to it, as spring turns to summer"
    }
  ],
  "cynics": [
    {
      "s": 0,
      "q": "Where did Diogenes sleep, according to the stories?",
      "options": [
        "In a large storage jar in the open",
        "In a cave on the hills outside Athens",
        "In the house of a wealthy patron",
        "In the temple of Apollo at Delphi"
      ],
      "e": "He owned almost nothing.",
      "target": "slept in a large storage jar in the open"
    },
    {
      "s": 0,
      "q": "Why did Diogenes leave Sinope, on one account?",
      "options": [
        "The coinage was defaced, by his father or by him.",
        "He was sent away to study with Plato in Athens.",
        "The city was destroyed in a war with Persia.",
        "He was chosen to found a colony overseas."
      ],
      "e": "Diogenes Laertius gives several versions.",
      "target": "Even the story of how he left home is uncertain"
    },
    {
      "s": 0,
      "q": "What did ‘defacing the currency’ come to stand for?",
      "options": [
        "Showing accepted customs to be counterfeit",
        "Stealing from the city’s public treasury",
        "Refusing to pay taxes to the king",
        "Inventing a new kind of money for Athens"
      ],
      "e": "Nomisma, currency, comes from nomos, custom.",
      "target": "he took the customs everyone accepted and showed them to be counterfeit"
    },
    {
      "s": 0,
      "q": "Why do modern scholars doubt that Diogenes studied with Antisthenes?",
      "options": [
        "Antisthenes probably died about when Diogenes arrived.",
        "Antisthenes lived in Sparta and never visited Athens.",
        "Diogenes wrote that he had never had any teacher.",
        "Antisthenes was born long after Diogenes had died."
      ],
      "e": "Plato and Xenophon also never call Antisthenes a dog.",
      "target": "Modern scholars treat that line of descent with suspicion."
    },
    {
      "s": 1,
      "q": "Where does the name Cynic come from?",
      "options": [
        "The Greek kynikos, dog-like",
        "The Greek kosmos, the world",
        "A district of Athens called Cynia",
        "The name of Diogenes’ first teacher"
      ],
      "e": "He ate and slept in public without shame, as dogs do.",
      "target": "The name Cynic comes from the Greek kynikos, dog-like."
    },
    {
      "s": 1,
      "q": "What did Diogenes learn from the mouse?",
      "options": [
        "It needed none of the comforts people think necessary.",
        "It could survive on almost any kind of food at all.",
        "It was afraid of the dark, and of open spaces.",
        "It lived in the same storage jar he later used."
      ],
      "e": "It sought no bed and did not keep to the dark.",
      "target": "Diogenes Laertius tells how Diogenes learned this."
    },
    {
      "s": 1,
      "q": "How did Diogenes use the contrast between nature and convention?",
      "options": [
        "Convention is arbitrary, so wealth and rank are worthless.",
        "Nature is cruel, so we need strong laws to protect us.",
        "The strong should take more, as Callicles had argued.",
        "Customs come from the gods and should all be obeyed."
      ],
      "e": "Callicles used the same contrast the other way.",
      "target": "Diogenes used it the other way"
    },
    {
      "s": 1,
      "q": "Why did Diogenes say wanting nothing makes a person like the gods?",
      "options": [
        "It is a property of the gods to want nothing.",
        "The gods live in jars, as he did himself.",
        "The gods give everything away to mortals.",
        "Only the gods could live as he lived."
      ],
      "e": "So a person who wants nothing is godlike.",
      "target": "Nature needs very little."
    },
    {
      "s": 2,
      "q": "Why did Diogenes bring a plucked chicken to Plato’s school?",
      "options": [
        "It met Plato’s definition of a human being.",
        "He wanted to sell it to pay for his lessons.",
        "Plato had asked for an animal to dissect.",
        "He meant to sacrifice it to the gods there."
      ],
      "e": "A two-footed, featherless animal.",
      "target": "A definition that a chicken can satisfy is a bad definition"
    },
    {
      "s": 2,
      "q": "What does Diogenes say about tableness and cupness?",
      "options": [
        "He sees a table and a cup, but no tableness.",
        "He sees tableness more clearly than tables.",
        "He thinks tableness is a kind of cup.",
        "He says only Plato can see the Forms."
      ],
      "e": "Diogenes stands for the view that only individual things exist.",
      "target": "Diogenes stands for the plain view that only individual things exist"
    },
    {
      "s": 2,
      "q": "Why did Diogenes carry a lamp in daylight?",
      "options": [
        "He was looking for a human being.",
        "He was afraid of the dark streets.",
        "He wanted to read in the agora.",
        "He was lighting a sacrifice."
      ],
      "e": "He probably meant that the people around him were not yet fully human.",
      "target": "he was looking for a human being"
    },
    {
      "s": 2,
      "q": "How does Plato answer Diogenes about tableness?",
      "options": [
        "Diogenes has eyes for tables but lacks the intellect for tableness.",
        "Tableness is only a word, so Diogenes is right not to see it.",
        "Tables and cups are themselves Forms, so Diogenes sees them.",
        "Diogenes should look harder at tables until tableness appears."
      ],
      "e": "Plato says Diogenes lacks the intelligence to see more.",
      "target": "Diogenes stands for the plain view that only individual things exist"
    },
    {
      "s": 3,
      "q": "What did Diogenes ask of Alexander, in the best-known story?",
      "options": [
        "To stop blocking his sun",
        "To give him a new cloak",
        "To take him to India",
        "To free all the slaves"
      ],
      "e": "Alexander had offered any favour he chose.",
      "target": "The most famous stories put Diogenes beside the most powerful man of his age."
    },
    {
      "s": 3,
      "q": "What is parrhēsia?",
      "options": [
        "Freedom of speech, saying what you think to anyone",
        "Freedom from all pain, in body and in mind",
        "Freedom to travel between cities without papers",
        "Freedom from the duty to serve in the army"
      ],
      "e": "A man who needs nothing has no reason to flatter.",
      "target": "freedom of speech, parrhēsia"
    },
    {
      "s": 3,
      "q": "Why is the Cynic free, according to the argument in the lesson?",
      "options": [
        "He needs nothing that others can give or take away.",
        "He has enough money to live however he pleases.",
        "The laws of Athens protect philosophers from kings.",
        "Alexander had promised never to do him any harm."
      ],
      "e": "Nobody can control a person who needs nothing from them.",
      "target": "A man who needs nothing from Alexander has no reason to flatter him."
    },
    {
      "s": 4,
      "q": "What did Diogenes answer when asked where he came from?",
      "options": [
        "A citizen of the world",
        "A citizen of Sinope",
        "A citizen of Athens",
        "A citizen of Corinth"
      ],
      "e": "The Greek word is kosmopolitēs.",
      "target": "The Greek word is kosmopolitēs, the source of cosmopolitan."
    },
    {
      "s": 4,
      "q": "Who was Hipparchia?",
      "options": [
        "A woman who married Crates and lived as a Cynic",
        "Diogenes’ sister, who ran the family bank in Sinope",
        "A priestess who gave Diogenes his oracle at Delphi",
        "Alexander’s mother, who admired Diogenes greatly"
      ],
      "e": "She argued in public, as almost no Greek woman of her time did.",
      "target": "Hipparchia, the first woman Cynic philosopher we know of, turned down richer suitors, insisted on marrying Crates"
    },
    {
      "s": 5,
      "q": "How did Zeno of Citium come to study with Crates?",
      "options": [
        "After a shipwreck, a bookseller pointed Crates out to him.",
        "His father sent him to Athens with letters for the Cynics.",
        "He heard Crates lecture at the Olympic games one summer.",
        "He was captured by pirates and sold to Crates as a slave."
      ],
      "e": "He had been trading in purple dye.",
      "target": "He tells what happened next."
    },
    {
      "s": 5,
      "q": "What did the Stoics keep from the Cynics, and what did they drop?",
      "options": [
        "Kept: virtue is enough for happiness. Later dropped: shamelessness.",
        "Kept: the shamelessness. Dropped: virtue as the only good.",
        "Kept: living in a jar. Dropped: citizenship of the world.",
        "Kept: everything. Added: pleasure as the goal of life."
      ],
      "e": "Later Stoics held Diogenes up as a model.",
      "target": "Later Stoics softened the shamelessness or dropped it"
    },
    {
      "s": 5,
      "q": "What criticism did people make of the Cynics?",
      "options": [
        "They were beggars who mistook rudeness for wisdom.",
        "They were too rich to understand ordinary life.",
        "They spent all their time on abstract logic.",
        "They refused to talk to anyone in public."
      ],
      "e": "Many later Cynics gave them grounds.",
      "target": "Critics saw them as beggars who mistook rudeness for wisdom"
    }
  ],
  "garden": [
    {
      "s": 0,
      "q": "What was unusual about who could join Epicurus’ Garden?",
      "options": [
        "Women and slaves were reported among its members.",
        "Only citizens of Samos could join.",
        "Members had to give all their property to the school.",
        "Only those who had first studied with Plato could join."
      ],
      "e": "Almost no other ancient school admitted women and slaves.",
      "target": "ancient sources report that women and slaves were among them"
    },
    {
      "s": 0,
      "q": "Why does Epicurus ask a friend for a little pot of cheese?",
      "options": [
        "So he can have a feast whenever he likes",
        "To sell it in the market to pay for the Garden",
        "To offer it to the gods at a festival",
        "To share it with the slaves who worked in the Garden"
      ],
      "e": "For someone used to bread and water, a little cheese is a feast.",
      "target": "so that he can have a feast whenever he likes"
    },
    {
      "s": 0,
      "q": "What did Epicurus’ enemies wrongly take his teaching about pleasure to mean?",
      "options": [
        "Feasting and orgies",
        "Mathematics and astronomy",
        "Fasting and prayer",
        "Avoiding all bodily pleasure"
      ],
      "e": "The real Garden was frugal; the rumours survive in the word epicure.",
      "target": "his enemies took that to mean feasting and orgies"
    },
    {
      "s": 1,
      "q": "Where does most of what we read by Epicurus today come from?",
      "options": [
        "Diogenes Laertius, who copied his letters and maxims",
        "The complete On Nature, in thirty-seven books",
        "Plato’s dialogues, in which Epicurus appears",
        "Lucretius’ Latin poem, which quotes his letters"
      ],
      "e": "Nearly all of Epicurus’ writing is lost; Diogenes Laertius preserved key texts.",
      "target": "Most of what we read today comes from one ancient biographer, Diogenes Laertius"
    },
    {
      "s": 1,
      "q": "Why does Lucretius compare his poem to honey on the rim of a cup?",
      "options": [
        "Poetry makes a bitter teaching easier to take.",
        "He kept bees in a garden of his own.",
        "Epicurus loved sweet food.",
        "Pleasure is the only good, and honey is the sweetest pleasure there is."
      ],
      "e": "Doctors smeared honey so children would drink bitter medicine.",
      "target": "Lucretius says he sweetens the medicine with poetry"
    },
    {
      "s": 1,
      "q": "Which item belongs to the Epicurean fourfold cure?",
      "options": [
        "Death is nothing to worry about.",
        "Death ends every good, and so it is right to fear it.",
        "The gods watch over us and punish the wicked.",
        "The good is hard to get but worth the effort."
      ],
      "e": "The cure: the gods are nothing to fear, death nothing to worry about, the good easy to get, the terrible easy to endure.",
      "target": "death is nothing to worry about"
    },
    {
      "s": 2,
      "q": "What does Epicurus mean by pleasure, above all?",
      "options": [
        "The absence of pain in the body and disturbance in the mind",
        "The most intense sensations available",
        "Whatever a person happens to want at the moment",
        "Any pleasure at all, as long as you can afford it"
      ],
      "e": "The highest pleasure is a settled state, which luxuries only vary.",
      "target": "the absence of pain in the body and of disturbance in the mind"
    },
    {
      "s": 2,
      "q": "What is ataraxia?",
      "options": [
        "Freedom from mental disturbance",
        "A kind of atom that cannot be divided",
        "The pleasure of eating well",
        "Freedom from all bodily desire"
      ],
      "e": "Ataraxia is the untroubled mind Epicurus aimed at.",
      "target": "His word for an untroubled mind is ataraxia, freedom from disturbance."
    },
    {
      "s": 2,
      "q": "Which desire does Epicurus classify as empty?",
      "options": [
        "The desire for fame",
        "The desire for food",
        "The desire for shelter",
        "The desire for friendship"
      ],
      "e": "Empty desires come from false beliefs about what we need to be safe and happy.",
      "target": "such as the belief that you need fame, power or endless wealth to be safe and happy"
    },
    {
      "s": 2,
      "q": "What is the key difference between natural and empty desires?",
      "options": [
        "Natural desires have a limit; empty ones never do.",
        "Empty desires are for things that harm the body.",
        "Natural desires are harder to satisfy.",
        "Natural desires come from the body; empty ones come from the gods."
      ],
      "e": "A meal satisfies hunger, but no amount of fame stops the desire for more.",
      "target": "Empty desires have no limit at all."
    },
    {
      "s": 2,
      "q": "Why does Epicurus think simple living leads to pleasure?",
      "options": [
        "It is cheap, easy to secure and leaves you free.",
        "Suffering now makes later pleasures sweeter.",
        "The gods reward those who live simply.",
        "Simple food is healthier, and health is the highest good."
      ],
      "e": "Satisfying limited, natural desires is within reach for nearly everyone.",
      "target": "It costs little, it is easy to secure, and it leaves you free."
    },
    {
      "s": 3,
      "q": "What is the first premise of Epicurus’ argument about death?",
      "options": [
        "All good and bad lies in sensation.",
        "What we cannot feel can still be bad for us.",
        "Death is painful.",
        "The gods punish the wicked after death."
      ],
      "e": "If good and bad require sensation, the end of sensation cannot be bad.",
      "target": "All good and bad, he says, lies in sensation."
    },
    {
      "s": 3,
      "q": "“When we exist, death is not present, and when death is present, we no longer exist.” What follows?",
      "options": [
        "Death and the person it supposedly harms never meet.",
        "Death is a great harm, but a brief one.",
        "We should fear death more than we do.",
        "We exist after death, but in a different form."
      ],
      "e": "There is no moment at which a subject exists to be harmed by death.",
      "target": "There is never a moment at which death and the person it supposedly harms are in the same place."
    },
    {
      "s": 3,
      "q": "Why does the Epicurean argument depend on atomism?",
      "options": [
        "The mind is made of atoms that scatter at death, leaving nothing to feel.",
        "The mind’s atoms leave the body and live on elsewhere, free of pain.",
        "Atoms never change, so the person they make up never really dies.",
        "Atoms are too small to be harmed, so the person they make up cannot be harmed either."
      ],
      "e": "Without an afterlife, there is nothing after death to fear.",
      "target": "When a person dies, the atoms of the mind scatter, and nothing is left to feel anything."
    },
    {
      "s": 3,
      "q": "What is Lucretius’ symmetry argument?",
      "options": [
        "The time after death mirrors the time before birth, which never troubled us.",
        "Life and death last equally long.",
        "We should fear birth as much as death.",
        "Every life has as much pleasure as pain, so it comes out even in the end."
      ],
      "e": "If the time before birth was nothing to you, so is the time after death.",
      "target": "The time after your death is a mirror of the time before your birth."
    },
    {
      "s": 3,
      "q": "Why does Lucretius mention the war between Carthage and Rome?",
      "options": [
        "It happened before you were born, and it could not touch you.",
        "It shows that even great empires fall, so death comes to everything.",
        "It proves that death is painful.",
        "It shows how many people can die in a single war."
      ],
      "e": "Great events before your birth were nothing to you because you did not exist.",
      "target": "Nothing at all could reach you then, because you did not yet exist."
    },
    {
      "s": 4,
      "q": "What is Thomas Nagel’s objection to Epicurus?",
      "options": [
        "Death can harm by depriving a person of goods they would have had.",
        "Fearing death in advance is itself a harm.",
        "Death is bad only for those who believe in an afterlife.",
        "Death harms the people left behind, so it is bad even if it cannot harm the dead."
      ],
      "e": "A harm need not be felt, so loss of future goods can be bad for you.",
      "target": "death can be bad for a person by depriving them of the good things they would otherwise have had"
    },
    {
      "s": 4,
      "q": "Why does Nagel mention being mocked behind your back?",
      "options": [
        "It is a harm you never feel.",
        "It shows friends are unreliable.",
        "It shows that a harm counts only once you find out about it.",
        "It shows that reputation is the most important good a person has."
      ],
      "e": "If unfelt harms exist, death could be one of them.",
      "target": "it is bad for you even if you never find out"
    },
    {
      "s": 4,
      "q": "What question do defenders of Epicurus press against the deprivation view?",
      "options": [
        "When exactly does the harm happen?",
        "Is the time before birth really like the time after death?",
        "Why do people grieve?",
        "Is it ever reasonable to want to live for ever?"
      ],
      "e": "Before death nothing is lost yet; after death no one is left to lose it.",
      "target": "Defenders of Epicurus ask when exactly this harm happens."
    },
    {
      "s": 4,
      "q": "What do the Epicurean arguments leave untouched?",
      "options": [
        "The process of dying and grief for others",
        "The state of being dead",
        "The claim that being dead cannot harm you",
        "The fear of no longer existing"
      ],
      "e": "Both arguments concern being dead, and Epicurus aimed narrowly at the dread of not existing.",
      "target": "Neither addresses the process of dying, which can be painful, or grief for people we lose."
    }
  ],
  "stoics": [
    {
      "s": 0,
      "q": "Under what circumstances did Marcus Aurelius write the Meditations?",
      "options": [
        "As private notes to himself while emperor, often on campaign",
        "As a public speech to the Senate",
        "As a history of his wars on the Danube",
        "As letters to his son and heir, written to prepare him for ruling the empire"
      ],
      "e": "The notes were never meant for publication; their title means To Himself.",
      "target": "The notes were never meant for publication."
    },
    {
      "s": 0,
      "q": "Why, according to Marcus, do difficult people behave badly?",
      "options": [
        "They do not know what is good and bad.",
        "They are naturally evil.",
        "The gods are punishing them.",
        "They have been treated badly by others and are passing it on."
      ],
      "e": "Their faults come from ignorance, which is why Marcus treats them as kin.",
      "target": "They are like this because they do not know what is good and bad."
    },
    {
      "s": 0,
      "q": "Why does Marcus say difficult people cannot harm him?",
      "options": [
        "None of them can make him do wrong.",
        "He has guards to protect him.",
        "He has trained himself to feel nothing when people are rude.",
        "He is emperor, so nobody dares to act against him."
      ],
      "e": "For a Stoic, the only real harm is doing wrong, which is up to Marcus alone.",
      "target": "none of them can harm me, since none of them can make me do wrong"
    },
    {
      "s": 0,
      "q": "What do feet, hands and eyelids illustrate in Marcus’s note?",
      "options": [
        "People are made to work together.",
        "The body matters more than the mind.",
        "Each person should work alone.",
        "Each part of the body has its own job and should keep to it."
      ],
      "e": "Turning away from others in irritation goes against our nature as cooperative beings.",
      "target": "We are made to work together, Marcus writes, like feet, hands, eyelids, or the upper and lower rows of teeth."
    },
    {
      "s": 1,
      "q": "Where does the name Stoic come from?",
      "options": [
        "The Painted Porch where Zeno taught",
        "A Greek word meaning endurance of pain",
        "The founder’s family name",
        "The island where the school began"
      ],
      "e": "Zeno taught in the Stoa Poikile, a painted colonnade.",
      "target": "the Stoa Poikile or Painted Porch, and the school was named after it"
    },
    {
      "s": 1,
      "q": "How do we know Epictetus’ teaching?",
      "options": [
        "His student Arrian recorded his lectures.",
        "From the books he wrote in exile",
        "From Seneca’s letters, which report his sayings",
        "From Marcus Aurelius’ notes about him"
      ],
      "e": "Epictetus wrote nothing; Arrian produced the Discourses and Handbook.",
      "target": "His student Arrian recorded his lectures as the Discourses and condensed them into a short Handbook."
    },
    {
      "s": 1,
      "q": "Why did Stoics say their philosophy suited a slave and an emperor equally?",
      "options": [
        "It located the good in what nobody can take from you.",
        "It taught that rank does not exist.",
        "It taught that a slave and an emperor have the same duties.",
        "It promised that the gods favour slaves and emperors alike."
      ],
      "e": "If the good lies in your own choices, social position cannot touch it.",
      "target": "it located the good in the one thing nobody can take from you"
    },
    {
      "s": 2,
      "q": "Which of these is up to us, according to Epictetus?",
      "options": [
        "Our judgments",
        "Our reputations",
        "Our bodies",
        "Our possessions"
      ],
      "e": "Judgments, intentions, desires and aversions are our own doing.",
      "target": "Up to us are our judgments, our intentions, our desires and aversions"
    },
    {
      "s": 2,
      "q": "What happens if you set your heart on someone’s approval?",
      "options": [
        "You hand your happiness to whoever controls it.",
        "You learn to deserve the approval you want.",
        "You become more useful to the people around you.",
        "You learn to judge yourself as others do."
      ],
      "e": "Approval is outside your control, so your happiness becomes dependent on others.",
      "target": "you have handed your happiness to whoever controls it"
    },
    {
      "s": 2,
      "q": "What, according to Epictetus, upsets people?",
      "options": [
        "Their judgments about things",
        "The things that happen to them",
        "The anger of the gods",
        "Other people’s actions"
      ],
      "e": "Death is nothing terrible; the judgment that it is terrible is what upsets us.",
      "target": "What upsets people, he says, are their judgments about things."
    },
    {
      "s": 2,
      "q": "Why does Epictetus mention Socrates in discussing death?",
      "options": [
        "Socrates did not find death terrible, so death itself cannot be terrible.",
        "Socrates died bravely, so a brave death is the best death.",
        "Socrates was put to death unjustly, which shows death is an evil.",
        "Socrates had proved in his last conversation that the soul survives death and is rewarded."
      ],
      "e": "If death were terrible in itself, Socrates would have found it so.",
      "target": "Epictetus points to Socrates, who met death calmly"
    },
    {
      "s": 2,
      "q": "Someone shouts an insult at you. What does Epictetus say provoked you?",
      "options": [
        "Your own judgment that the abuse is an injury",
        "The other person’s words",
        "Your failure to avoid the person in time",
        "The other person’s intention to hurt you"
      ],
      "e": "The insult is a sound; whether it wounds depends on your judgment.",
      "target": "remember that it is your own judgment that the abuse is an injury which has provoked you"
    },
    {
      "s": 3,
      "q": "What did the Stoics mean by living in agreement with nature?",
      "options": [
        "Living as a rational part of a rational whole",
        "Living as other animals do, by instinct",
        "Following your natural impulses",
        "Living without luxury or comfort"
      ],
      "e": "The universe is ordered by reason, which humans share.",
      "target": "living as a rational part of a rational whole"
    },
    {
      "s": 3,
      "q": "How do the Stoics classify health and wealth?",
      "options": [
        "As indifferents, some of them preferred",
        "As the highest goods",
        "As evils",
        "As goods, but lesser goods than virtue"
      ],
      "e": "Only virtue is good; health is preferred but makes no difference to living well.",
      "target": "Everything else, including health, wealth and even life itself, is indifferent"
    },
    {
      "s": 3,
      "q": "What is a violent emotion, on the Stoic theory?",
      "options": [
        "A judgment: the mind’s assent to an impression",
        "A bodily reflex beyond control",
        "A disease of the body that reason cannot reach",
        "A feeling that happens before any judgment"
      ],
      "e": "Fear, grief and rage are judgments that something terrible or wonderful is happening.",
      "target": "A violent emotion, such as fear, grief or rage, is a judgment"
    },
    {
      "s": 3,
      "q": "What did Seneca allow for before an emotion proper begins?",
      "options": [
        "An involuntary first jolt that comes before judgment",
        "A period of prayer",
        "A long argument with oneself",
        "A moment of full anger for which nobody can be blamed"
      ],
      "e": "A start of alarm is involuntary; the emotion begins with the mind’s agreement.",
      "target": "Seneca allowed for an involuntary first jolt"
    },
    {
      "s": 4,
      "q": "Why does Epictetus advise reminding yourself that your child is mortal?",
      "options": [
        "So that its death will not overturn you",
        "Because children are indifferent and unloved",
        "To make the child behave",
        "So that you love the child less while it lives"
      ],
      "e": "Many readers find this cold; it is meant to keep love from becoming dependence on fortune.",
      "target": "so that its death will not overturn them"
    },
    {
      "s": 4,
      "q": "How can a Stoic who values only virtue still owe others care?",
      "options": [
        "Caring for others is part of acting well, which is up to us.",
        "Stoics owe others nothing.",
        "Care is only a preferred indifferent.",
        "The law of the empire requires it of every citizen."
      ],
      "e": "Roles bring duties, and fulfilling them is virtue.",
      "target": "Caring for others is itself part of acting well, which is up to us."
    },
    {
      "s": 4,
      "q": "What makes all people kin, on the Stoic view?",
      "options": [
        "Every human being shares in reason.",
        "Everyone needs the same things to survive.",
        "Everyone lives in the same empire.",
        "Everyone feels the same emotions."
      ],
      "e": "Shared reason makes the whole world a single city.",
      "target": "every human being shares in reason, which makes all people kin"
    },
    {
      "s": 4,
      "q": "What does Cicero’s archer illustrate?",
      "options": [
        "A Stoic tries hard for good outcomes but stakes happiness only on the effort.",
        "A Stoic should keep practising until success is certain.",
        "Outcomes are all that matter.",
        "A Stoic should not aim at any outcome at all, since outcomes are not up to us."
      ],
      "e": "The archer’s task is the effort; where the arrow lands depends partly on things outside his control.",
      "target": "The archer does everything in his power to hit the target, and that effort is his whole task"
    }
  ],
  "skeptics": [
    {
      "s": 0,
      "q": "What was Pyrrho’s first trade?",
      "options": [
        "Painter",
        "Doctor",
        "Soldier",
        "Banker"
      ],
      "e": "Diogenes Laertius also mentions a picture of his in the gymnasium at Elis.",
      "target": "He started out as a painter."
    },
    {
      "s": 0,
      "q": "Whom did Pyrrho travel with to India?",
      "options": [
        "The philosopher Anaxarchus, on Alexander’s expedition",
        "The historian Herodotus, on a merchant’s trading voyage",
        "His teacher Socrates, on a mission for the Athenians",
        "The Stoic Zeno, on a journey to buy books in the east"
      ],
      "e": "In India they are said to have met the gymnosophists.",
      "target": "He then joined Alexander’s expedition to the east with the philosopher Anaxarchus"
    },
    {
      "s": 0,
      "q": "What does Bett say about the claim that India shaped Pyrrho’s thought?",
      "options": [
        "It is unclear what basis, if any, the claim has.",
        "It was invented by Sextus centuries later.",
        "Pyrrho states it himself in his surviving book.",
        "It is confirmed by Indian records of the visit."
      ],
      "e": "Christopher Beckwith argues for Buddhist influence; the question remains open.",
      "target": "Richard Bett, whose account this module follows"
    },
    {
      "s": 0,
      "q": "Through whom does most of our knowledge of Pyrrho come?",
      "options": [
        "His follower Timon of Phlius",
        "His own collected letters",
        "His student Epicurus of Samos",
        "The historian Thucydides"
      ],
      "e": "Pyrrho wrote nothing that survives.",
      "target": "Pyrrho wrote nothing that survives."
    },
    {
      "s": 1,
      "q": "What three words does Aristocles’ report apply to things?",
      "options": [
        "Indifferent, unstable and undecidable",
        "Eternal, unchanging and indivisible",
        "Hot, cold, wet and dry, in turn",
        "Made of atoms moving in the void"
      ],
      "e": "Adiaphora, astathmēta, anepikrita.",
      "target": "According to it, things are adiaphora"
    },
    {
      "s": 1,
      "q": "What comes first for the person who takes Pyrrho’s attitude, before ataraxia?",
      "options": [
        "Aphasia, saying nothing definite",
        "Phronēsis, practical wisdom",
        "Anamnesis, recollecting the Forms",
        "Eudaimonia, living a happy life"
      ],
      "e": "Then comes freedom from disturbance.",
      "target": "A person who takes this attitude reaches first aphasia"
    },
    {
      "s": 1,
      "q": "On the metaphysical reading, what did Pyrrho claim?",
      "options": [
        "Things themselves are indeterminate.",
        "We cannot find out what things are.",
        "Only atoms and void really exist.",
        "The senses are always reliable."
      ],
      "e": "Bett defends this reading.",
      "target": "On the metaphysical reading, Pyrrho claimed that things themselves are indeterminate"
    },
    {
      "s": 1,
      "q": "What did Pyrrho do when Anaxarchus fell into a pond?",
      "options": [
        "He walked past, and Anaxarchus praised him for it.",
        "He pulled him out and then lectured him on care.",
        "He jumped in after him and nearly drowned too.",
        "He called for help, and their friends came running."
      ],
      "e": "Anaxarchus praised his indifference.",
      "target": "The pond story shows what Pyrrho’s admirers prized"
    },
    {
      "s": 2,
      "q": "Who revived Pyrrhonism in the first century BCE?",
      "options": [
        "Aenesidemus",
        "Carneades",
        "Chrysippus",
        "Arcesilaus"
      ],
      "e": "He left Plato’s Academy to do it.",
      "target": "Aenesidemus left Plato’s Academy"
    },
    {
      "s": 2,
      "q": "What does Sextus’ surname, Empiricus, mark him as?",
      "options": [
        "A member of the Empiricist school of medicine",
        "A citizen of a city called Empiria in Egypt",
        "A follower of the philosopher Empedocles",
        "A writer of handbooks on farming methods"
      ],
      "e": "He was a doctor.",
      "target": "His surname marks him as a member of the Empiricist school of medicine"
    },
    {
      "s": 2,
      "q": "How does Sextus sort philosophers?",
      "options": [
        "Those who found the truth, those who say it can’t be found, those still looking",
        "Those who write books, those who teach aloud, those who live their teaching",
        "Those who follow Plato, those who follow Aristotle, those who follow Zeno",
        "Those who trust the senses, those who trust reason, those who trust gods"
      ],
      "e": "Dogmatists, Academics and Sceptics.",
      "target": "Sextus opens his Outlines of Pyrrhonism by sorting philosophers into three kinds."
    },
    {
      "s": 2,
      "q": "What is isostheneia?",
      "options": [
        "Equal strength between opposing arguments",
        "Suspension of judgment about everything",
        "Freedom from disturbance of the mind",
        "Agreement among all the philosophers"
      ],
      "e": "For every argument, an opposing one of the same weight.",
      "target": "Isostheneia is equal strength"
    },
    {
      "s": 3,
      "q": "Which example does Sextus give of two appearances in opposition?",
      "options": [
        "A tower that looks round far off and square close up",
        "The order of the heavens against the suffering of the good",
        "Anaxagoras’ argument that snow must really be black",
        "An argument that has not yet been refuted"
      ],
      "e": "The others oppose argument to argument, or argument to appearance.",
      "target": "Two appearances clash"
    },
    {
      "s": 3,
      "q": "What happened when Apelles threw his sponge at the painting?",
      "options": [
        "It made the foam on the horse’s mouth he had failed to paint.",
        "It ruined the painting, and he had to start the whole thing again.",
        "It knocked the easel over and broke his favourite brushes.",
        "It hit his teacher, who then refused to teach him any more."
      ],
      "e": "Ataraxia came the same way, by chance, once the sceptic stopped trying.",
      "target": "The peace arrived when he stopped trying to decide."
    },
    {
      "s": 3,
      "q": "Why is the person who thinks things are good or bad by nature always troubled, according to Sextus?",
      "options": [
        "He suffers without the goods and fears losing them once he has them.",
        "He has never found a teacher who could explain what goodness is.",
        "He spends all his time arguing with people who disagree with him.",
        "He must obey every law, even laws that contradict each other."
      ],
      "e": "Suspend the belief and both troubles shrink.",
      "target": "Then comes the surprise in Sextus’ story."
    },
    {
      "s": 4,
      "q": "What is the charge of apraxia?",
      "options": [
        "Someone who believes nothing cannot act.",
        "Someone who doubts everything cannot speak.",
        "Someone who follows custom cannot think.",
        "Someone who seeks calm cannot feel joy."
      ],
      "e": "Sextus answers it in his chapter on the criterion.",
      "target": "Critics called this the charge of inaction, apraxia."
    },
    {
      "s": 4,
      "q": "Which of these is one of the four ways appearances guide the sceptic’s life?",
      "options": [
        "The tradition of laws and customs",
        "The commands of a philosopher-king",
        "The predictions of the oracle",
        "The study of the stars"
      ],
      "e": "The others are nature, the necessity of the feelings, and the teaching of the arts.",
      "target": "The sceptic acts on appearances."
    },
    {
      "s": 4,
      "q": "What does the sceptic hold back, according to the lesson?",
      "options": [
        "Claims about what things are by nature",
        "Food, drink and other bodily needs",
        "Obedience to the customs of his city",
        "The practice of his trade or craft"
      ],
      "e": "He eats, follows custom and practises his craft.",
      "target": "What he holds back is a further claim"
    },
    {
      "s": 5,
      "q": "Which of these is one of Agrippa’s five modes?",
      "options": [
        "Infinite regress",
        "Differences in animals",
        "Mixtures",
        "Frequency or rarity"
      ],
      "e": "The others belong to the ten older modes.",
      "target": "Five later modes, which Diogenes Laertius credits to Agrippa, are sharper."
    },
    {
      "s": 5,
      "q": "What happened in 1562?",
      "options": [
        "Henri Estienne published a Latin translation of the Outlines.",
        "Montaigne found Sextus’ lost books in a monastery library.",
        "Descartes published his Meditations on First Philosophy.",
        "Pyrrho’s lost poems were found in a library at Elis."
      ],
      "e": "Montaigne read it and carved Sextus’ sayings on his library beams.",
      "target": "when the printer and scholar Henri Estienne published a Latin translation of the Outlines"
    }
  ]
};

// Fill in the blanks in the lesson notes: two of the lesson's own paragraphs per module (section s, paragraph p, counting the
// section's first paragraph as 0), each with the exact words to leave out (each occurs once in its paragraph; tests/classics.py checks).
const COURSE_CLOZE = {
 "foundations": [
  {
   "s": 1,
   "p": 0,
   "blanks": [
    "Metaphysics",
    "what exists",
    "Epistemology",
    "what justifies a belief"
   ]
  },
  {
   "s": 3,
   "p": 2,
   "blanks": [
    "speech acts",
    "a promise",
    "who says it"
   ]
  }
 ],
 "arguments": [
  {
   "s": 1,
   "p": 0,
   "blanks": [
    "Validity",
    "the link",
    "actually true",
    "sound"
   ]
  },
  {
   "s": 2,
   "p": 0,
   "blanks": [
    "their form",
    "modus ponens",
    "modus tollens"
   ]
  }
 ],
 "upanishads": [
  {
   "s": 1,
   "p": 3,
   "blanks": [
    "nyagrodha",
    "subtile essence",
    "the True"
   ]
  },
  {
   "s": 4,
   "p": 2,
   "blanks": [
    "self-knowledge",
    "the knower’s side",
    "a second knower"
   ]
  }
 ],
 "milesians": [
  {
   "s": 1,
   "p": 2,
   "blanks": [
    "archē",
    "a first principle",
    "full of gods",
    "a natural principle"
   ]
  },
  {
   "s": 3,
   "p": 3,
   "blanks": [
    "Thales’ water",
    "apeiron",
    "the boundless",
    "separate out"
   ]
  }
 ],
 "confucius": [
  {
   "s": 2,
   "p": 4,
   "blanks": [
    "golden rule",
    "a restriction",
    "imagination"
   ]
  },
  {
   "s": 5,
   "p": 3,
   "blanks": [
    "avoid being caught",
    "Example and custom",
    "wind moves through grass"
   ]
  }
 ],
 "heraclitus": [
  {
   "s": 3,
   "p": 2,
   "blanks": [
    "never the same",
    "the waters keep changing",
    "a pond"
   ]
  },
  {
   "s": 1,
   "p": 4,
   "blanks": [
    "different creatures",
    "points of view",
    "pull against one another"
   ]
  }
 ],
 "parmenides": [
  {
   "s": 2,
   "p": 2,
   "blanks": [
    "change, motion and division",
    "where it is not",
    "gaps of nothing",
    "unmoving"
   ]
  },
  {
   "s": 1,
   "p": 0,
   "blanks": [
    "two roads",
    "what is not",
    "point it out"
   ]
  }
 ],
 "buddhism": [
  {
   "s": 1,
   "p": 0,
   "blanks": [
    "four noble truths",
    "dukkha",
    "craving",
    "nirvana",
    "eightfold path"
   ]
  },
  {
   "s": 3,
   "p": 3,
   "blanks": [
    "in charge",
    "under your control",
    "turn against you",
    "consciousness"
   ]
  }
 ],
 "atomists": [
  {
   "s": 1,
   "p": 2,
   "blanks": [
    "first premise",
    "full, solid and unchanging",
    "the third premise",
    "moving through it"
   ]
  },
  {
   "s": 4,
   "p": 0,
   "blanks": [
    "Sextus Empiricus",
    "hot and cold and colour",
    "nomos",
    "custom or law"
   ]
  }
 ],
 "sophists": [
  {
   "s": 1,
   "p": 2,
   "blanks": [
    "true for that person",
    "cold for me",
    "further fact",
    "for them"
   ]
  },
  {
   "s": 3,
   "p": 0,
   "blanks": [
    "Nomos",
    "custom or convention",
    "Phusis",
    "Democritus"
   ]
  }
 ],
 "socrates": [
  {
   "s": 2,
   "p": 0,
   "blanks": [
    "elenchus",
    "cross-examination",
    "a definition",
    "contradict"
   ]
  },
  {
   "s": 3,
   "p": 4,
   "blanks": [
    "the gods love it",
    "a consequence of piety",
    "Euthyphro dilemma",
    "what a god commands"
   ]
  }
 ],
 "justice": [
  {
   "s": 0,
   "p": 3,
   "blanks": [
    "Thrasymachus",
    "rhetoric",
    "advantage of the stronger",
    "get away with injustice"
   ]
  },
  {
   "s": 3,
   "p": 0,
   "blanks": [
    "its own work",
    "appetite",
    "Wisdom",
    "courage",
    "moderation"
   ]
  }
 ],
 "cave": [
  {
   "s": 1,
   "p": 0,
   "blanks": [
    "the Forms",
    "beauty itself",
    "participate"
   ]
  },
  {
   "s": 3,
   "p": 0,
   "blanks": [
    "intelligible world",
    "Form of the good",
    "knowable",
    "source of their being"
   ]
  }
 ],
 "causes": [
  {
   "s": 1,
   "p": 1,
   "blanks": [
    "material cause",
    "formal cause",
    "efficient cause",
    "final cause"
   ]
  },
  {
   "s": 3,
   "p": 2,
   "blanks": [
    "potentiality",
    "actuality",
    "sheer nothing",
    "the capacity"
   ]
  }
 ],
 "character": [
  {
   "s": 1,
   "p": 2,
   "blanks": [
    "nutrition and growth",
    "perception",
    "live by reason",
    "activity of the soul",
    "excellence"
   ]
  },
  {
   "s": 3,
   "p": 0,
   "blanks": [
    "a mean",
    "excess",
    "deficiency",
    "cowardice",
    "rashness"
   ]
  }
 ],
 "mencius": [
  {
   "s": 1,
   "p": 2,
   "blanks": [
    "four sprouts",
    "shame and disdain",
    "deference",
    "wisdom"
   ]
  },
  {
   "s": 2,
   "p": 2,
   "blanks": [
    "benevolence",
    "did not see",
    "extend",
    "never sees"
   ]
  }
 ],
 "way": [
  {
   "s": 3,
   "p": 0,
   "blanks": [
    "wuwei",
    "non-action",
    "without forcing",
    "small fish"
   ]
  },
  {
   "s": 1,
   "p": 2,
   "blanks": [
    "the ugly",
    "easy",
    "its opposite",
    "drawing the lines"
   ]
  }
 ],
 "zhuangzi": [
  {
   "s": 3,
   "p": 2,
   "blanks": [
    "natural joints",
    "wuwei",
    "effortless",
    "years of practice"
   ]
  },
  {
   "s": 2,
   "p": 2,
   "blanks": [
    "metempsychosis",
    "wu hua",
    "the transformation of things",
    "two passing forms"
   ]
  }
 ],
 "cynics": [
  {
   "s": 0,
   "p": 3,
   "blanks": [
    "political currency",
    "nomisma",
    "nomos",
    "counterfeit"
   ]
  },
  {
   "s": 4,
   "p": 2,
   "blanks": [
    "kosmopolitēs",
    "cosmopolitan",
    "the cosmos",
    "nature"
   ]
  }
 ],
 "garden": [
  {
   "s": 2,
   "p": 1,
   "blanks": [
    "Letter to Menoeceus",
    "natural and necessary",
    "natural but unnecessary",
    "empty",
    "false beliefs"
   ]
  },
  {
   "s": 3,
   "p": 0,
   "blanks": [
    "the end of sensation",
    "nothing to us",
    "we no longer exist"
   ]
  }
 ],
 "stoics": [
  {
   "s": 2,
   "p": 0,
   "blanks": [
    "Handbook",
    "our judgments",
    "our bodies",
    "by nature free"
   ]
  },
  {
   "s": 3,
   "p": 2,
   "blanks": [
    "the only good",
    "the only evil",
    "indifferents",
    "naturally preferred"
   ]
  }
 ],
 "skeptics": [
  {
   "s": 2,
   "p": 5,
   "blanks": [
    "Isostheneia",
    "Epochē",
    "Ataraxia",
    "neither affirms nor denies"
   ]
  },
  {
   "s": 4,
   "p": 2,
   "blanks": [
    "appearances",
    "custom",
    "craft",
    "theories"
   ]
  }
 ]
};
