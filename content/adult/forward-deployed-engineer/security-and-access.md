---
title: Security and access in the customer's environment
kind: lesson
summary: You are a guest with keys. Least privilege, secrets, personal data, AI-specific risks, and how to pass the security review.
minutes: 35
---
@objectives
- Request and use access according to least privilege
- Handle secrets and customer data correctly
- Prepare a security review in advance
- Recognise risks specific to AI systems

## You are the risk

From the point of view of the customer's security team, you are an external person with a laptop, broad curiosity and a deadline. Attackers like to use exactly such accounts. Act so that nobody has to rely on your good intentions.

## Access

- **Own, named account.** Never shared. Every action must be attributable.
- **Least privilege.** Ask for the four tables you need, not the whole database. It is approved faster too.
- **With an expiry date.** Suggest it yourself: "Until 30 June, please."
- **Separate people and services.** The nightly job has its own identity with its own rights, not yours. Otherwise the pipeline dies on the day your account is closed.
- **Hand back** what you no longer need, unasked. Nothing earns the trust of a security team faster.

:::reveal A helpful administrator sends you the password of the database owner "so you can get going". What do you do?
Do not use it. "Thank you, but I would rather have an account of my own with read access to these four tables. That way you can always see what I did." Then ask for the password to be changed, since it has now been sent in a message. Friendly, without a lecture.
:::

:::check
? multi: Which requests will please the security team?
- [x] Access until 30 June
- [x] An account in your own name
- [ ] Read access to every table, to save further requests
- [x] A separate account for the nightly job
> Least privilege, named, separate, and with an end.
:::

## Secrets

Passwords and keys belong in the customer's **secret store**, never in code, configuration files in the repository, tickets or chat. If one slips through, it is not enough to delete the line, because it remains in the history. **Rotate first**, then clean up, then report.

Better still are identities without lasting secrets: short-lived tokens issued by the platform to a service.

## Data

Three questions before every copy:

1. **Do I need it?** Names of drivers are irrelevant for yard planning. What you do not have cannot leak.
2. **Where may it be?** Some data may not leave the country, the network or a certain system. Your laptop is a different place. So is an external AI service.
3. **When will it be deleted?** Including test extracts and that file in the downloads folder.

For tests, mask or replace personal details, and be aware that masking is not anonymity: date, place and lorry can identify a driver without a name. In the UK and the EU, the UK GDPR and the GDPR apply; Pakistan and other countries have their own rules. You need not be a lawyer, but you must know **whom to ask**: usually the data protection officer.

:::pitfall The quick export
"Could you just send me the file by email, then I can have a look at home?" Most incidents in this trade do not begin with hackers but with convenience. Work where the data is.
:::

## AI-specific risks

| Risk | Example | Protection |
|---|---|---|
| **Prompt injection** | an email or document contains instructions to the model | treat content as data; limit tools and rights in code |
| **Over-broad retrieval** | the assistant answers from a document the user may not see | apply the **user's** permissions when searching, not the service's |
| **Data leaving the premises** | prompts with personal data go to an external service | check contract, region and retention; reduce the data |
| **Too much agency** | an agent can delete records | narrow tools, confirmation for what cannot be undone |
| **Leaking logs** | complete prompts in a log that everybody can read | treat logs as customer data |

The second is the most frequent mistake in internal assistants. The service account can read everything, the search covers everything, and a trainee asks about salaries. Permissions must be checked **at the time of the search and in the name of the person asking**.

:::key The dangerous combination
A system becomes critical when three things come together: access to **private data**, contact with **untrusted content**, and a way of **sending something out**. Remove one of the three, and most attacks lose their effect.
:::

:::check
? match: Match the example to the risk
- An email contains orders to the model => prompt injection
- The answer quotes a file the user may not open => over-broad retrieval
- The agent can delete records => too much agency
- Prompts with personal data go abroad => data leaving the premises
> Over-broad retrieval is the most frequent mistake in internal assistants.
:::

## Passing the review

