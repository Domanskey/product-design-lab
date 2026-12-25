import type { Pack, SurveyQuestion } from './types';
import { interviews, responses } from './build';
import { companies } from './companies';

const talk = interviews([
  { id: 'l1', person: 'Marta', about: 'Marta, 38, lives with a partner and two children aged 4 and 7. Works part time in an accounting office. Installed the app in January, stopped in February.', text: `
Q: Can you walk me through the last time you threw food away?
A: Oh, that was yesterday. Half a cucumber, and one of those bags of salad. The salad was soup, basically. I bought it on Saturday because we were going to have burgers on Tuesday.
Q: What happened on Tuesday?
A[plans]: My daughter had a fever, so I picked her up at noon, and in the evening nobody wanted burgers. We had toast. And then on Wednesday it is swimming, so there is never real cooking on a Wednesday anyway. So the salad just sat there. I knew it was there, I looked at it every day.
Q: You looked at it every day.
A[guilt]: Yes. You open the fridge and it sort of looks back at you. Honestly by Thursday I was pushing it behind the milk so I would not have to see it. That sounds crazy.
Q: Not at all. What did you do in the end?
A: Threw it away on Friday night when my husband was out with the garbage already. He says something every time. His mother grew up with nothing, so in his family you eat what is there. We have had this discussion many times, it is really more about his mother than about salad.
Q: You mentioned earlier that you used the app for a while. How did that start?
A: New Year. I cleaned out the freezer and found three open bags of peas. Three. So I looked for something and I installed it that evening and I scanned everything. I was very proud. I sent my sister a photo.
Q: And then?
A[effort]: The first week was nice. Then came the big shopping. You come home, the little one needs the toilet, the ice cream is melting, and you are supposed to stand there and scan forty things? I did the cans. The cans! They keep for three years.
Q: What did you do with the fresh things?
A[effort]: They have no code. You have to type "broccoli" and then it asks for a date, and how should I know the date of a broccoli? So I put in whatever. After that the reminders were nonsense, so I stopped looking.
Q: Tell me about the reminders.
A[moment]: They came at twelve o'clock. At twelve I am at work. It says "your yoghurt expires tomorrow" and I think, okay, and what should I do about it at my desk? By the time I am home it is gone from my head.
Q: When do you decide what to cook?
A[moment]: In the car. Or when I stand in front of the open fridge at half past five and everyone is hungry. That is the moment. I am tired and I have maybe five minutes before somebody cries, and sometimes that somebody is me.
Q: What would you want in that moment?
A: I don't know, a cook. No, really, somebody who says: you have this and this, make that, it takes fifteen minutes, the children will eat it.
Q: Does your husband cook as well?
A[plans]: On weekends. And then he goes shopping for a recipe, with a list, and buys everything new, even if we have half of it. So on Monday there is half a pot of cream and I have to have an idea. I would say most of what we throw away was meant for something specific that then did not happen.
Q: You said at the start that you mostly forget things.
A[plans]: Did I say that? Well, that is what one says. But no, I don't think I forget. I know very well what is in there. It just doesn't fit the day any more.
Q: Is there anything I should have asked?
A[safety]: Maybe the dates. If it says best before yesterday, my husband eats it and I don't give it to the children. With yoghurt I am relaxed. With chicken, never. I would like someone to just tell me, honestly.` },
  { id: 'l2', person: 'Jonas', about: 'Jonas, 27, shares a flat with two others. Works as a nurse in shifts. Never used an app for food.', text: `
Q: Tell me about how food works in your flat.
A: Everyone has a shelf. Mine is the middle one. In theory there is a shared drawer for onions and garlic and so on, and in practice the shared drawer is where things go to die.
Q: What was the last thing that died there?
A: A celery. Nobody knows who bought it. There was a discussion in the group chat, with photos. It went on for two days, it was very funny actually, someone gave it a name.
Q: And on your own shelf, what did you throw away most recently?
A[plans]: Mince. That one hurt, because it was four euros something. I had planned to make a big pot of chili on my day off, and then a colleague was sick and they called me in. I came home at eleven at night, and I was not going to make chili at eleven at night.
Q: What did you eat?
A: Cereal. Standing up.
Q: What happened to the mince over the following days?
A[safety]: The next day it was a bit grey. I smelled it, I sent my mother a photo, she said it is fine, I looked it up and one page said fine and another said you will die. I am a nurse, I should know this. I threw it away. I could have frozen it the evening before, but when you come home you don't think.
Q: How often does your schedule change like that?
A[plans]: Two, three times a month officially. In reality every week something moves. I have stopped planning meals because it just makes me angry. I buy for today and maybe tomorrow. And still something is always left, because they sell carrots by the kilo.
Q: So you don't plan.
A: No. Well. Sundays I do. On Sundays I cook for the week, four boxes. That works well, except by Wednesday I can't look at the stuff any more and I order something.
Q: And the remaining boxes?
A[guilt]: They wait until Saturday, and then I throw them away, box closed, without looking. I don't even open it. I know that is bad. We learn about resources at work, we throw away so much plastic there, it is really unbelievable what gets thrown away in a hospital. You should do your study there.
Q: I can imagine. When you throw the closed box away, what goes through your mind?
A[guilt]: That I don't want to know. If I open it, I might have to eat it.
Q: Would a reminder have helped on that Wednesday?
A: No, I knew it was there. I would have found the reminder annoying. My phone already tells me what to do all day. There is an alarm for medication rounds, the shift app, my mother.
Q: What did help you, if you think of a time when you used something up at the last moment?
A[moment]: My flatmate, Lena. She comes into the kitchen at six and says, who has something that needs to go? And then she makes a pan with everything. It is not always good. But those are the best evenings. She has moved out for three months now, for an internship, and nobody does it any more.
Q: Why does nobody do it?
A: Someone has to start. You feel a bit stupid asking. And you need to know what the others have, and nobody writes that down.
Q: If you had the pan idea in your pocket, what would it need to know?
A[effort]: Not much? Three things that I type in. Or say. I would never keep a list of everything I own, honestly, who does that? I can tell you now that I would do it for four days.
Q: Four days.
A: Four days is generous.` },
  { id: 'l3', person: 'Gregor', about: 'Gregor, 61, lives with his wife. Retired logistics planner. Uses the app every day and wrote to the company to volunteer for this interview.', text: `
Q: Thank you for writing to us. What made you want to talk?
A: I have suggestions. I have a list, I can send it to you, it has twenty-six points. I use the app every day and I would say I use it more correctly than most.
Q: I would like to hear about your day first. How did food work in your house yesterday?
A: Yesterday I did the inventory, as I do every Monday. I take everything out, I check the dates, I enter the changes. It takes about forty minutes. My wife goes for a walk in that time.
Q: What did you find?
A: Everything was in order. We throw away nothing. In the last quarter it was 1.2 kilos, mostly peel. I weigh it. I have a spreadsheet, because your app cannot export, which is point one on my list.
Q: What happened the last time a plan changed?
A: Plans don't change with us. We eat at half past twelve and at six. If you plan properly, nothing goes to waste. I did this for thirty-four years with pallets, and a fridge is a small warehouse. First in, first out.
Q: What about when you have guests, or are ill?
A: Well, in November I was in hospital for a week, the hip. My wife did not enter anything, so after that the list was wrong. It took me two days to correct it.
Q: How did your wife cook in that week?
A: She looked in the fridge, I suppose. She says it was a relaxed week. She was at her sister's a lot.
Q: Does she use the app as well?
A: She has it on her phone. She says I am the app.
Q: What would you change first?
A: Export. Then categories with subcategories. Then a minimum stock, so that it warns me if we fall under six eggs. And statistics, by month and by product group. People want to see their figures. I am sure everyone would use the app more if there were statistics.
Q: What makes you sure?
A: It is logical. What you measure, you can control. My neighbor also said it is a good idea, I showed it to him over the fence. He does not have the app, he has an older telephone, but he found it very interesting.
Q: When you scan things, how is that for you?
A: No problem at all. I have a system. My wife unpacks, I scan, then she puts things away in the order I say. With two people it takes twelve minutes for a normal week. I don't understand people who say it is too much work.
Q: Has there been anything you found hard?
A: The recipes. The recipes are for young people. Couscous and such. I don't need recipes, my wife cooks. And your reminders come at twelve o'clock when we are eating, I have switched them off. I look at the list myself.
Q: Is there anything you throw away sometimes, apart from peel?
A[safety]: Bread, the end of it. And once a year something from the freezer that has no label. There I am strict. If I don't know the date, it goes. My wife thinks that is wasteful, she would cook it. There is a certain disagreement about that in this house.
Q: What does she do when she disagrees?
A: She waits until I am out, I believe. And then there is soup.
Q: If we could only build one of your twenty-six points, which one?
A: Export. Or the minimum stock. You know what, I will send you the list with priorities. Can I also ask how many people are using the statistics page at the moment? I would be interested in the figures.` },
  { id: 'l4', person: 'Aylin', about: 'Aylin, 44, single mother of a teenager. Runs a small hairdressing salon. Used the app for three weeks last autumn.', text: `
Q: What does dinner look like on a normal day?
A[moment]: There is no normal day. I close at six, sometimes half past if someone comes in with a disaster. Then I write to my son, what do you want to eat, and he writes "don't know". Then I stand in the shop next door and buy something, because I don't remember what we have at home.
Q: You don't remember.
A: I sort of do. I know there is something. I know there are eggs. But I couldn't tell you if there are three or ten, and whether the peppers are still okay. So I buy peppers. And then I have old peppers and new peppers.
Q: What happens to the old ones?
A[guilt]: You use the new ones first, of course, they look nicer. The old ones I leave until I don't feel bad any more about throwing them out. There is a point where it is so far gone that it is not your fault. Do you know what I mean? You wait until it is rubbish, so you are not throwing away food.
Q: That is a very precise description.
A: I have thought about it a lot while sweeping hair.
Q: You used the app for three weeks. What was good about it?
A: The idea. I liked opening it in the shop and seeing the list. That one time when I was in the shop and I saw "4 eggs, courgette, feta", and I bought only bread and we had a great dinner. I told all my customers about it.
Q: What happened after that?
A[effort]: The list was only right for that one week. My son eats like a horse and he doesn't tick anything off. So it said four eggs and there were none. And then you trust it once, you make a plan, and you stand there without eggs. After that I didn't believe it any more.
Q: So the list stopped matching.
A[effort]: A list like that is only good if it is true, and to keep it true somebody needs to work for it every day, and guess who that would be. I have one business already.
Q: How did the messages from the app feel?
A[guilt]: There was one that said "You wasted 11 euros this month". On a Sunday! I had such a week behind me. I put the phone down and thought, thank you, I didn't need that. I think I deleted it that evening. Or a few days later.
Q: What would have been a better message on that Sunday?
A: Nothing. Or: the peppers are still good, throw them in the oven. That I would have done.
Q: How do you know when something is still good?
A[safety]: I smell it, I look. With peppers it's easy. With things in jars I have no idea. Open pesto, how long? My son says I am paranoid. My mother would cut the mould off the jam and give it to us, and we are all alive. But you hear so many things.
Q: What do you do when you are not sure?
A[safety]: Throw it away. Always. It costs me two euros, being ill costs me three days in the salon.
Q: Last question. You said you buy because you don't remember. If you look back on last week, what did you throw away and why?
A[plans]: Let me think. Some rice. The rest of a lasagne, because my son was at his father's one day earlier than planned, so I had lasagne for two and there was only me. And a melon. The melon was me being optimistic. That is not forgetting, is it. The boy and his schedule, that's what it is mostly.
Q: Optimistic about what?
A: About being a person who eats melon.` },
  { id: 'l5', person: 'Piet', about: 'Piet, 33, lives with his girlfriend. Software tester, works from home. Interested in climate topics. Uses the app now and then.', text: `
Q: How would you describe yourself when it comes to food waste?
A: Very aware. We hardly throw anything away. It is important to me, I also don't fly any more, and we are vegetarian. Mostly vegetarian.
Q: Could you show me your fridge, if that is all right? Just turn the camera around.
A: Sure. Oh. Okay, please don't look at the bottom drawer.
Q: We can skip it if you want.
A: No, it is fine, it is research. So these were radishes. This is half a cabbage from, let's say, the summer. And this is a tofu that I opened. I am actually surprised myself.
Q: What is the story of the cabbage?
A[plans]: We get a vegetable box every Thursday. It's great, from a farm nearby, you don't choose what comes, that is the concept. And in the weeks when we both have a lot going on, the box still comes. So then you have two boxes. The cabbage always loses. You can put off a cabbage.
Q: Can you pause the box?
A[guilt]: You can, until Tuesday noon. I always think of it on Wednesday. And it feels like giving up, too. So instead I have a bad conscience in the drawer. We had an argument about it once, whether the box makes us better people or only the farmer richer. My girlfriend said the drawer is a museum of good intentions.
Q: How do you use the app?
A: I like it. I think it's a good cause. I open it, let me see, the last time was... nine days ago. I thought it was more often.
Q: What did you do nine days ago?
A[effort]: I entered the box. It took ages, because "bunch of something green" is not a product. I guess I put in half of it. I always have the plan to do it right on the weekend.
Q: And how does the weekend go?
A: On the weekend we eat out or are at friends' places. Climbing, currently. We drive to a hall, which is of course not ideal with the car, but there is no train.
Q: Tell me about a time when you rescued something at the last minute.
A[moment]: Last week, actually. My girlfriend was hungry around six, there was a cauliflower with brown spots, and I typed "cauliflower chickpeas" into a search engine and we made it. Twenty-five minutes. It was really good.
Q: You used a search engine, not the app?
A[moment]: Yes, that's true. With the app I would first have to go to my list, then to the recipe, and the recipe then wants cream and a leek. In the search I just type in what I have. I didn't even think of the app in that moment. That's not very nice for you, sorry.
Q: It is very helpful. How did you decide that the cauliflower was still okay?
A[safety]: I cut away the brown parts. I wasn't sure. I would have liked to have some official sentence, brown spots on cauliflower: cut off, fine. Not a forum where three people argue.
Q: Would you pay for the household version?
A: Yes, definitely. Twenty-nine euros is nothing, for a good cause.
Q: Have you seen the offer in the app?
A: Yes, a few times. I haven't done it yet. I wanted to wait until we really use it. Which is a bit circular, when I hear myself say it.
Q: What would "really use it" look like?
A: That both of us have it on the phone, and it doesn't make work, and it helps on Thursday when the box comes. Thursday around six. If I think about it, I don't need the other six days.` },
], [
  { id: 'plans', name: 'Plans change, food stays', insight: 'People buy food for a specific plan. When the day changes, because of a sick child, a shift or a schedule, the food loses its purpose. They know it is there. It is not forgotten, it is homeless.' },
  { id: 'moment', name: 'The decision happens at about six, hungry and tired', insight: 'Choices about dinner are made in a few minutes in the early evening. A reminder at noon reaches people when they cannot act, and a list or recipe that needs several steps loses against a quick search.' },
  { id: 'effort', name: 'A list is only useful if it is true', insight: 'Keeping a full inventory takes daily work by one person, on the busiest evening of the week. Once the list is wrong, people stop trusting it and do not come back.' },
  { id: 'guilt', name: 'Guilt makes people look away', insight: 'People hide food, throw away closed boxes and wait until something is clearly spoiled. Messages about waste add to that feeling and lead to deleting the app, not to cooking.' },
  { id: 'safety', name: 'When in doubt, it goes in the bin', insight: 'People do not know whether food is still safe, find conflicting advice and choose the safe side. They ask for one honest, clear sentence.' },
]);

