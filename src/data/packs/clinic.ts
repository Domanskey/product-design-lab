import type { Pack, SurveyQuestion } from './types';
import { interviews, responses } from './build';
import { companies } from './companies';

const talk = interviews([
  { id: 'c1', person: 'Hanne', about: 'Hanne, 36, has two small children and works in a bakery. Has been a patient at Lindenhof for six years.', text: `
Q: Tell me about the last time you needed an appointment.
A[choose]: Two weeks ago. My little one had a rash. I was on the website at half past six in the morning, because I was at work already and there was a quiet moment. And it asked me, what kind of appointment. There was "acute", "consultation", "check-up", "follow-up". Is a rash acute? It wasn't bleeding. I didn't want to take a place from someone who is really ill.
Q: What did you do?
A[choose]: I closed it and called at eight. Well, I started calling at eight. I got through at twenty to nine. I was serving customers with the phone between my ear and my shoulder.
Q: What happened on the phone?
A: Petra answered, she is lovely, she knows my kids. She asked two questions and said, come at eleven. That took thirty seconds. Forty minutes for thirty seconds.
Q: What were the two questions?
A[choose]: Has he got a fever, and since when. That's it. I could have answered that on the website, if it had asked me that and not what kind of appointment I want. How should I know what kind I want? I want my child looked at.
Q: And how was the visit?
A[waiting]: We were there ten minutes early. We are always early, in case it goes faster. It has never gone faster in six years. It was twelve before we went in. With a four-year-old. You have a book, then you have a snack, then you have nothing any more.
Q: What did you know during that hour?
A[waiting]: Nothing. I could see that people came in after me and went in before me. You start to count. I thought about asking, but the lady at the desk was on the phone the whole time, and I didn't want to be that mother.
Q: What would have changed for you if you had known it would be an hour?
A[waiting]: I would have gone to the playground! It's right there, you can see it from the window. He could see it the whole time as well, which didn't help.
Q: Do you mind waiting in general?
A: No, I don't mind waiting. Things happen, someone is having a heart attack, of course they go first. I am patient. Although last winter I walked out once. After an hour and a half. I just left.
Q: What happened then?
A[cancel]: Nothing, that was the strange part. I probably got a mark as someone who doesn't show up. I should have told them, but there was a queue at the desk, so to say that I'm leaving I would have had to wait.
Q: Have you ever missed an appointment?
A[cancel]: Once, for the vaccination. He had a temperature that morning, so he couldn't be vaccinated anyway. I called three times, it was busy, and then my shift started. I thought about it all day. Then a letter came that said I should please be more reliable.
Q: How did that letter feel?
A: Like school. My husband laughed about it. He is from a family where you go to the doctor if a leg is off. By the way, do you know if they are getting a new pediatrician? Someone in the bakery said so.
Q: I don't know, I'm sorry. Does anyone else book for your children?
A[others]: My mother sometimes. She has the children on Thursdays. But she can't use the website for them, because it wants my email and my birthday and then it sends the text message to me. So she calls me at work and I call the clinic. It's a bit of a relay race.` },
  { id: 'c2', person: 'Walter', about: 'Walter, 79, retired tram driver, lives alone. Comes in every month for his heart and his blood values.', text: `
Q: How do you usually make your appointments?
A: At the desk, on the way out. I say, same again in four weeks, and Petra writes it on a card for me. I have the cards on my fridge, all in a row. That has worked for eleven years.
Q: Has it ever not worked?
A[cancel]: Well, once in autumn I was at my daughter's in the north, and I stayed longer because of the trains. So I had to cancel. I called from there. Busy. I called again, busy. Then a voice said, our opening hours are, and I hung up. I'm not going to talk to a machine.
Q: So what happened with the appointment?
A[cancel]: It passed. I was very uncomfortable about it. I drove trams for thirty-one years and I was never late, you can ask anyone. The next time I brought Petra some chocolates and apologized. She said, oh Walter, you are not the problem.
Q: What do you think she meant?
A: I think there are others who do it more. Young people. They book things and forget them. That's what they say in the waiting room, anyway. I don't know any of them personally.
Q: Tell me about the waiting room.
A[waiting]: I am always there an hour before. I take the bus at 8:14, the next one would be 9:14 and that would be cutting it close for 9:20. So I sit. I like it, to be honest. You meet people. Frau Berger was there last time, she has a new hip.
Q: So the waiting is not a problem for you.
A[waiting]: No, no. The waiting is fine. What I don't like is when they call a name and you don't hear it properly. I have a hearing aid on this side. Once they called me twice and I didn't hear it, and then the next one went in. Since then I sit right by the door and I don't read. I would like to read. But then I might miss it.
Q: You stay alert the whole time.
A[waiting]: An hour, an hour and a half, yes. When I come home I am more tired from the listening than from the doctor. I have never told anybody that, actually.
Q: Do you use the internet for anything?
A: I have a tablet from my grandson. I look at the weather, and trams, there are films of trams from the driver's seat, from Lisbon, from Melbourne, that's wonderful. My daughter wants me to do the clinic on it as well.
Q: Have you tried?
A[choose]: She showed me at Christmas. You had to choose from a list what you have. I don't have any of those, I have my monthly thing. She clicked on "follow-up" and then the times were only with the young doctor, not Dr. Lind. I said, leave it, I'll ask Petra.
Q: Does your daughter ever book for you?
A[others]: She would like to. She worries. She called there once and they told her they can't tell her anything because of data protection. She was quite angry. I had to go there and sign something, and I think that paper is lost now, because the next time it was the same.
Q: How do you feel about her booking for you?
A[others]: For the eye doctor it was good, she did that. I don't want to be a bother. But I also don't want everyone to know everything. The appointment she can know. What the doctor says, I will tell her myself.
Q: If they sent you a message when there is a delay, would that help?
A: On the telephone? I would have to put my glasses on. If it buzzed, maybe, then I would know that something is there. A number on the wall would be good. Like at the town hall. There you get a number and you can read the paper in peace.` },
  { id: 'c3', person: 'Dominik', about: 'Dominik, 45, runs a consulting firm for digital projects. Plays tennis with Dr. Lind. Comes in about once a year.', text: `
Q: Thank you for taking the time. When were you last at the clinic?
A: Good question. Spring? I had something with my shoulder, from serving. I wrote to Matthias, sorry, Dr. Lind, and he said come by at lunch.
Q: So you didn't use the website or the phone.
A: No, but I've looked at the website, and I can tell you what is wrong with it. It's from another century. What you need is an app. Everybody has an app now. With a chatbot in front that does the triage, ninety percent of the calls are gone.
Q: Where does the ninety percent come from?
A: That's the experience from other projects. In insurance we had very similar numbers. People prefer doing things themselves. Nobody wants to be on the phone any more.
Q: How was it when you came in at lunch?
A: Perfect. I was in and out in ten minutes. I honestly don't understand the complaints about waiting. It is a question of organization. If patients came prepared and on time, there would be no delay at all.
Q: Did you see other people waiting?
A: It was lunch, so it was closed. There was an elderly gentleman sitting by the door, I think he was early. Very nice man, told me about trams.
Q: Have you ever waited there on a normal morning?
A: With my son once, years ago. That took forever, that was a catastrophe. An hour and something. I had a call at eleven which I had to take in the stairwell. But that was before the website, so you can't compare that.
Q: What did you do with the information you had at the time?
A[waiting]: I had no information. That's what I mean. I asked three times. The third time she told me, and then I moved the call and it was all right. That is what a push notification is for.
Q: Tell me about the last time you had to cancel something with a doctor.
A[cancel]: My assistant does that. She tells me it's awful, by the way, she has to try for half an hour until somebody answers. Not at Matthias's, at the dentist, but it's the same everywhere. She does it for my whole family, incidentally.
Q: Who books for your family otherwise?
A[others]: My wife. Or my assistant, as I said. She has all our birthdays and insurance numbers in a table, that's probably not allowed, please don't write that down. She pretends to be my wife on the phone. It works wonderfully.
Q: What would the app you imagine do for the gentleman by the door?
A: Well, he would need a bit of training. Or his children do it for him. You can't design for everyone. You have to look at where things are going, not where they come from. In five years there will be no one left without a smartphone.
Q: The clinic had an app once. Sixty people used it.
A: Then it was badly made, or badly marketed. I would do a proper launch. Posters with a code, a competition, something with health points, where people collect points for coming on time. Gamification works, we have studies on that.
Q: Which part would you start with?
A: The brand, honestly. Lindenhof sounds like a retirement home. And then a dashboard for Matthias so that he can see his utilization in real time. He would love that, he is a numbers person. I have offered to show him something, he always says "after the summer".
Q: What does he say is his biggest problem?
A: That people don't come. No-shows. I would charge for that. Fifty euros, and it stops the next day. The hairdresser does it. Of course you would lose some people, but maybe those are the right ones to lose.
Q: And the people who tried to cancel and could not get through?
A: They could send an email. There is always a way, if you want to. But fine, I take the point. In the app there would be a button for it.
Q: Is there anything else you would like to add?
A: Just that I'm happy to support this. I can put you in contact with a very good agency. And tell Matthias he owes me a return match.` },
  { id: 'c4', person: 'Leyla', about: 'Leyla, 29, moved here three years ago and works in a hotel. Often comes along to translate for her father.', text: `
Q: When did you last deal with the clinic?
A[others]: Yesterday. For my father, not for me. It's nearly always for my father. He has diabetes, and his knee, and he understands a lot, but not on the phone. On the phone he says yes to everything. Once he said yes to an appointment on a day when he was abroad.
Q: How do you book for him?
A[others]: I do it online, at night, after my shift. I put in his name and his birthday, but my email and my phone number, because otherwise he gets a message and he calls me and asks what it says. The system doesn't like it. When I had an appointment for myself, it said this number already belongs to another patient. So officially I am now a sixty-three-year-old man.
Q: How do you choose the type of appointment?
A[choose]: I guess. The first time I took "consultation", and we came, and the nurse said, for the blood sugar he has to come without breakfast, and he had eaten. So we had to come again. It doesn't say that anywhere. Now I always write in the field for comments: "Diabetes, please tell me if he can eat". Nobody has ever answered it. I don't know if anyone reads it.
Q: What did you do the second time?
A[choose]: I called, in my break. I speak the language, but I think I have an accent, and people get louder with me. Not at Lindenhof so much. I asked which type I should choose for diabetes, and the lady said, choose whichever, we change it here anyway.
Q: How did that sound to you?
A: Funny, a bit. So why do they ask? But she was nice, she sounded tired. You can hear that there are three phones ringing behind her. In the hotel I know that sound very well. We had it at reception until we changed the system, now the guests write messages, which is also not better, because they write at three in the morning about pillows.
Q: Tell me about being there with your father.
A[waiting]: I take time off for it. If the appointment is at nine I tell my boss I'll be there at eleven. Then it's half past eleven, or it's twelve, and I have to write again. I can't plan it. If they said, today it takes until noon, I would tell my boss noon and everything would be fine. It is the not knowing. My boss doesn't mind noon, he minds "I don't know".
Q: Has it ever happened that you couldn't come?
A[cancel]: Yes, last month. They changed my shift the evening before. The clinic was closed. On the website you can book, but I didn't find where to cancel. There was an email with a number to call. In the morning I was at work from six, and we aren't allowed to have phones at the front desk. I tried at ten, in the toilet, and it was busy.
Q: And then?
A[cancel]: Then we just weren't there. My father was ashamed. He said, now they will think we are such people. He wanted to go there and apologize, and I said, papa, they have a hundred people a day.
Q: What do you mean by "such people"?
A: You know. He's very careful about that. He puts on a jacket for the doctor.
Q: I see. What would you wish for, for him?
A: That he could do one part alone. He can read numbers, he can read the time, he recognizes his name. If there was something with a time and a place and a picture of the knee, he could do it. He managed the parking machine, and that one is really terrible.
Q: And for yourself?
A[others]: That I can be his daughter in the system. Officially. With my own number. So that they know who they are talking to.` },
  { id: 'c5', person: 'Petra', about: 'Petra, 57, senior receptionist at Lindenhof for nineteen years.', text: `
Q: What does the first hour of your day look like?
A[cancel]: The phone. From eight until ten it does not stop. I say "Lindenhof, good morning, one moment please" and put them on hold, and I have a patient standing in front of me with his card, and I know that three people on hold are only calling to cancel. That would be good news for me! A free slot! But they give up before I get to them, and then the slot is empty and Dr. Lind says that people are unreliable.
Q: How do you know they were calling to cancel?
A[cancel]: Because they tell me the next time. They come with chocolates. I have a whole drawer full of guilty chocolates.
Q: What do most people call about?
A[choose]: To ask what they should book. Or they have booked online and want to know if it was right. The online booking makes more work than it saves, I've always said that. It gives them our words. "Follow-up", "acute", that is what we call it here in the back. No one outside talks like that.
Q: What do you ask them on the phone?
A[choose]: What's wrong, since when, do you have a fever, is it something we already know about. Then I know. It takes me half a minute. I've been doing it for nineteen years, you can't put that in a computer. Well. The first four questions perhaps.
Q: What happens with a wrong online booking?
A[choose]: I move it. I look at the list in the evening, before I go home, and I correct it. About a third are wrong. Someone books ten minutes and has three problems, and then the whole morning is late. Nobody asked me when they made the website. A young man came with a laptop and spoke with Dr. Lind for an hour and that was that.
Q: What about the waiting room, what do you see there?
A[waiting]: They look at me. All the time. They don't ask, they look. If I had time I would tell them, it's forty minutes today. When I do, they are quite happy, you know? They go and get a coffee. Samir does it sometimes, he stands in the middle and says, dear people, we had an emergency, it takes until eleven. And it is like the sun coming out.
Q: Why isn't it done every day?
A[waiting]: Because you have to know it yourself, and because it feels like complaining about the doctor. Dr. Lind doesn't like it, he says it makes a bad impression. And if I say forty and it's twenty, someone is at the bakery and misses it, and then it's my fault.
Q: Does anyone else use the appointment system for others?
A[others]: All the time. Daughters, neighbors, the care service. I know most of them by voice. I am not allowed to say anything without the form, and the form is in a folder, and the folder is in the cellar. So sometimes I say, I can't tell you that it's on Tuesday at nine.
Q: What do you think about patients who miss appointments?
A: Some are simply careless, there are those too. There's one who has missed four in a row, he always has a story, last time it was a swan. But the most? I used to think they don't care. If you ask me today, it's ten or twelve people who cause most of it, and the others couldn't reach us.
Q: What would make a good day for you?
A: That I can finish a sentence. That I can look at the person in front of me while I'm speaking with them. I didn't become a receptionist because I love telephones. My colleague left in spring, and do you know what she does now? She works in a library.
Q: Is there something you're afraid of, when they plan something new?
A: That it comes on top. Every new thing comes on top. Nobody has ever come and taken something away.` },
], [
  { id: 'choose', name: 'The booking page speaks the clinic’s language', insight: 'People can describe a problem but not pick an "appointment type". They call to be sure, or guess, and staff correct about a third of online bookings by hand. Four simple questions solve it on the phone.' },
  { id: 'waiting', name: 'Not knowing is worse than waiting', insight: 'People accept delays, but without information they cannot leave, read or tell their employer. They stay alert the whole time. Staff know this, but hesitate to announce delays because it feels risky.' },
  { id: 'cancel', name: 'Missed appointments are often failed cancellations', insight: 'Many people try to cancel and cannot get through between 8 and 10. The clinic records them as careless, and the free slot is lost for everyone.' },
  { id: 'others', name: 'People book for each other', insight: 'Relatives and carers do much of the booking, but the system knows only the patient. They use workarounds with their own phone number, and patients want help with appointments without sharing medical details.' },
]);

