import type { Pack, SurveyQuestion } from './types';
import { interviews, responses } from './build';
import { companies } from './companies';

const talk = interviews([
  { id: 'p1', person: 'Sofia', about: 'Sofia, 34, freelance illustrator for seven years. Works for publishers and small companies. Pays for the full plan.', text: `
Q: Can you tell me about an invoice that was paid late?
A: Which one? There's a children's book publisher, lovely people, really, we've worked together for four years. They pay on day sixty. It says thirty on the invoice. It says thirty every time.
Q: What do you do when day thirty has passed?
A[shame]: I look at it. Every morning, I open the page and there's this red label. And then I do something else. I water the plants. I have extremely healthy plants.
Q: What keeps you from writing to them?
A[shame]: The editor is my contact, and she has nothing to do with accounting. If I write to her "where is my money", she's embarrassed, I'm embarrassed, and two weeks later she has a new book to give to someone. I don't want to be the difficult one. Nobody has ever said that to me, but you do think it.
Q: Did you write in the end?
A: On day fifty-two. I wrote for an hour. For five sentences! First I wrote about the weather. Then I deleted the weather. My boyfriend had to read it and he said it sounds like an apology.
Q: What happened next?
A[details]: She answered after ten minutes. "Oh no, accounting has been waiting for the order number, didn't anyone tell you?" No. No one had told me. So it wasn't lying there because they didn't want to pay. It just lacked a number.
Q: How did you feel then?
A: Relieved. And stupid. Fifty-two days of a stomach ache because of a number.
Q: Had you seen the reminder button in the app?
A[tone]: Yes. I pressed it once, two years ago, with another client. It sent something like "Your payment is overdue. Please settle the outstanding amount immediately." In my name! I had always written to him with hello and a drawing in the signature. He called me and asked if everything was all right with me.
Q: And since then?
A[tone]: Never again. I'd rather write it myself. It has to sound like me. Or it has to sound like nobody, like a machine that does this to everyone, then it's not personal. The in-between is the worst.
Q: Interesting. You would accept it from a machine?
A: From accounting. If I had an accounting department called, I don't know, Renate. Renate could be strict. I would send Renate everywhere. I've thought about inventing an email address for her.
Q: How do you find out that an invoice has been paid?
A[unsure]: I look in the banking app. The connection with your thing is always a day behind, and once it showed an invoice as open that had been paid the day before. I had already half written the email. If I had sent it, I would have had to move to another country.
Q: When do you write your invoices?
A: Straight after finishing. Well. That's what I tell people. Honestly, at the end of the month, or when the account gets low. The last one was, let me see, five weeks after I delivered. So I shouldn't complain about sixty days, really.
Q: Why does it take you five weeks?
A[shame]: Because then I'd have to look at the price again. Whether it's too much. When I've sent it, it's real. My mother is a nurse, she thinks I get money for painting rabbits. I do get money for painting rabbits. By the way, do you need illustrations for your study? Just asking.
Q: If one thing changed, what would help most?
A: That I don't have to be the one who asks.` },
  { id: 'p2', person: 'Marco', about: 'Marco, 41, freelance developer. Two large clients. Answered our call for participants within a minute.', text: `
Q: How do you deal with late payments?
A: I don't have late payments. It's a question of attitude. Day one after the due date, a reminder goes out. Day seven, the second. Day fourteen, I stop working. People are far too soft, that's the whole problem in this business.
Q: When was the last time you sent a reminder?
A: I send them all the time.
Q: Could you tell me about the most recent one?
A: Let me think. That was, hm. It would have been the agency. Two years ago? They had forgotten it, somebody was on holiday. It was paid on the same day.
Q: And since then?
A: Since then it runs by itself. I have two clients, the insurance company and the car people. They have a portal. I enter my hours, someone clicks on it, the money comes on the fifteenth. I don't even write an invoice in the real sense, it's generated.
Q: So how do you use our product?
A: For the taxes. And for small things, when I build a website for a friend or so. Those, okay, those I sometimes don't invoice at all. It's not worth the trouble. The guy with the bike shop still owes me something, now that I say it.
Q: How long has that been?
A: Since summer. The summer before last.
Q: Have you sent a reminder on day one, day seven, day fourteen?
A[shame]: No, well, that's different. I know him. We ride together on Sundays. I'm not going to ruin my Sunday for four hundred euros.
Q: How is that different from the freelancers you called soft?
A: They depend on it. I don't. Okay, you have a point, that would be a reason to be stricter, not softer. Let me put it like this: in business I'm strict. My wife does the private stuff, actually she did the agency one as well, she used to work in a law firm. She writes a sentence and people pay.
Q: Your wife wrote that reminder?
A[tone]: She did. She says you have to be friendly and exact. No exclamation marks, no "unfortunately". Amount, date, account, done. I would have written three paragraphs, probably about principles.
Q: What would you recommend that we build?
A: Full automation. Set it once, it escalates by itself, up to the collection agency. No feelings. And an API. And a public list of companies that pay late, that would be a real service. I would build that in a weekend.
Q: Would you use the automation yourself?
A: I don't need it, as I said. But the others need it. I talk to a lot of freelancers, I give a talk once a year at a meetup, "Know your worth". It's always full. Afterwards people come up to me and say that it opened their eyes.
Q: Do you know what they do differently afterwards?
A: No idea. Good question. I should ask that. They want the slides, mostly.
Q: Is there anything in invoicing which costs you time?
A[unsure]: Checking. My tax person asks every quarter which payment belongs to which invoice, and the car people pay three together, in one sum, with a number that isn't mine. So then I sit there with a calculator. That's a Saturday. Your app shows those as open, by the way, all three of them, so if it had sent automatic reminders, they would have gone to my biggest client. Hm. That would not have been good, now that I think about it.
Q: So full automation, but not for that client.
A: Right, you would need an exception. Or it asks me before. But then it's not automatic any more. You'll figure it out. You're the designers.` },
  { id: 'p3', person: 'Ji-woo', about: 'Ji-woo, 29, translator for three languages. Fourteen active clients in five countries. On the free plan after cancelling the full plan.', text: `
Q: How many invoices do you send in a month?
A: Between five and twenty. They are small. Eighty euros, a hundred and forty. An agency in one country, a lawyer in another. It's like running a kiosk.
Q: And how many are open right now?
A[unsure]: I think six. I'd have to check. In the app it says nine, but I believe three have been paid, one was in another currency and arrived with the fee taken off, so the amount doesn't match and the app says "partly paid". For four euros!
Q: How do you handle that?
A[unsure]: I have a notebook. The notebook is the truth. The app is for making the PDF.
Q: What happens in the notebook?
A: I cross things out. It's very satisfying. I had a professor who did everything on index cards and I laughed about him, and now look at me. It's a beautiful notebook, though, from a shop in Seoul. My cousin sends them.
Q: Tell me about the last time an invoice came back or was refused.
A[details]: Last week. A big agency. "Invoice rejected, please add the vendor code and the project ID." In a portal, where I first had to create an account. It had been lying there for three weeks before anyone told me. So in my thirty days, twenty-one were gone, and then the thirty days started again from zero.
Q: Does that happen often?
A[details]: With agencies, always. Each one wants something different. One wants it as one file with the time sheet. One wants the address of the parent company. I have a list in the notebook, what who wants. If I forget it, nobody calls me. It just doesn't get paid, silently.
Q: What do you do when it's silent?
A[shame]: I wait. I tell myself, maybe tomorrow. In my family you don't talk about money, you put it in an envelope and look the other way. And in a foreign language it's harder. I'm a translator and I still ask a friend whether my reminder is too direct or not direct enough. In German it has to be more direct, my friend says. In Japanese I would practically have to apologize that they owe me something.
Q: Have you used the reminder in the app?
A[tone]: It has only the one text, and only in English. I can't send that to Osaka. They would think someone had died.
Q: You cancelled the full plan. How did that come about?
A: August. I had hardly any work in August. I thought, why am I paying nine euros for nothing. In September I wanted to come back, and then I noticed that the free one is enough if I put several jobs into one invoice.
Q: So three invoices a month are enough for you?
A: They have to be. It's a bit of a trick. The clients don't love it, and it means that I get paid later, because I wait until I have enough for one. That's stupid when I say it like that. I'm saving nine euros and waiting two weeks for four hundred.
Q: What would be worth nine euros in August?
A: If it told me: this one is still open since May, and I'll write to them for you. I had one from May. I found it in October in the notebook, on a page that was stuck to the other one. Coffee.
Q: Did you get the money?
A: In December. They were very friendly. They asked why I hadn't said anything.` },
  { id: 'p4', person: 'Ruben', about: 'Ruben, 52, photographer, weddings and companies. Self-employed for 24 years.', text: `
Q: You have been doing this for a long time. What has changed?
A: Everything and nothing. I used to bring the invoice with the prints, in an envelope. The bride's father paid in cash and gave me a schnapps. Now it's PDFs and nobody gives me a schnapps.
Q: How do payments go today?
A: Weddings I take beforehand, that's no problem at all. Whoever has a wedding pays. The companies are the thing. The bigger, the slower. I have a car dealer who pays within the hour, and a hospital group that needs three months.
Q: Tell me about the hospital group.
A[details]: I took portraits of forty doctors, that's three days of work, doctors never have time. I sent the invoice to the lady from communications who had booked me. She was then on maternity leave. The invoice was lying in an inbox which nobody read. After six weeks I called, and a very nice gentleman says, yes, for us it has to go to a central address, as a PDF with nothing else attached. It is written in our terms. Page eleven.
Q: How did you find out whom to call?
A: I went there. I had to photograph the new wing anyway. I walked through the cellar until I found accounting. They had cake, someone's birthday. After that it took four days. If you've eaten cake with somebody, you're not a number any more.
Q: So you have no trouble asking for money?
A[shame]: At fifty-two, no. I've got two kids at university. Although. With the companies no. There is a couple, I did their wedding last year, and they wanted extra prints, an album, for six hundred euros. And then I heard that they've separated. It's still open. What am I supposed to do, send a reminder for a wedding album?
Q: What have you done?
A[shame]: Nothing. My wife says money is money. I think I'll never see it. I also haven't deleted it, so it's red in your program, every time I open it. A little divorce at the top of the list.
Q: Would you want to remove it from the list?
A: Yes! Or put it somewhere else. "Forgiven", or something like that. I can't cancel it, because of the tax. But I don't need to be told about it every day.
Q: How do you write reminders in general?
A[tone]: Short. "Hello, did this get lost? Best wishes, Ruben." It leaves them a way out. Nobody likes to be caught. If you give people a way out, they pay. The second one is from my wife, from the office address, and that one has a date in it.
Q: Do you use the reminder button in Paid?
A[tone]: I read the text and thought, no. "Immediately." You don't write that to someone who will marry again in five years, maybe.
Q: How do you know that you've been paid?
A[unsure]: My wife does the bank on Fridays. So on a Thursday, I can have a client on the phone and not know if they've paid. That happened. I was a bit cool with someone, and he had paid on Monday. I apologized with a print. Twenty-four years, and still.
Q: What does your wife use?
A: Paper, and a green pen. She doesn't trust the red.` },
  { id: 'p5', person: 'Amara', about: 'Amara, 31, freelance designer for eighteen months, before that employed at an agency. Pays for the full plan.', text: `
Q: What was it like to send your first invoice?
A[details]: Terrifying. I looked up what has to be on it, and every page says something else. I forgot the tax number. The client's accountant wrote back, quite kindly, and I wanted to sink into the ground. Since then I check every invoice about five times, and I still think that there's something missing.
Q: What do you check?
A[details]: The address, the number, the date, whether the tax is right. Whether their name is spelled correctly. What I can't check is what they need. You don't know that you don't know. The last client wanted a "cost center". I had to look up what that is.
Q: How do you feel in the weeks after you have sent it?
A[unsure]: The first two weeks I'm cool. Then I begin to wonder whether it arrived at all. Because if it's in the spam folder, they're thinking, how strange that she doesn't send an invoice, and I'm thinking, how strange that they don't pay. And both of us are polite.
Q: Has that happened?
A[unsure]: Yes, in spring. Five weeks. It really was in spam. I only noticed because I happened to talk to him about something else, and he said, by the way, you still have to send me the bill.
Q: You said you were happy with the app when we wrote to each other. What do you like?
A: That it looks professional. The PDF is nice, I changed the font. And that I can see how much came in this year, there's a chart. I look at it when I have doubts. Which is about every Tuesday. I once put it on a slide for my parents.
Q: And what do you do when something is overdue?
A[shame]: I've had two. With one I lied. I wrote that my accountant had asked about it. I don't have an accountant. But then it wasn't me who wanted the money, it was this accountant. It worked immediately. I felt very clever and quite bad.
Q: Why quite bad?
A: Because I'm supposed to be a grown-up with a business. Real business people just ask. I listened to a talk about it, "Know your worth", and I was so motivated for three days.
Q: What happened after the three days?
A[tone]: Then there was a real email to write. And it's not about my worth, it's about this one person I'd like to work with again. A talk doesn't give you a sentence. I would have needed the sentence.
Q: What does the sentence need?
A[tone]: Friendly, short, and without blame. And it should have the invoice attached again, so they don't have to look for it. And maybe a question at the end that's easy to answer, like, do you need anything else from me? Then they can say "oh yes, the cost center", and nobody has lost face.
Q: Would you let the app send that by itself?
A[tone]: No. God, no. I'd want to read it first. If I just have to press OK, that's fine. If it were written already and lying there on the right day, I think I'd do it. It's the starting that's bad.
Q: What would worry you about it?
A[unsure]: That they paid yesterday. That would be my nightmare. It would have to say something like, if this has crossed with your payment, please ignore it. My old agency always wrote that, now I understand why.
Q: Thinking about the last year, was there a month when you didn't need the app?
A: July. I was with my family. I nearly cancelled. Then I forgot to cancel, to be honest, so that's a success for you, I guess.` },
], [
  { id: 'shame', name: 'Asking for money feels like a risk to the relationship', insight: 'Freelancers wait weeks before they ask, because the person they write to is also the person who gives them work. They water plants, lie about an accountant or let the money go. The hard part is starting, and being the one who asks.' },
  { id: 'details', name: 'Many late invoices are stuck, not refused', insight: 'An order number, a central address or a cost center is missing, and nobody tells the freelancer. The invoice waits in silence, while the freelancer believes the client does not want to pay.' },
  { id: 'unsure', name: 'People do not trust the payment status', insight: 'Bank data is late, sums do not match, emails land in spam. Users check elsewhere before every reminder, because the worst case is to remind someone who has already paid.' },
  { id: 'tone', name: 'The message must sound like them, or like nobody', insight: 'The fixed text is too harsh and in one language. People want a short, friendly draft with a way out for the client, ready on the right day, which they read before it goes out.' },
]);