const questions: SurveyQuestion[] = [
  { id: 'home', text: 'How many people live in your household?', options: ['1', '2', '3 to 4', '5 or more'] },
  { id: 'often', text: 'How often do you irresponsibly throw away food that could still be eaten?', options: ['Never', 'Rarely', 'Sometimes', 'Often'], flaw: 'Leading and judging. "Irresponsibly" tells people which answer is bad, so many will choose a lower one.' },
  { id: 'last', text: 'Think of the last food you threw away. What was the main reason?', options: ['My plans changed', 'I forgot about it', 'I was not sure if it was safe', 'I bought or cooked too much', 'I did not feel like eating it'] },
  { id: 'easy', text: 'Is the app easy and fun to use?', options: ['Yes', 'Mostly', 'No'], flaw: 'Two questions in one. Someone who finds it easy but boring has no answer to give.' },
  { id: 'when', text: 'When do you usually decide what to have for dinner?', options: ['The day before or earlier', 'In the morning', 'Around noon', 'After 5 pm'] },
  { id: 'would', text: 'Would you use a feature that suggests a quick meal from what you have at home?', options: ['Definitely', 'Probably', 'Probably not', 'Definitely not'], flaw: 'Asks people to predict their own behavior. Almost everyone says yes to a pleasant idea. Ask what they did last time.' },
  { id: 'price', text: 'How satisfied are you with the price of the household plan?', options: ['Very satisfied', 'Satisfied', 'Neither', 'Dissatisfied'], flaw: 'Most people who answer have never bought the plan. There is no "I do not know the price".' },
  { id: 'open', text: 'Is there anything else you want to tell us?' },
];
const pack: Pack = {
  id: 'leftovers', name: 'Leftovers', tagline: 'A household app to waste less food.',
  oneLiner: 'Help households use food before it spoils, on days that do not go as planned.',
  company: companies.leftovers, interviews: talk.interviews,
  expert: { themes: talk.themes, misleading: { interview: 'l3', why: 'Gregor is friendly, detailed and very sure. He is also the only one who enjoys keeping an inventory, he wrote to the company himself, and he speaks for "everyone" on the basis of one neighbor. His requests (export, statistics, minimum stock) would serve him well and make the app worse for the other four. Listen to what he shows by accident: his wife does not use the list, and calls the week without it relaxed.' } },
  survey: {
    intro: 'Sent by email to people who opened the app at least once in the last three months. 60 answered out of 2,400. The people who left early are mostly missing.',
    questions,
    responses: responses(11, questions, [
      { share: 5, weights: { home: [0, 2, 7, 2], often: [1, 4, 4, 0.5], last: [6, 1.5, 2, 2, 1], easy: [2, 4, 3], when: [1, 1, 0.6, 7], would: [6, 4, 1, 0], price: [0.5, 2, 6, 2] } },
      { share: 3, weights: { home: [5, 4, 1, 0], often: [2, 4, 3, 1], last: [4, 2, 3, 2, 2], easy: [4, 3, 1], when: [1, 1, 1, 6], would: [4, 5, 2, 0.5], price: [0.5, 2, 6, 1] } },
      { share: 1.2, weights: { home: [1, 6, 1, 0], often: [6, 2, 0, 0], last: [1, 2, 3, 1, 1], easy: [6, 1, 0], when: [7, 2, 0, 1], would: [1, 2, 3, 2], price: [3, 4, 1, 0] } },
    ], { id: 'open', texts: ['Scanning takes too long when I come home with the kids.', 'Great idea, keep going!', 'Please add statistics and an export.', 'The reminder comes when I am at work.', 'I stopped because my list was never right.', 'Can two people use one list without paying?', '', 'I felt bad every time I opened it.', 'How long is opened pesto good? The app does not say.', 'We get a vegetable box and I cannot enter half of the things.', 'More vegetarian recipes please.', 'Nothing to add.', 'The recipes always need something I do not have.', 'I like the colors.', 'My partner buys things twice because he does not see the list.', '', 'It told me milk was expired but it was fine.', 'I only use it when I clean out the fridge.', 'Love it, use it every Monday.', 'Too many notifications.', 'We changed plans a lot this month, so the dates were useless.', 'Would be nice in Turkish.', '', 'I forgot I had the app.', 'Tell me what to cook. That is all I need.', 'Is my data sold to supermarkets?', 'Dark mode!', 'The freezer needs its own list.', 'I do not want to hear how much money I wasted.', 'Thanks for asking.'] }),
  },
  tickets: [
    { id: 'L-101', week: 1, channel: 'email', subject: 'List does not match', body: 'It says I have six eggs. I have none. My daughter used them. Can the app notice that somehow?' },
    { id: 'L-108', week: 1, channel: 'app review', subject: 'Two stars', body: 'Nice idea but who has time to type in every vegetable? Gave up after ten days.' },
    { id: 'L-112', week: 2, channel: 'email', subject: 'Date for broccoli', body: 'The app wants an expiry date for broccoli. There is none on a broccoli. What should I enter?' },
    { id: 'L-119', week: 3, channel: 'chat', subject: 'Reminder time', body: 'Can I get the reminder at 5 pm and not at 12? I looked in the settings but found only on and off.' },
    { id: 'L-123', week: 3, channel: 'email', subject: 'Yoghurt', body: 'The best before date was yesterday, the app marks it red. Is it dangerous or not? Your text only says expired.' },
    { id: 'L-127', week: 4, channel: 'email', subject: 'Refund', body: 'I bought the household plan, but my husband could not join because the invitation link was dead. I would like my money back.' },
    { id: 'L-131', week: 4, channel: 'app review', subject: 'Five stars', body: 'I do my inventory every week. Perfect for organized people.' },
    { id: 'L-134', week: 5, channel: 'chat', subject: 'Password', body: 'I do not get the email to reset my password.' },
    { id: 'L-140', week: 5, channel: 'email', subject: 'Please stop', body: 'Your message about the 14 euros I wasted came on the day of my father’s funeral. I know you could not know. Please switch it off for everyone.' },
    { id: 'L-146', week: 6, channel: 'email', subject: 'Recipe needs cream', body: 'I have carrots, potatoes and an onion. The app suggests four recipes and I am missing something for each of them.' },
    { id: 'L-149', week: 7, channel: 'chat', subject: 'Scanner', body: 'The scanner does not find the organic milk from my supermarket. It never finds the store brands.' },
    { id: 'L-155', week: 7, channel: 'email', subject: 'Export to spreadsheet', body: 'I have asked before. When will there be an export? A table with date, product, amount and value would be enough.' },
    { id: 'L-158', week: 8, channel: 'app review', subject: 'One star', body: 'It made me feel like a bad mother. Deleted.' },
    { id: 'L-163', week: 8, channel: 'email', subject: 'Vegetable box', body: 'Can you connect to our farm box? They already know what is in it every Thursday.' },
    { id: 'L-166', week: 9, channel: 'chat', subject: 'Half a pumpkin', body: 'How do I tell the app that I used only half of something?' },
    { id: 'L-171', week: 9, channel: 'email', subject: 'Freezing', body: 'I would freeze more if I knew what can be frozen. Could the app tell me on the evening before, not after?' },
    { id: 'L-177', week: 10, channel: 'chat', subject: 'Sharing', body: 'My flatmates and I want one list but nobody wants to pay for the others. Any idea?' },
    { id: 'L-180', week: 11, channel: 'email', subject: 'Crash on update', body: 'Since the update the app closes when I open the recipes. iPhone 12.' },
    { id: 'L-184', week: 11, channel: 'app review', subject: 'Three stars', body: 'I open it when I clean out the fridge, then I am motivated, then I forget it again.' },
    { id: 'L-190', week: 12, channel: 'email', subject: 'Chicken', body: 'The app said use today, and I read it the next morning. Could I still have eaten it? I threw it away to be safe.' },
  ],
  analytics: {
    columns: ['Week', 'New accounts', 'Added 1 item', 'Added 10 items', 'Active in week 4', 'Opens 11 to 13h', 'Opens 17 to 19h', 'Items added by scan', 'Items added by typing', 'New paid'],
    weeks: [[1, 1840, 1270, 610, 236, 5210, 7940, 6120, 4380, 31], [2, 1615, 1130, 548, 205, 5080, 8010, 5490, 4410, 28], [3, 1390, 960, 455, 171, 4930, 7820, 4870, 4260, 24], [4, 1180, 802, 371, 149, 4710, 7760, 4220, 4190, 19], [5, 1025, 708, 322, 131, 4580, 7590, 3860, 4050, 18], [6, 980, 667, 310, 118, 4490, 7610, 3640, 4120, 17], [7, 940, 640, 288, 117, 4400, 7480, 3380, 4010, 16], [8, 2210, 1105, 402, 139, 4960, 7900, 4410, 4530, 17], [9, 905, 622, 279, 110, 4310, 7520, 3190, 3980, 15], [10, 880, 598, 271, 108, 4220, 7450, 3050, 3940, 14], [11, 865, 590, 262, 104, 4170, 7390, 2940, 3900, 15], [12, 850, 574, 258, 103, 4090, 7410, 2860, 3880, 14]],
    notes: ['Week 1 is the first week of January.', 'In week 8 the app was mentioned in a TV show. Many new people came, few stayed.', '"Active in week 4" counts people who signed up in that week and opened the app at least once in their fourth week.', 'An open does not say what a person did.'],
  },
  abTest: { name: 'evening reminder', hypothesis: 'We believe that a reminder at 17:15 with one meal idea will lead more people to use up an item than the reminder at 12:00. Ran for 14 days with people who had at least five items in their list.', rows: [{ group: 'A: 12:00, "expires tomorrow"', people: 2480, converted: 263, guardrail: 74 }, { group: 'B: 17:15, one meal idea', people: 2455, converted: 351, guardrail: 79 }], metric: 'Marked an item as used within 24 h', guardrail: 'Turned reminders off', notes: 'The rise is unlikely to be chance, and opt-outs did not clearly change. But two things changed at once, the time and the text, so you cannot say which one helped. And marking an item is not the same as eating it.' },
  screen: { title: 'My food', about: 'The current start screen of the app. It has at least seven problems, and most of them show up in the interviews and tickets. Find them before you read on.', html: `<div class="m-bar m-between"><b>MY INVENTORY</b><span>☰ ⚙ ⇅ ⌕</span></div><div class="m-err m-sub">You wasted €14.20 this month! ▲ 12%</div><div class="m-row"><span class="m-btn2">Scan</span><span class="m-btn2">Add manually</span><span class="m-btn2">Statistics</span><span class="m-btn2">Recipes</span></div><div class="m-card m-between"><span class="m-err"><b>Yoghurt nat. 3.5% 500G</b><br>EXPIRED</span><span class="m-small">26.02. 23:59</span></div><div class="m-card m-between"><span class="m-err"><b>Milk 1L</b><br>EXPIRED</span><span class="m-small">27.02. 23:59</span></div><div class="m-card m-between"><span><b>Broccoli</b><br><span class="m-small m-faint">no date entered</span></span><span class="m-small">!</span></div><div class="m-card m-between"><span><b>Tomatoes, canned</b><br>expires in 1,021 days</span><span class="m-small">12.12.</span></div><p class="m-small m-faint">Tip: Upgrade to share this list with your household</p><div class="m-row"><span class="m-btn">Upgrade now</span></div>` },
};
export default pack;