const questions: SurveyQuestion[] = [
  { id: 'how', text: 'How did you make your last appointment?', options: ['By phone', 'At the desk', 'Online', 'Someone else did it for me'] },
  { id: 'unacceptable', text: 'How annoying are the unacceptably long waiting times?', options: ['Very annoying', 'Annoying', 'A little', 'Not at all'], flaw: 'Leading. It states that waits are unacceptable and offers mostly negative answers.' },
  { id: 'informed', text: 'At your last visit, did you know how long you would wait?', options: ['Yes, someone told me', 'I asked and was told', 'No', 'I did not have to wait'] },
  { id: 'friendly', text: 'Were the reception and the doctor friendly and competent?', options: ['Yes', 'Partly', 'No'], flaw: 'Four questions in one: two people and two qualities.' },
  { id: 'cancel', text: 'The last time you could not come to an appointment, what happened?', options: ['I reached the clinic and cancelled', 'I tried but could not get through', 'I forgot', 'I decided not to call', 'This has never happened'] },
  { id: 'app', text: 'Would you like a modern app for your health?', options: ['Yes', 'Maybe', 'No'], flaw: 'Vague and flattering. "Modern" and "for your health" sell the idea, and nobody knows what the app would do.' },
  { id: 'age', text: 'How old are you?', options: ['Under 30', '30 to 50', '50 to 70', 'Over 75'], flaw: 'The groups overlap at 50, and people from 71 to 75 have no answer.' },
  { id: 'open', text: 'What should we do better?' },
];
const pack: Pack = {
  id: 'clinic', name: 'Clinic Queue', tagline: 'Booking and waiting for appointments at a small clinic.',
  oneLiner: 'Help patients and staff get through booking, cancelling and waiting with less stress.',
  company: companies.clinic, interviews: talk.interviews,
  expert: { themes: talk.themes, misleading: { interview: 'c3', why: 'Dominik speaks with confidence and offers solutions, but he hardly uses the clinic. He gets in through a private message, at lunch, and has no wait. His "ninety percent" comes from another industry. The useful parts slip out when he describes real events: he was calm once somebody told him the delay, and his assistant cannot get through either. Separate what people did from what they recommend.' } },
  survey: {
    intro: 'On paper at the desk and as a link on the website, for two weeks. 60 answers. People who gave up on the phone or stopped coming are not in it.',
    questions,
    responses: responses(23, questions, [
      { share: 4, weights: { how: [7, 2, 2, 1], unacceptable: [3, 4, 3, 1], informed: [0.7, 2, 7, 1], friendly: [6, 4, 0.5], cancel: [3, 5, 1, 1, 3], app: [3, 5, 3], age: [2, 6, 1, 0] } },
      { share: 3, weights: { how: [4, 6, 0.4, 3], unacceptable: [1, 2, 4, 3], informed: [1, 1.5, 6, 0.5], friendly: [8, 2, 0], cancel: [3, 4, 1, 0.4, 5], app: [1, 2, 7], age: [0, 0, 5, 5] } },
      { share: 2, weights: { how: [2, 1, 7, 0.5], unacceptable: [4, 4, 2, 0.5], informed: [0.4, 2, 7, 1], friendly: [5, 5, 1], cancel: [2, 5, 2, 2, 2], app: [6, 3, 1], age: [6, 4, 0, 0] } },
    ], { id: 'open', texts: ['Answer the phone.', 'I never know which type of appointment to choose.', 'Petra is wonderful, please give her a colleague.', 'Tell us when it takes longer. That is all.', 'More parking.', 'I could not cancel and then got an unfriendly letter.', '', 'The magazines are from last year.', 'Let me book for my mother.', 'All good, thank you.', 'I did not hear my name being called.', 'Cancelling online should be possible.', 'The chairs are too low for people with bad knees.', 'It was very loud.', 'I had to come twice because I had eaten breakfast.', 'A number system like at the town hall.', '', 'Please do not turn everything into internet.', 'Online booking is good, but Dr. Lind is never available there.', 'I waited 70 minutes for a prescription.', 'More languages on the website.', 'The toilet lock sticks.', 'I came an hour early because of the bus. Is there somewhere to sit outside?', 'A text message on the day before would help.', 'Very satisfied for 20 years.', 'Why do people who come later go in first?', '', 'I would wait more happily if I could go for a walk.', 'Prescriptions without an appointment, please.', 'Nothing.'] }),
  },
  tickets: [
    { id: 'Q-02', week: 1, channel: 'note from the desk', subject: 'Prescription', body: 'Patient booked a 20 minute consultation to pick up a repeat prescription. Third one this week.' },
    { id: 'Q-05', week: 1, channel: 'email', subject: 'Cancel Thursday', body: 'I have been trying to call since 8. Please cancel my appointment on Thursday at 9:20. I hope someone reads this in time.' },
    { id: 'Q-09', week: 2, channel: 'website form', subject: 'Which type?', body: 'My knee has hurt for three weeks. Is this acute or a consultation?' },
    { id: 'Q-11', week: 2, channel: 'email', subject: 'Letter about missed appointment', body: 'I tried to reach you five times that morning. I find the tone of your letter unfair.' },
    { id: 'Q-14', week: 3, channel: 'note from the desk', subject: 'Name not heard', body: 'Mr. S. sat in the waiting room for 40 minutes after he was called. He had not heard it. Very upset, understandably.' },
    { id: 'Q-18', week: 3, channel: 'website form', subject: 'Booking for my mother', body: 'The form says my phone number is already used by another patient. That is me. I want to book for my mother.' },
    { id: 'Q-21', week: 4, channel: 'email', subject: 'Invoice', body: 'I received an invoice for a travel vaccination that my insurance should cover. Can you check this?' },
    { id: 'Q-24', week: 4, channel: 'phone note', subject: 'Fasting', body: 'Patient came for a blood test and had eaten. Did not know. New appointment in nine days.' },
    { id: 'Q-27', week: 5, channel: 'website form', subject: 'No times shown', body: 'I choose "acute" and it shows the next free time in 11 days. That cannot be right, can it?' },
    { id: 'Q-30', week: 5, channel: 'email', subject: 'Thank you', body: 'Mr. Samir told us at 10 that it would take until 11. We went for a coffee. This is how it should always be.' },
    { id: 'Q-34', week: 6, channel: 'email', subject: 'Data protection', body: 'You called out my full name and "for the pregnancy test" across the waiting room. I work with two of the people who were sitting there.' },
    { id: 'Q-38', week: 7, channel: 'website form', subject: 'Confirmation', body: 'I booked, but I got no confirmation. Did it work? I will call to be safe.' },
    { id: 'Q-41', week: 7, channel: 'note from the desk', subject: 'Double booking', body: 'Patient booked online and also called because she was not sure. Two slots used.' },
    { id: 'Q-45', week: 8, channel: 'email', subject: 'Language', body: 'My husband does not read the language well. Is there a page in English or Turkish?' },
    { id: 'Q-49', week: 9, channel: 'website form', subject: 'Late', body: 'I am ten minutes late because of the train. Can I still come? There is no way to tell you.' },
    { id: 'Q-52', week: 9, channel: 'phone note', subject: 'Care service', body: 'Care service wants to move the appointments of four residents. Needs four forms. Forms are not in the folder.' },
    { id: 'Q-55', week: 10, channel: 'email', subject: 'Left without being seen', body: 'I left after 80 minutes. I did not want to stand in the queue at the desk to say so.' },
    { id: 'Q-58', week: 11, channel: 'website form', subject: 'Parking', body: 'Is there parking for people with a disability? I cannot find it on your page.' },
    { id: 'Q-61', week: 11, channel: 'email', subject: 'Reminder?', body: 'My dentist sends a message the day before. Could you do that too? I nearly forgot.' },
    { id: 'Q-66', week: 12, channel: 'note from the desk', subject: 'Swan', body: 'Mr. K. missed his fourth appointment. Says there was a swan on the road. Please advise.' },
  ],
  analytics: {
    columns: ['Week', 'Appointments', 'Booked online', 'Online bookings corrected by staff', 'Missed', 'Cancelled in time', 'Calls 8 to 10h', 'Calls not answered 8 to 10h', 'Median wait, minutes', 'Longest wait, minutes'],
    weeks: [[1, 548, 117, 38, 58, 31, 512, 201, 34, 96], [2, 561, 124, 41, 63, 29, 530, 219, 37, 104], [3, 539, 119, 37, 57, 33, 498, 188, 33, 88], [4, 552, 121, 42, 62, 30, 521, 210, 36, 99], [5, 417, 96, 30, 38, 28, 372, 104, 24, 61], [6, 566, 126, 43, 66, 28, 547, 236, 41, 118], [7, 558, 123, 39, 61, 31, 526, 214, 36, 101], [8, 544, 120, 40, 59, 32, 508, 197, 35, 94], [9, 571, 129, 45, 69, 27, 561, 251, 43, 124], [10, 549, 122, 40, 60, 31, 517, 205, 36, 97], [11, 555, 125, 41, 61, 30, 524, 211, 37, 103], [12, 546, 121, 39, 59, 32, 509, 196, 34, 92]],
    notes: ['Week 5 had a public holiday and one day less.', 'Waiting time runs from the booked time, not from arrival. Early arrivals wait longer than this shows.', 'Weeks with more unanswered calls also have more missed appointments. That fits the interviews, but it does not prove the cause.', '"Missed" includes people who left the waiting room.'],
  },
  abTest: { name: 'cancel link in the confirmation', hypothesis: 'We believe that a "cancel or move" link in the confirmation email will turn some missed appointments into free slots. Ran for six weeks with online bookings only, because phone bookings have no email.', rows: [{ group: 'A: phone number to call', people: 372, converted: 25, guardrail: 41 }, { group: 'B: link to cancel or move', people: 368, converted: 58, guardrail: 20 }], metric: 'Cancelled at least 24 h before', guardrail: 'Missed', notes: 'More people cancelled in time and fewer appointments were missed. Remember who is in this test: people who booked online and have email. Walter is not one of them.' },
  screen: { title: 'Online booking', about: 'The current online booking page. Compare it with what Hanne, Leyla and Petra say. It has at least seven problems.', html: `<div class="m-bar"><b>LINDENHOF</b> · Patient portal</div><div class="m-h">Appointment request form</div><p class="m-err m-small">* Fields marked with an asterisk are mandatory</p><div class="m-sub">Appointment type *</div><div class="m-input">Please select: Acute / Consultation / Check-up / Follow-up</div><div class="m-sub">Attending physician *</div><div class="m-input">Dr. Yilmaz (Dr. Lind not bookable online)</div><div class="m-table"><span class="m-btn2">Tue 08:10</span><span class="m-btn2">Tue 08:20</span><span class="m-btn2">Tue 08:30</span><span class="m-btn2">Wed 14:50</span><span class="m-btn2">Fri 11:10</span><span class="m-btn2">Fri 11:20</span></div><div class="m-input m-faint">Mobile number of patient *</div><div class="m-input m-faint">Remarks</div><p class="m-small m-faint">No-shows will be recorded. For cancellations call 8:00 to 10:00.</p><div class="m-between"><span class="m-btn">Reset form</span><span class="m-link m-small">Submit request</span></div>` },
};
export default pack;
