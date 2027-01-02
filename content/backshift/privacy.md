# Backshift Privacy Policy

Effective January 2, 2027. This policy covers the website and its waitlist now, and the Backshift service from the day it opens. Until then, we hold no customer accounts, code or chats.

## The short version

- Today, Backshift is a website with a waitlist. It has no accounts or checkout, and its own code sets no cookies.
- If you join the waitlist, we store your email address and your answers to three short questions. We use them to choose early testers and email you about early access. You can leave at any time.
- Your coding agents and tests run on your computer, using your own agent accounts.
- You choose which projects Backshift may work with and how much each one shares. Nothing is selected for you.
- Depending on that choice, our servers may receive job details, approved summaries, or your chats and filtered copies of your code.
- The agents you connect, such as Claude Code, Codex and OpenCode, can send code to their own providers. Our settings do not change what those providers do.
- Keys sent through the phone app's secure fields are sealed for your computer. Our servers pass them on without being able to open them. A key typed into a chat does not have this protection.

## Who we are and what this covers

Digifender LLC, based in Idaho, United States ("Digifender," "we," "us") runs Backshift. This policy covers the website at [backshift.cloud](https://backshift.cloud/), the Backshift service, its phone and browser apps, and the program that runs on your computer, which we call the connector.

This legal hub is part of digifender.com, which has its own [Website Privacy Notice](/legal/privacy). That notice also covers email and other correspondence with us.

## The website today

The website is informational, apart from the waitlist described below. You cannot create an account or pay for anything on it. The interactive demo is a simulation that runs in your browser. It does not read your projects, and the choices you make in it are not sent to us.

Cloudflare hosts and protects the site. Delivering a page involves technical information such as your IP address, the page requested, browser details, timestamps and security signals. Operational logging is turned on for the site so that we can find faults. Our own log entries leave out what you enter in the waitlist form. Browsers that support it may also send Cloudflare a report when a page fails to load.

We did not add analytics or advertising to the site. Cloudflare can add its own analytics and bot-detection scripts to pages it delivers. When we checked on December 31, 2026, the site's security rules blocked those scripts, and the visit left no cookies or browser storage. See the [Cookie and Storage Notice](cookies.md).

## The waitlist

Joining is optional. When you join, we store:

- your email address, encrypted;
- a keyed fingerprint of the address, which stops duplicates;
- your answers: your operating system, the coding agents you use and roughly how many repositories you work in;
- the time you joined and which version of the form you saw;
- a hashed random code from the page you joined on, so that page can remove your address again.

We use this only to choose early testers and to email you about early access to Backshift. We do not check that an address belongs to the person who entered it. If you hear from us and did not join, use the removal link.

We use your IP address to limit repeated submissions. We do not store it with your signup. Cloudflare hosts the waitlist database.

We keep your waitlist details until you leave, accept an invitation or we close the waitlist, whichever is first. To leave, use the button on the page right after you join, the removal link in a waitlist email, or write to [legal@digifender.com](mailto:legal@digifender.com). Joining does not create an account or promise you an invitation.

## What you choose for each project

Backshift looks for projects on your computer. That search stays on your computer, and no project is selected by default. For each project you add, you choose one of three settings:

- **Local only.** Project content, private messages, code search data, changes and test output stay on your computer. Our servers receive what is needed to coordinate work: a project reference without its name, and for each job its state, result, general reason for a failure, cost, and which numbered checks passed.
- **Project knowledge.** Our servers may also receive the project's name, the names of its checks, dependency facts, branch names, commit references, details of the test environment and the agent's summary of its work. Choosing this setting allows all of these; you are not asked about each one. Source code, raw history and code search data stay on your computer.
- **Full intelligence.** Our servers may receive your chats, goals, plans and work history for the project, a map of how it connects to others, code excerpts and proposed changes. They may also receive what an agent writes, test evidence such as screenshots, and the exact commands, edits and folder paths it asks you to approve. Filtered copies of the code let Backshift answer questions while your computer is off. You turn those copies on separately.

A project you do not add sends nothing. Coding jobs run only for Full intelligence projects.

Some details about your computer are not tied to a project, so every setting includes them: its name, whether it is online and how many more jobs it can take. The name starts as your computer's network name, and you can choose another when you connect it. The settings control what Backshift's servers receive. They do not control what your coding agents send to their own providers.

## Information the service handles

- Account details: your email address, account number, invitation group and settings. Sign-in uses a passkey. We receive its public key and identifiers, never your fingerprint, face scan or private passkey.
- Devices: a name for each phone, browser or computer you connect, its public key, and when it is online.
- Work: goals, requests, plans, approvals, job states, results and reviews, within each project's setting.
- Usage: how much of the included service you have used, and how much is left on the agent plans you connect. The connector asks the agent's own program for this and sends percentages and reset times, not your sign-in.
- GitHub: if you connect it, the repositories, issues, comments, checks and pull requests needed for your work. Code is imported only for Full intelligence projects.
- Payment status: the plan, dates and state of a subscription. Stripe, Apple or Google collects the payment itself. We do not receive your full card number.
- Support: what you write to us and anything you choose to attach.

You may work on any kind of project on your own computer, including software that handles health, payment-card or children's data. Please do not send us real records of that kind, such as patient records, full card numbers or children's personal details. Backshift is not built to hold them. We do not check what you share, so some could reach us through a chat, shared project content, a code copy, a job result or a support request. If that happens, tell us and we will delete it. The [Acceptable Use Policy](acceptable-use.md) explains how to avoid it.

Other people's information in your code, chats and issues is handled under the setting you choose for the project. Share only what you are allowed to share.

## What stays on your computer

The connector keeps its records in a folder on your computer that only your user account can read. They include the computer's private key, your project settings and job records. The private key is an ordinary file protected by those folder permissions. Agents work on separate copies of a project and save results to a new branch.

Backshift does not ask for the passwords or sign-ins of your coding agents. If you choose to search old agent sessions, Backshift keeps that text and its search data on your computer. A separate option shares only the name of the latest agent and the time it was used.

Deleting your Backshift account does not delete your repositories, branches or the connector's files. You remove those yourself.

## Keys and other secrets

When an agent needs a key, the phone app gives you a secure field. Your phone encrypts the value for one paired computer. Our servers relay the sealed message and cannot open it. They do not store it or hold it for later if the computer is offline.

The connector keeps the value on your computer and gives it only to the program you approved. The AI model is told the key's name, not its value. There are limits:

- An agent that can run commands on your computer might still find a key that is stored in a file or already in use there.
- If you allow an agent to work with a copy of a file such as .env, the agent can read everything in that file.
- Filters remove common key formats before text leaves your computer. They cannot recognize every secret.
- Secure fields are in the phone apps, not the browser.

Please do not put passwords or keys in chats, issues or support messages.

## AI processing

Backshift is an AI service. Its chat model is Muse Ember, made by Meta and reached through Cloudflare's AI Gateway. It receives your message and the project material needed to answer it, within each project's setting. We ask for your clear permission, naming these companies, before we send personal information or code to them.

We ask for no logging or storage on every call. AI requests may be processed outside the United States.

We do not use your code or chats to train AI models. Backshift learns which models do well from counts alone, such as how often a model's work was merged. Those counts leave out code, chats, names and account details. They do record the type of job and the model. A random number links your counts to each other, so that we can replace or remove them. Sharing is on unless you turn it off. We tell you about it before you sign up, and you can turn it off at any time. Sharing covers only Full intelligence projects, and counts expire after 30 days without an update.

## Coding agents and connected accounts

You bring your own accounts for Claude Code, Codex, OpenCode and GitHub. When you approve a job, the agents you allow may send your instructions, code and command output to their providers. This can include a second agent that reviews the work, which may come from a different company. Each provider's terms, privacy policy, retention and training settings apply. Check an agent before you allow it.

The [Service Providers](providers.md) page lists these companies and links to their policies.

## Who can see your information

Our rule is that nobody at Backshift opens customers' code or chats, including for support. If you need help, you decide what to send. This is a rule about our conduct. It is not end-to-end encryption: our servers must be able to read most cloud content to provide the service. Only values sent through secure fields are sealed from us.

We share information with the service providers needed to run Backshift, with the accounts you connect, and with professional advisers where necessary. We may also have to disclose information when the law requires it, to protect people or rights, or as part of a business transfer with suitable protections.

We do not sell personal information or use it for targeted advertising.

## Why we use information

We use information to provide the service you ask for, keep accounts and devices secure, prevent abuse, measure usage and costs, handle payments and support, fix faults and meet legal duties.

If you visit the website from a place where the law requires a legal basis, we rely on our legitimate interest in delivering the site, keeping it secure and fixing faults. If you join the waitlist, we rely on your consent, and you withdraw it by leaving. If you write to us, we rely on our legitimate interest in answering you. Where we ask for your consent, you can withdraw it at any time. That does not undo earlier lawful processing.

## Error reports and notifications

The apps send short error reports. A report says which part failed, in which app and version. It leaves out code, chats, project names and file names, but it is kept with your account. Reports are on by default, and you can turn them off. They expire within seven days, and turning them off clears them.

If you allow notifications, Apple or Google delivers them. We send a general alert without project text, and the app then loads the details.

## How long we keep information

These periods cover information that we hold. They do not cover files on your computer, which stay there until you delete them.

- Waitlist details: until you leave, accept an invitation or we close the waitlist.
- Code copies: until you remove the project or choose a setting that does not allow them.
- Changes sent for review: 30 days after you mark the work as merged or dropped. Work you do not mark is kept.
- Chats: until you delete them or your account ends. They stay if you only remove a project or change its setting.
- After a subscription ends: you can export your records for 30 days. Then we delete your chats, project map and code copies.
- Work records that involve several projects: until the last of those projects is removed, or 30 days after your subscription ends, whichever is first.
- Payment and tax records: seven years after the end of the tax year.
- Website and server logs, which may include account numbers: up to 30 days, or longer for an extract we need to look into a security problem or abuse.
- Support messages: two years after your request is closed, or sooner if you ask.
- Backups: up to 30 days after we delete the information from the live service.

After you delete your account, we keep a marker that it was closed. We may keep a record longer when the law requires it or a legal claim depends on it.

If a computer is offline when you make a change, it cannot carry out its part until it reconnects.

## Where information is stored

We store customer account data in the United States. AI providers, your coding agents, payment companies and network delivery may process information in other countries.

## Where the service is offered

We do not offer Backshift to customers in the European Union or the United Kingdom. We will update this policy, and put the safeguards required by law in place, before that changes. The public website can still be read from anywhere.

## Security

Backshift uses a separate database for each customer, a separate signing key for each device, and approvals that your computer checks before it starts a job. No system is completely secure. If an incident requires notice, we will notify you as the law requires.

## Your choices and rights

You can choose what each project shares, change or remove that choice, turn off error reports, export your records and delete your account.

Depending on where you live, you may have the right to:

- know what information we hold and get a copy;
- correct or delete it;
- receive it in a portable form;
- object to or limit some uses;
- withdraw consent;
- opt out of the sale or sharing of personal information, targeted advertising or some kinds of profiling;
- appeal a decision and complain to a regulator.

Several US states, including California, have specific rights of this kind. If you visit the website, join the waitlist or write to us from the European Economic Area, the United Kingdom or Switzerland, you may have them too, for the information we handle about you. We will not treat you worse for using your rights.

To make a request, email [legal@digifender.com](mailto:legal@digifender.com). We may need to check your identity, but please do not send identity documents unless we ask and arrange a safe way. To appeal, reply to our decision with the subject "Privacy appeal."

If your information appears in a customer's code or chats, contact that customer first. You can also write to us, and we will help direct the request.

## Children

Backshift is for adults aged 18 or older. It is not directed to children. If you think a child has given us personal information, contact us so that we can look into it and delete it where required.

## Changes and contact

We will date each version of this policy. Before a material change, we will give notice, and we will ask for consent where the law requires it.

- Email: [legal@digifender.com](mailto:legal@digifender.com).
- Telephone: [(833) 633-9838](tel:+18336339838).
- Mail: Digifender LLC, 9169 W State St #884, Garden City, ID 83714, United States.
