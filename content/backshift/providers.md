# Backshift Service Providers

Draft updated December 31, 2026. Effective date: pending adoption. This page separates the company that delivers the website today from those planned for the service. It is not yet a final list of subprocessors, and naming a company does not mean it endorses Backshift.

## In use today

**Cloudflare** hosts, delivers and protects [backshift.cloud](https://backshift.cloud/) and this legal hub. It processes technical request information such as IP addresses, browser details and security signals. See [Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/).

Cloudflare also receives, stores and sends our email, including messages to legal@digifender.com. We run the mailbox ourselves with open-source software called Mailflare in a Cloudflare account we control. The makers of Mailflare do not host it for us.

## Planned to run Backshift

None of these process Backshift customer data yet, because there are no customer accounts.

- **Cloudflare**: account databases, live connections, code copies, service logs, search and the gateway to the AI model. Search would use a small AI model run by Cloudflare on the code and text you allow. It would hold the cloud content allowed by each project's setting. Account data is planned to be stored in the US or the EU, as you choose. Storage in the EU does not mean the service is offered there.
- **Meta**: the Muse Ember chat model, reached through Cloudflare. It would receive your messages and the project material needed to answer them. Cloudflare's [model page](https://developers.cloudflare.com/ai/models/meta/muse-ember-1.1/) lists it as supporting zero data retention. We have not confirmed where requests are processed.
- **Stripe**: seller and payment processor for website purchases. It would receive your payment and tax details. See [Stripe's privacy policy](https://stripe.com/privacy).
- **Apple**: iPhone app, in-app purchases and notifications. See [Apple's privacy information](https://www.apple.com/legal/privacy/).
- **Google**: Android app, in-app purchases and notifications. See [Google's privacy policy](https://policies.google.com/privacy).
- **Email and support**: we plan to use the same Mailflare and Cloudflare setup for Backshift email. We also plan to build our own support ticket system, so that fewer requests need email. We will describe it here before it opens.

## Services you connect

You choose these services and have your own agreement with each one. They may receive code, instructions and results when you use them through Backshift. They are not acting only on our instructions.

- **Claude Code**, from Anthropic. See [Anthropic's privacy policy](https://www.anthropic.com/legal/privacy).
- **Codex**, from OpenAI. See [OpenAI's policies](https://openai.com/policies/).
- **OpenCode**, and any model provider you set up in it. See the [OpenCode privacy policy](https://opencode.ai/legal/privacy-policy).
- **GitHub**, for repositories, issues and pull requests. See [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

The same model can have different rules on different plans. For example, on December 31, 2026, the [OpenCode Go page](https://opencode.ai/docs/go/) listed 30-day retention for Muse Ember 1.1, and some of its free models allow training on your data. That is separate from the planned Cloudflare route above. Check the plan and model before you share private code.

## Before the service opens

For each company that handles customer data for us, we will confirm its legal name, purpose, the information it receives, where it works and the contract terms that apply. We will update this page before a new provider starts to handle customer data and give any notice the law or our agreement requires.

Some customers may need a data processing agreement. We have not published one yet. Contact [legal@digifender.com](mailto:legal@digifender.com) with questions, or read the [Privacy Policy](privacy.md).