Security reviews take long when information arrives in drops. In week one, prepare a folder:

- a diagram of all data flows, with arrows and names of the systems
- a table: which data, where stored, how long, who has access
- a list of all accounts and their rights
- the list of external services and third-party components
- how to switch it off, how to restore it, who is called at night

Then ask for half an hour, **before** a date depends on it: "What have I overlooked?" Whoever is asked for advice reviews differently from someone presented with finished facts.

## If something happens

Report at once, even if it is embarrassing and you are not certain. Contain (lock the key, stop the service), preserve evidence (do not "tidy up"), inform the customer's agreed contact. Legal deadlines can be short: under the GDPR, the organisation responsible generally has 72 hours to notify the authority of a reportable breach, and that time also runs while you hesitate.

## Work it out

:::reveal You discover that an API key was committed to the customer's repository three weeks ago, by you. What are your next four steps, in order?
1. Have the key revoked and replaced. 2. Inform the customer's security contact: what, since when, who could see it. 3. Together check the logs for use of the key in that period. 4. Then remove it from the history and set up an automatic check that prevents a repetition. Those who begin with step 4 look as though they wanted to hide something.
:::

@quiz
? single: Which access request is best?
- [ ] "Admin on everything for now, and we'll reduce it before going live" :: Later never comes.
- [ ] "The same rights as Farah" :: Far more than needed.
- [x] "Read access to these four tables, own account, until 30 June" :: Least privilege, attributable, limited in time.
- [ ] "Farah's login, that is quicker" :: Nobody could tell who did what.

? order: An API key was committed to the repository. Put the steps in order
= revoke and replace the key | inform the security contact | check logs for misuse | clean the history and prevent repetition
> Stop the damage first, then be open, then investigate, then tidy.

? single: Why should the nightly job not run under your account?
- [ ] It would be slower :: No.
- [x] It ends when your account is closed, and it has rights it does not need :: Services have identities of their own.
- [ ] Your account has no password :: No.
- [ ] Logs would be too long :: No.

? single: An internal assistant searches all company documents with a service account that can read everything. The main risk is:
- [ ] The search is slow :: Not the main risk.
- [x] Users receive content they are not permitted to see :: Search must apply the rights of the person asking.
- [ ] The documents are changed :: It only reads.
- [ ] Too few documents are found, as the index is incomplete :: Rather too many.

? multi: Which three together form the dangerous combination?
- [x] Access to private data :: What could be stolen.
- [x] Contact with untrusted content :: How an attacker gets in.
- [x] A way of sending something out :: How the data leaves.
- [ ] A web interface :: Not decisive in itself.
- [ ] A large model :: Size does not matter.

? single: Masked data contains no names, but date, gate and lorry number plate. Is it anonymous?
- [ ] Yes, as the names and addresses have been removed :: The plate alone can identify a driver.
- [x] No: combinations of details can identify a person :: Treat it as personal data.
- [ ] Only on weekdays :: No.
- [ ] Yes, if the file is encrypted :: Encryption protects transport, not anonymity.

? type: Under the GDPR, within how many hours must a reportable breach generally be notified to the authority?
= 72 | 72 hours | seventy-two
> 72 hours after becoming aware of it. So report internally at once.

? single: When is the best time to talk to the security team?
- [ ] After the prototype has succeeded, when there is something finished to be examined :: You are then presenting finished facts.
- [ ] When they get in touch :: Too late.
- [x] In the first week, asking for advice and bringing a diagram of data flows :: They become advisers instead of a barrier.
- [ ] On the day before go-live :: The classic cause of a postponed launch.

@cards
Four qualities of good access | Named, least privilege, expiry date, separate for people and services
A leaked secret: first step | Revoke and replace it; cleaning the history comes last
Three questions before copying data | Do I need it? Where may it be? When will it be deleted?
Permission rule for AI search | Apply the rights of the person asking at the time of the search
The dangerous combination | Private data, untrusted content, a way to send out
What speeds up a security review | A prepared folder in week one, and asking for advice early