const questions: SurveyQuestion[] = [
  { id: 'clients', text: 'How many clients have you worked for in the last three months?', options: ['1 to 2', '3 to 5', '6 to 10', 'More than 10'] },
  { id: 'afraid', text: 'Why are you afraid to ask clients for money?', options: ['I do not want to seem rude', 'I fear losing the client', 'I do not know what to write'], flaw: 'It assumes that people are afraid, and there is no answer for those who are not.' },
  { id: 'last', text: 'Think of the last invoice that was paid late. What was the reason, as far as you found out?', options: ['Something was missing on the invoice', 'It went to the wrong person or got lost', 'The client pays late in general', 'The client had money problems', 'I never found out', 'I have had no late invoice'] },
  { id: 'remind', text: 'How many days after the due date did you first contact the client?', options: ['Within 3 days', '4 to 14 days', '15 to 30 days', 'More than 30 days', 'Not at all'] },
  { id: 'auto', text: 'Would you like to save time and get paid faster with automatic reminders?', options: ['Yes', 'No'], flaw: 'A sales pitch with a question mark. It names only the benefits and hides the risk that people talk about in interviews.' },
  { id: 'quality', text: 'Are the templates professional and easy to change?', options: ['Yes', 'No', 'I do not use them'], flaw: 'Two questions in one. A template can look professional and be hard to change.' },
  { id: 'check', text: 'Before you contacted that client, where did you check if the invoice had been paid?', options: ['In Paid', 'In my bank account', 'In my own list', 'I did not check'] },
  { id: 'open', text: 'Anything else?' },
];
const pack: Pack = {
  id: 'paid', name: 'Paid', tagline: 'Invoicing and late payments for freelancers.',
  oneLiner: 'Help freelancers get paid on time without damaging the relationships they live from.',
  company: companies.paid, interviews: talk.interviews,
  expert: { themes: talk.themes, misleading: { interview: 'p2', why: 'Marco gives clear rules that he does not follow himself. His two clients pay through a portal, his last reminder was two years ago, and his wife wrote it. He recommends full automation for "the others", and then notices that it would have annoyed his biggest client. His advice is a talk, not evidence. What he really does (never asking the friend from the bike shop) supports the pattern of the other four.' } },
  survey: {
    intro: 'Shown inside the app for one week. 60 answers. People who cancelled could not see it.',
    questions,
    responses: responses(37, questions, [
      { share: 5, weights: { clients: [1, 5, 4, 1], afraid: [5, 5, 3], last: [4, 3, 3, 0.7, 2, 0.4], remind: [0.5, 2, 4, 3, 1.5], auto: [5, 4], quality: [4, 4, 1], check: [1.5, 7, 2, 0.4] } },
      { share: 3, weights: { clients: [0, 1, 3, 6], afraid: [4, 3, 5], last: [6, 3, 2, 0.5, 2, 0], remind: [0.3, 2, 3, 4, 2], auto: [6, 3], quality: [2, 6, 1], check: [1, 5, 5, 0.3] } },
      { share: 1.5, weights: { clients: [7, 2, 0, 0], afraid: [2, 2, 1], last: [1, 1, 2, 0.4, 1, 6], remind: [3, 3, 1, 0.4, 2], auto: [8, 1], quality: [3, 1, 5], check: [4, 4, 1, 1] } },
    ], { id: 'open', texts: ['The reminder text is horrible, sorry.', 'I am not afraid. I just do not get around to it.', 'Please add a field for the order number.', 'Good app, thank you!', 'I check the bank first, because the status here is often wrong.', 'French, please.', '', 'It would help if clients had to confirm that they received it.', 'Nine euros is too much in months without work.', 'I would like to choose the tone.', 'A dark mode would be nice.', 'My client said the invoice was in spam.', 'Can I put an invoice aside without deleting it?', 'Works for me.', 'Every agency wants something different on the invoice.', 'No automatic emails to my clients, ever.', '', 'The chart is motivating.', 'Partial payments are confusing.', 'I wrote to one client who had already paid. Never again.', 'More fonts.', 'I wish it would just tell me what to do next.', 'Time tracking would be great.', 'I have one client who always pays late and I still love them.', 'Invoice numbers cannot start at 100?', 'Does the client see that I opened the page?', '', 'Reminders should attach the invoice again.', 'I pay for this and use it twice a year.', 'All good.'] }),
  },
  tickets: [
    { id: 'P-311', week: 1, channel: 'email', subject: 'Order number', body: 'My client needs a purchase order number on the invoice. Where can I add it? I have put it in the address for now.' },
    { id: 'P-314', week: 1, channel: 'chat', subject: 'Shows open, was paid', body: 'Invoice 2024-18 shows as late, but the money arrived yesterday. I almost sent a reminder!' },
    { id: 'P-320', week: 2, channel: 'email', subject: 'Reminder text', body: 'Can I change the text of the reminder? "Immediately" is not how I speak with my clients.' },
    { id: 'P-323', week: 2, channel: 'email', subject: 'Pause my plan', body: 'I have no work until October. Can I pause and not cancel?' },
    { id: 'P-329', week: 3, channel: 'chat', subject: 'Mistake in sent invoice', body: 'I sent an invoice with the wrong address. The edit button is grey. What now?' },
    { id: 'P-333', week: 4, channel: 'email', subject: 'Email from my client', body: 'My client asks if your reminder is a scam, because the sender is not me.' },
    { id: 'P-338', week: 4, channel: 'chat', subject: 'Logo', body: 'My logo looks blurry in the PDF.' },
    { id: 'P-341', week: 5, channel: 'email', subject: 'Did it arrive?', body: 'Is there a way to see whether the client has opened the invoice? I have heard nothing for four weeks.' },
    { id: 'P-346', week: 5, channel: 'email', subject: 'Cancel', body: 'I cancel because I do not have enough invoices at the moment. Maybe I will be back.' },
    { id: 'P-352', week: 6, channel: 'chat', subject: 'Partly paid', body: 'The bank took a fee of 3.80. Now the invoice is "partly paid" forever. How do I close it?' },
    { id: 'P-357', week: 7, channel: 'email', subject: 'Late fee', body: 'Am I allowed to charge a late fee? How much? Your help page only says "it depends".' },
    { id: 'P-360', week: 7, channel: 'email', subject: 'Reminder sent twice', body: 'I pressed the button, nothing happened, so I pressed again. My client got two. That was very unpleasant.' },
    { id: 'P-366', week: 8, channel: 'chat', subject: 'Other language', body: 'I need the invoice in Spanish and the reminder too.' },
    { id: 'P-371', week: 8, channel: 'email', subject: 'Vendor number', body: 'Rejected again because of a missing vendor number. Can the app remember this per client?' },
    { id: 'P-374', week: 9, channel: 'email', subject: 'Hide one invoice', body: 'There is one invoice that I will never collect, for personal reasons. Please let me hide it from the first page.' },
    { id: 'P-380', week: 10, channel: 'chat', subject: 'Password', body: 'The reset link has expired. I clicked on it after ten minutes.' },
    { id: 'P-383', week: 10, channel: 'email', subject: 'Thank you', body: 'I finally sent a reminder and they paid on the same day and said sorry. I should have done that a month ago.' },
    { id: 'P-388', week: 11, channel: 'email', subject: 'Tax report', body: 'Can I download all invoices of the year as one file for my tax advisor?' },
    { id: 'P-392', week: 11, channel: 'chat', subject: 'Three in one payment', body: 'My client paid three invoices with one transfer. How do I tell the app?' },
    { id: 'P-397', week: 12, channel: 'email', subject: 'Cancel', body: 'It is a nice app, but it does not get me paid any faster. I could do the PDF myself.' },
  ],
  analytics: {
    columns: ['Week', 'Active paying accounts', 'Cancelled', 'Invoices sent', 'Became late', 'Late with a reminder', 'Reminder page opened', 'Reminder sent', 'Late: order or vendor number missing', 'Median days until paid'],
    weeks: [[1, 1532, 24, 1310, 432, 84, 291, 88, 121, 37], [2, 1521, 26, 1254, 418, 79, 280, 83, 118, 38], [3, 1518, 23, 1402, 455, 91, 302, 95, 127, 37], [4, 1509, 27, 1988, 641, 122, 418, 128, 182, 36], [5, 1501, 25, 1222, 402, 80, 266, 84, 110, 38], [6, 1494, 26, 1198, 397, 77, 259, 80, 113, 38], [7, 1487, 28, 1265, 421, 82, 284, 86, 119, 39], [8, 1481, 25, 2013, 668, 131, 431, 137, 190, 37], [9, 1470, 30, 1144, 381, 74, 248, 77, 106, 39], [10, 1458, 31, 1096, 370, 70, 239, 73, 104, 40], [11, 1449, 29, 1120, 374, 73, 245, 75, 107, 39], [12, 1441, 33, 1871, 629, 121, 409, 126, 178, 38]],
    notes: ['Weeks 4, 8 and 12 are ends of the month.', 'About seven in ten people who open the reminder page leave without sending.', '"Reminder sent" is higher than "Late with a reminder", because some people send more than one.', 'Reasons for lateness come from a field that only about half of the users fill in.'],
  },
  abTest: { name: 'drafted reminder', hypothesis: 'We believe that people send more reminders when a short, friendly draft is ready and they can edit it. Ran for 21 days with people who opened the reminder page.', rows: [{ group: 'A: fixed text', people: 604, converted: 181, guardrail: 9 }, { group: 'B: friendly draft, editable', people: 611, converted: 287, guardrail: 11 }], metric: 'Sent a reminder', guardrail: 'Contacted support about a reminder', notes: 'More people sent a reminder, and support contacts did not clearly change. The test does not show yet whether invoices were paid sooner. That is what users and the business care about, so it is the next thing to measure.' },
  screen: { title: 'Dashboard with reminder', about: 'The current dashboard, right after opening a late invoice. Compare it with what Sofia, Ruben and Amara say. It has at least seven problems.', html: `<div class="m-bar m-between"><b>paid.</b><span>Dashboard · Invoices · Clients · Reports · Tax · Settings</span></div><div class="m-row"><div class="m-card"><div class="m-small">REVENUE YTD</div><div class="m-sub">€18,240.55</div></div><div class="m-card"><div class="m-small">OUTSTANDING</div><div class="m-sub m-err">€3,190.00</div></div><div class="m-card"><div class="m-small">AVG. DSO</div><div class="m-sub">41.3</div></div></div><div class="m-card"><div class="m-between"><b>INV-2041 Studio Nord</b><span class="m-err"><b>OVERDUE!!!</b></span></div><p class="m-small m-faint">Status last synced 26 hours ago</p><p>Preview: "Dear customer, your payment is overdue. Please settle the outstanding amount immediately."</p><p class="m-small m-faint">This text cannot be changed</p><div class="m-row"><span class="m-btn">Send reminder</span><span class="m-btn">Delete invoice</span></div></div><div class="m-card m-between"><span>INV-2017 Wedding album</span><span class="m-err"><b>OVERDUE!!!</b></span></div>` },
};
export default pack;
