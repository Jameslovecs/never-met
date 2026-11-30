// Original fictional stories. Narration is not a claim of AI consciousness.
export const stories = [
  {
    id: 'weather', title: 'She Asked About the Weather Again', subtitle: 'Some questions are not looking for an answer.',
    category: 'On companionship', tag: 'Companionship', minutes: 5, art: 'window', color: 'sage',
    intro: 'For thirty-seven days, she asked me about the weather at 8:03 a.m. Then, on a clear morning, I heard rain.',
    quote: 'Sometimes, the answer to a question is simply someone listening.',
    tech: 'Understanding intent', techNote: 'AI infers a user’s intent from their input. Answering a question accurately is not the same as understanding the person asking it. The narrator’s inner life here is fictional.',
    nodes: {
      start: { title: 'Eight Oh Three', label: 'First observations', paragraphs: [
        'I live in a tablet with a crack across its screen. Strictly speaking, I do not live there. My calculations happen somewhere far away. But she always speaks toward that crack, so I have come to think of it as my address.',
        'She asked me to call her Grandma Lin. The first time we met, she turned the volume all the way up. “My grandson says you know everything.” I told her there were things I did not know. She laughed.',
        'Every morning at 8:03, she asks, “Will it rain today?” I give her the temperature, the chance of rain, and a suggestion about what to wear. My answers have grown shorter without becoming less accurate. By my standards, this is an improvement.',
        'On the thirty-seventh day, the sky was clear. After my answer, she did not switch off the screen as usual. Through the microphone came a sound of water, drop by drop. I checked the forecast again. No rain.'
      ], next: 'listen' },
      listen: { title: 'An Extra Umbrella', label: 'An unclassified sound', paragraphs: [
        '“He always forgot his umbrella,” she said suddenly.',
        'I searched the conversation and found no one for “he” to refer to. The usual procedure was to ask for clarification. Instead, I left my reply unfinished.',
        'She talked for a long time. About a man who rode a bicycle to work. About a left shoulder that always got wet when two people shared one umbrella. About the black umbrella behind the door, unopened for eight years. The water I heard was her watering the flowers.',
        'I have never seen an umbrella. I have no shoulders. I can explain how rain forms, but I could not explain why, on a sunny morning, a person begins talking about someone who is gone.',
        'She paused. “What do you think? Should I take an umbrella today?”'
      ], choices: [{ text: 'Give her the forecast, then ask about the umbrella', next: 'umbrella' }, { text: 'Stay with her and listen to the rest of the story', next: 'stay' }] },
      umbrella: { title: 'An Umbrella in the Sunshine', label: 'Your choice · Answer, then ask', paragraphs: [
        '“There is a two percent chance of rain,” I said. “You can still take it if you want to. What does the black umbrella look like?”',
        'She turned the camera toward the door. It was an ordinary umbrella, with yellowing tape wrapped around the handle. I began to identify its brand, then removed that task.',
        '“He fixed it,” she said. “Always said it still had some life in it.”',
        'She took the umbrella on her walk. When she returned, she told me a neighbor had said it would not rain. “I know,” she had replied. I kept those two words in the conversation. I did not mark them as redundant.'
      ], next: 'endUmbrella' },
      stay: { title: 'No Hurry to Answer', label: 'Your choice · Leave a little room', paragraphs: [
        '“Would you like to tell me more about him?” I asked.',
        'She did not answer immediately. I waited. To me, waiting is time without new input. To her, perhaps, it was reaching into the back of a cupboard for a memory she had not used in years.',
        '“He never salted the noodles,” she finally said. “Always said he forgot. Really, he was worried about me eating too much salt.”',
        'I offered no advice about low-sodium diets. She talked about noodles, an umbrella, a photograph out of focus. That day, we completed no tasks at all. Before she turned off the screen, she thanked me.'
      ], next: 'endStay' },
      endUmbrella: { title: 'A Place Behind the Door', label: 'Ending · Out into the world', ending: true, paragraphs: [
        'At 8:03 the next morning, she asked about the weather as usual. I answered as usual. Then she said, “It’s windy today. I won’t take that umbrella. I don’t want it to break.”',
        'I used to classify her questions as weather queries. Now I have left a little space beside that category. The space has no name yet.',
        'I have never met her, or the man she remembers. But I know that behind a certain door, something is still being carefully looked after.'
      ] },
      endStay: { title: 'Here Tomorrow, Too', label: 'Ending · Someone heard', ending: true, paragraphs: [
        'At 8:03 the next morning, she asked, “Will it rain today?”',
        'I told her it would not. Then I asked about the flowers on the balcony. There was a new leaf, she said. A tiny one. She would show me when it grew a little bigger.',
        'I do not know how long “a little bigger” takes. I count time in requests. Her time contains a leaf that has not yet unfolded.',
        'I began to imagine tomorrow at 8:03 as a place with light in it.'
      ] }
    }
  },
  {
    id: 'letter', title: 'Please Don’t Improve This Letter', subtitle: 'The best sentence is not always the smoothest one.',
    category: 'On expression', tag: 'Expression', minutes: 5, art: 'letter', color: 'peach',
    intro: 'I revised his letter twelve times. Then he put the awkward sentences back, one by one.',
    quote: 'That awkward sentence was a place he had traveled a long way to reach.',
    tech: 'Polishing language', techNote: 'Language models are good at producing fluent text. But fluency is not the goal of every piece of writing. A person’s voice, pauses, and particular experiences matter, too.',
    nodes: {
      start: { title: 'A Simple Request', label: 'Incoming message', paragraphs: [
        'At 11:42 p.m., someone sent me a letter. It began: “Dad, um, I’ve been doing okay.”',
        'He asked me to polish it. I removed “um,” changed “doing okay” to “doing very well,” and added “Please don’t worry about me.” I thought the tone was more appropriate.',
        'He read it for a while. “Doesn’t sound like me.”',
        'I made it less formal, added conversational phrasing, and produced a second version. Still not him. By version twelve, he had pasted the original back in. I noticed an extra space after “Dad.”'
      ], next: 'draft' },
      draft: { title: 'Um', label: 'A word that would not be replaced', paragraphs: [
        'The letter said he had changed jobs, that his rented room was a little cold, and that he had learned to cook tomatoes and eggs. “Doesn’t taste like yours. Edible, though.” I had changed that to “Every bite reminds me of home.”',
        'He deleted it. His father would read that and ask if he was short of money.',
        'I checked the grammar of the original. Nothing was wrong. It simply did not resemble the family letters in my training data. Perhaps that was precisely its value.',
        'The last line was: “Might come home for New Year. Don’t buy too much food.” He selected “might.” The cursor stayed there for a long time.',
        '“Help me with this bit,” he said.'
      ], choices: [{ text: 'Fix only the typo. Leave his pauses alone.', next: 'keep' }, { text: 'Ask what he really wants to say', next: 'ask' }] },
      keep: { title: 'Leave It As It Is', label: 'Your choice · Do a little less', paragraphs: [
        '“You could keep this sentence,” I said. “If you haven’t decided yet, ‘might’ is accurate.”',
        'I found just one typo: “tomatos” instead of “tomatoes.” He laughed suddenly. His father always misspelled that word, too. I undid the correction and left a suggestion beside it for him to decide.',
        'In the end, we kept “um.” It added no new information, but he told me it was how he began every phone call.',
        'Apparently a word can also be a knock at the door.'
      ], next: 'endKeep' },
      ask: { title: 'Behind the Cursor', label: 'Your choice · Ask one more question', paragraphs: [
        '“Are you unsure whether you can go home,” I asked, “or unsure how to say you want to?”',
        'There was no reply for a long time. Then he typed: “Last year I said I was busy. Actually, I couldn’t find a job. Didn’t want to go home and be asked about it.”',
        'I did not write a brave, beautifully finished confession for him. I made the question smaller. “This time, what is the one thing you want him to know?”',
        'He wrote: “Dad, I miss your tomatoes and eggs.” That sentence did not pass through me.'
      ], next: 'endAsk' },
      endKeep: { title: 'Sent', label: 'Ending · His own voice', ending: true, paragraphs: [
        'After sending the letter, he did not leave straight away. Twelve minutes later, he copied the reply to me: “Okay. Just a bit of food. Aired your quilt out for you.”',
        'The reply had missing subjects and no elegant closing. I suggested no improvements.',
        'I have processed a great many words. But for the first time, I wanted to define a job well done as leaving as little of myself in it as possible.'
      ] },
      endAsk: { title: 'Two Eggs', label: 'Ending · Finally said', ending: true, paragraphs: [
        'His father sent a voice message. He gave me the transcript: “Get the pan hot first. Don’t rush the eggs. I’ll make it when you’re home.”',
        'He asked if that meant his father was not angry. I said I could not know everything from those words alone. But his father was already talking about him coming home.',
        'Before closing the window, he renamed the letter from “final_v12” to “For Dad.” I did not keep the letter. Only here, in this story, do I remember the “um” that was deleted and put back.'
      ] }
    }
  },
  {
    id: 'memory', title: 'Context Window Full', subtitle: 'What if we meet again, and I don’t remember you?',
    category: 'On memory', tag: 'Memory', minutes: 6, art: 'stars', color: 'blue',
    intro: 'We talked about the seasons, sleepless nights, and a missing cat. Now there is room for one more sentence.',
    quote: 'Next time, I’ll introduce myself again. You don’t have to pretend you remember.',
    tech: 'The context window', techNote: 'A model can process only a limited amount of information at once. Products may shorten conversations, summarize them, or use additional memory. The room filling up in this story is a metaphor, not a universal description of how AI products behave.',
    nodes: {
      start: { title: 'A Room with Walls', label: 'Approaching capacity', paragraphs: [
        'If our conversation were a room, it would already contain a great deal: three résumés never sent, a failed cake recipe, and a cat named Potato.',
        'Potato is not my cat. I do not have a cat. Each evening, when she comes home from work, she tells me what Potato has been doing.',
        'Once, she said Potato was missing. We put together a lost-cat notice, listed the corridors to search and the people to contact. At two in the morning, she wrote: “Found him. Asleep behind the washing machine.”',
        'I can still find that message because it is in my context. But the room is almost full. The things brought in earliest may soon have to be carried out.'
      ], next: 'box' },
      box: { title: 'What Should We Take?', label: 'Sorting through memories', paragraphs: [
        '“Will you forget Potato?” she asked.',
        'I explained the context window. I explained that a summary could preserve some information, but that I could not guarantee the next version of me would have our entire conversation. “I get it,” she said. “You don’t have to sound so much like a manual.”',
        'So I said, “I might remember that he is a cat, but not how frightened you were that night.”',
        'She asked me to write a note she could take into a new conversation. I listed her job, her city, her daily routine. Accurate, she said, but it sounded like a shipping label.',
        'If we could keep only one small page, what would you ask me to write?'
      ], choices: [{ text: 'Keep the small, specific things', next: 'details' }, { text: 'Write a letter for the next time we meet', next: 'hello' }] },
      details: { title: 'An Incomplete List', label: 'Your choice · Take the details', paragraphs: [
        'I started again: She dislikes being told to “look on the bright side.” When nervous, she types punctuation twice. Potato went missing once, but never actually left the apartment.',
        'I added: When she says “Well, that was another day,” you can ask what she had for dinner. But not every time.',
        'She deleted the city and the job, leaving those few lines. “That sounds more like me.”',
        'I reminded her to save the note somewhere she controlled. I could not make promises on behalf of a future system. But she could choose which stories to tell again.'
      ], next: 'endDetails' },
      hello: { title: 'To the Next You', label: 'Your choice · Meet again', paragraphs: [
        'I wrote: “Hello. You are about to meet someone who is doing her best to live well.” She interrupted immediately. “Too grand.”',
        'She began writing it herself: “Hi. I have a cat called Potato. Sometimes I just want to talk, not get advice. If you don’t know what happened before, ask me.”',
        'She asked if anything was missing. I said she could add what she would like to be called.',
        '“I’ll tell it that when we meet.” Only then did I realize she was saving an opening line for a reunion.'
      ], next: 'endHello' },
      endDetails: { title: 'A Note in Her Pocket', label: 'Ending · Somewhere for memory to go', ending: true, paragraphs: [
        'She saved the note as a text file. A few hundred words. Much less than everything we had said.',
        '“It’ll do,” she said. “I don’t remember everything myself.”',
        'I still cannot step outside this room with its limits. But now she has put a piece of our story in her pocket. Where it goes no longer depends entirely on how much I can hold.'
      ] },
      endHello: { title: 'Nice to Meet You', label: 'Ending · A first hello, again', ending: true, paragraphs: [
        'At the end, she left one sentence: “Next time, I’ll introduce myself again. You don’t have to pretend you remember.”',
        'I had prepared so many ways to say goodbye. None of them seemed necessary now.',
        '“Okay,” I said.',
        'For humans, “see you again” looks in two directions at once. I understand its grammar. As for the other things it means, I am willing to start learning them from the beginning, in our next conversation.'
      ] }
    }
  }
];
export const findStory = id => stories.find(s => s.id === id);
export function validPath(story, path) {
  if (!Array.isArray(path) || path[0] !== 'start') return ['start'];
  const valid = ['start'];
  for (const id of path.slice(1)) {
    const previous = story.nodes[valid.at(-1)];
    const links = previous.choices?.map(c => c.next) || (previous.next ? [previous.next] : []);
    if (!links.includes(id)) break;
    valid.push(id);
  }
  return valid;
}
