// The Workers email class, used only by lib/digestEmail.ts when the Sunday summary email is set up.
declare module "cloudflare:email" {
  export class EmailMessage {
    constructor(from: string, to: string, raw: string);
  }
}
