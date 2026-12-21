"use client";
import { useEffect } from "react";

const FORMSPREE_ID = "mpqvqdod";

const CSS = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=Jost:wght@300;400;500&family=Pinyon+Script&display=swap');

*{box-sizing:border-box;margin:0;padding:0}
:root{
 --paper:#FCFBF8;
 --paper2:#F6F3EC;
 --ink:#1d1812;
 --forest:#263B2D;
 --forest2:#324D3B;
 --terra:#de4122;
 --line:#E6E1D6;
 --muted:#6c6356;
 --cta:#16140F;
 --cta-line:#8f8778;
 --serif:'Fraunces',Georgia,serif;
 --sans:'Jost',sans-serif;
}
html{scroll-behavior:smooth}
body{background:var(--paper);color:var(--ink);font-family:var(--sans);font-weight:300;line-height:1.75;-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
.wrap{max-width:1240px;margin:0 auto;padding:0 clamp(24px,5vw,70px)}
.eyebrow{font-size:12px;letter-spacing:2.6px;text-transform:uppercase;color:var(--muted);font-weight:500}

/* NAV */
.nav{display:flex;align-items:center;justify-content:space-between;padding:26px clamp(24px,5vw,70px);border-bottom:1px solid var(--line)}
.nav .links{display:flex;gap:24px;flex:1}
.nav .links.r{justify-content:flex-end}
.nav a{font-size:9.5px;letter-spacing:1.7px;text-transform:uppercase}
.nav a:hover{color:var(--terra)}
.logo{font-family:var(--serif);font-weight:400;font-size:28px;letter-spacing:7px}

/* HERO */
.hero{display:grid;grid-template-columns:1.02fr 1fr;min-height:88vh}
.hero-text{display:flex;flex-direction:column;justify-content:center;padding:70px clamp(28px,5vw,80px)}
.hero-text .eyebrow{font-size:12px;letter-spacing:2.6px;font-weight:600;margin-bottom:22px;color:var(--muted)}
.hero h1{font-family:var(--serif);font-weight:300;font-size:clamp(44px,5.6vw,84px);line-height:.98;letter-spacing:-1px;color:var(--ink)}
.hero h1 em{font-style:italic;font-weight:300}
.hero h1 .caps{text-transform:uppercase;letter-spacing:1px}
.hero .btn{margin-top:42px;background:var(--ink);color:var(--paper)}
.hero .btn:hover{background:var(--terra);color:#fff}
.hero-img{position:relative;overflow:hidden;background:var(--forest)}
.hero-img img{width:100%;height:100%;object-fit:cover;object-position:60% center}

/* INTRO (what Florence is) */
.intro{padding:clamp(60px,8vw,110px) 0;text-align:center;border-top:1px solid var(--line)}
.intro-lead{font-family:var(--serif);font-weight:300;font-size:clamp(26px,3.3vw,44px);line-height:1.26;letter-spacing:-.4px;color:var(--ink);max-width:26ch;margin:0 auto 26px}
.intro-sub{font-size:15px;line-height:1.9;color:#53493c;max-width:58ch;margin:0 auto}
.btn{display:inline-flex;align-items:center;justify-content:center;align-self:flex-start;background:var(--ink);color:var(--paper);font-size:10.5px;letter-spacing:2.4px;text-transform:uppercase;font-weight:500;padding:17px 34px;cursor:pointer;border:0}
.btn:hover{background:var(--terra)}

/* SPLIT (culturally intelligent) */
.split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(40px,6vw,96px);align-items:stretch;border-top:1px solid var(--line)}
.split .eyebrow{margin-bottom:20px}
.split h2{font-family:var(--serif);font-weight:300;font-size:clamp(32px,4vw,52px);line-height:1.12;letter-spacing:-.4px;margin-bottom:26px}
.split h2 em{font-style:italic}
.split p{font-size:14.5px;line-height:1.9;color:#53493c;margin-bottom:18px;max-width:46ch}
.split p:last-child{margin-bottom:0}
.split > div:first-child{text-align:center;padding:clamp(60px,8vw,110px) clamp(16px,3vw,40px) clamp(60px,8vw,110px) clamp(28px,5vw,72px);display:flex;flex-direction:column;justify-content:center}
.split > div:first-child p{margin-left:auto;margin-right:auto}
.split-img{overflow:hidden;border-radius:14px;opacity:0;transition:opacity 1.2s ease}
.split-img.in-view{opacity:1}
.split-img img{width:100%;height:100%;object-fit:cover;object-position:center;min-height:100%}

/* STATEMENT */
.statement{padding:clamp(60px,8vw,110px) 0}
.statement-box{border:1px solid var(--ink);padding:clamp(56px,8vw,104px) clamp(24px,6vw,70px);text-align:center}
.statement-inner{max-width:720px;margin:0 auto}
.statement-box .eyebrow{margin-bottom:24px}
.statement-box h2{font-family:var(--serif);font-weight:300;font-size:clamp(32px,4vw,52px);line-height:1.06;letter-spacing:-.5px;max-width:15ch;margin:0 auto}
.statement-box h2 em{font-style:italic;color:var(--terra)}
.statement-box p{font-size:15px;line-height:1.9;color:#53493c;max-width:60ch;margin:30px auto 0}

/* RED BLEED */
.bleed{background:var(--forest);color:var(--paper);text-align:center;padding:clamp(80px,11vw,150px) clamp(24px,5vw,70px)}
.bleed h2{font-family:var(--serif);font-weight:300;font-size:clamp(32px,4.8vw,64px);line-height:1.14;letter-spacing:-.5px;max-width:22ch;margin:0 auto}
.bleed h2 em{font-style:italic}

/* DISCIPLINES */
.disc-sec{padding:clamp(60px,8vw,110px) 0}
.disc-sec .eyebrow{margin-bottom:12px;text-align:center}
.disc-sec .sub{font-family:var(--serif);font-size:clamp(32px,4vw,52px);font-weight:300;text-align:center;margin-bottom:56px;letter-spacing:-.5px}
.disc-row{display:grid;grid-template-columns:repeat(5,1fr)}
.disc{text-align:center;padding:0 18px;border-left:1px solid var(--line)}
.disc:first-child{border-left:0}
.disc svg{width:46px;height:52px;fill:none;stroke:var(--forest);stroke-width:1;stroke-linecap:round;stroke-linejoin:round;margin:0 auto 20px}
.disc h4{font-size:10px;letter-spacing:1.7px;text-transform:uppercase;font-weight:500;min-height:28px;margin-bottom:12px;line-height:1.5}
.disc p{font-size:11.5px;color:#64695d;line-height:1.7}

/* WHAT'S INSIDE — FLIP CARDS */
.inside{padding:clamp(60px,8vw,110px) 0;border-top:1px solid var(--line)}
.inside-head{text-align:center;max-width:780px;margin:0 auto 54px}
.inside-head .eyebrow{margin-bottom:16px}
.inside-head h2{font-family:var(--serif);font-weight:300;font-size:clamp(32px,4vw,52px);line-height:1.12;letter-spacing:-.5px;margin-bottom:18px}
.inside-head h2 em{font-style:italic}
.inside-head p{font-family:var(--serif);font-style:italic;font-weight:300;font-size:clamp(18px,2vw,24px);color:#4A5749}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:clamp(14px,1.6vw,22px)}
.flip{perspective:1600px;aspect-ratio:1/1;cursor:pointer}
.flip-inner{position:relative;width:100%;height:100%;transition:transform .7s cubic-bezier(.4,.1,.2,1);transform-style:preserve-3d;border-radius:14px}
.flip.flipped .flip-inner{transform:rotateY(180deg)}
.flip-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:14px;overflow:hidden}
.flip-front img{width:100%;height:100%;object-fit:cover}
.flip-front .topscrim{position:absolute;top:0;left:0;right:0;height:140px;background:linear-gradient(180deg,rgba(0,0,0,.42),transparent)}
.flip-front .num{position:absolute;top:20px;left:22px;font-family:var(--serif);font-size:30px;color:#fff}
.flip-front .lab{position:absolute;left:22px;bottom:22px;color:#fff;font-size:11px;letter-spacing:2px;text-transform:uppercase;font-weight:500;text-shadow:0 1px 10px rgba(0,0,0,.5)}
.flip-front .hint{position:absolute;right:20px;bottom:20px;color:#fff;font-size:9px;letter-spacing:1.5px;text-transform:uppercase;opacity:.85;display:flex;align-items:center;gap:6px}
.flip-front .hint svg{width:13px;height:13px;stroke:#fff;fill:none;stroke-width:1.4}
.flip-back{transform:rotateY(180deg);background:#16140F;color:var(--paper);display:flex;flex-direction:column;justify-content:center;padding:clamp(28px,4vw,48px)}
.flip-back .num{font-family:var(--serif);font-size:24px;color:var(--terra);margin-bottom:16px}
.flip-back h3{font-family:var(--serif);font-weight:300;font-size:clamp(24px,2.6vw,34px);line-height:1.12;margin-bottom:16px}
.flip-back p{font-size:13.5px;line-height:1.85;color:#d7ded3;max-width:34ch}
.flip-back .back-hint{position:absolute;right:20px;bottom:20px;font-size:9px;letter-spacing:1.5px;text-transform:uppercase;opacity:.6}

/* PROFILE + STEPS + CHAT */
.profile-sec{display:grid;grid-template-columns:1fr 1fr;gap:clamp(40px,6vw,90px);align-items:stretch;border-top:1px solid var(--line)}
.profile-sec > div:last-child{padding:clamp(60px,8vw,110px) clamp(28px,5vw,70px) clamp(60px,8vw,110px) clamp(24px,4vw,60px);display:flex;flex-direction:column;justify-content:center;text-align:center}
.pf-img{overflow:hidden;border-radius:14px;opacity:0;transform:translateX(-70px);transition:opacity 1s ease,transform 1.05s cubic-bezier(.2,.7,.2,1)}
.pf-img.in-view{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.split-img,.pf-img{opacity:1!important;transform:none!important;transition:none}}
.pf-img img{width:100%;height:100%;object-fit:cover;object-position:center top;min-height:100%}
.profile-sec .eyebrow{margin-bottom:16px}
.profile-sec h3{font-family:var(--serif);font-weight:300;font-size:clamp(32px,4vw,52px);margin-bottom:20px}
.profile-sec .lead{font-size:14.5px;line-height:1.9;color:#53493c;max-width:44ch;margin-left:auto;margin-right:auto}
.profile-sec .chat{text-align:left}
.chat{margin-top:28px;background:#fff;border:1px solid var(--line);border-radius:10px;padding:24px;display:flex;flex-direction:column;gap:14px}
.crow{display:flex;gap:11px;align-items:flex-start}
.crow.me{justify-content:flex-end}
.av{width:34px;height:34px;border-radius:50%;background:#efe9dd;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-family:'Pinyon Script',cursive;font-weight:400;font-size:23px;color:var(--terra);line-height:1;padding-bottom:3px;overflow:hidden}
.bub{padding:11px 14px;font-size:12.5px;line-height:1.55;max-width:84%;border-radius:4px}
.bub .sp{display:block;font-size:8.5px;letter-spacing:.8px;text-transform:uppercase;color:#8a8275;margin-bottom:4px}
.bub.them{background:#ece5d7;color:var(--ink)}
.bub.me{background:#16140F;color:var(--paper)}
.bub.me .sp{color:#9a9488}
.steps-sec{border-top:1px solid var(--line);padding-top:clamp(60px,8vw,110px)}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:34px;padding:0 0 clamp(60px,8vw,110px)}
.step{border-top:1px solid var(--ink);padding-top:22px}
.step .sn{font-size:12px;letter-spacing:2px;color:var(--muted);margin-bottom:14px;display:block}
.step h4{font-family:var(--serif);font-weight:300;font-size:clamp(22px,2.4vw,28px);margin-bottom:12px}
.step p{font-size:13.5px;line-height:1.8;color:#53493c}

/* MEMBERSHIPS */
.mem{padding:clamp(60px,8vw,110px) 0;border-top:1px solid var(--line)}
.mem-head{text-align:center;max-width:720px;margin:0 auto 50px}
.mem-head .eyebrow{margin-bottom:16px}
.mem-head h2{font-family:var(--serif);font-weight:300;font-size:clamp(32px,4vw,52px);letter-spacing:-.5px;margin-bottom:16px}
.mem-head p{font-size:14.5px;color:#53493c}
.plans{display:grid;grid-template-columns:1fr 1fr;gap:26px}
.plan{border:1px solid var(--line);background:#fff;border-radius:12px;padding:clamp(30px,3.4vw,44px);display:flex;flex-direction:column}
.plan.dark{background:#16140F;color:var(--paper);border-color:#16140F}
.plan .pe{font-size:10px;letter-spacing:2.4px;text-transform:uppercase;color:var(--muted);margin-bottom:14px}
.plan.dark .pe{color:#aebaa6}
.plan h3{font-family:var(--serif);font-weight:300;font-size:clamp(28px,3vw,36px);margin-bottom:12px}
.plan .price{font-family:var(--serif);font-weight:300;font-size:40px;margin-bottom:8px}
.plan .price span{font-family:var(--sans);font-size:13px;color:var(--muted)}
.plan.dark .price span{color:#aebaa6}
.plan .pd{font-size:13.5px;line-height:1.7;color:#53493c;margin-bottom:24px;padding-bottom:24px;border-bottom:1px solid var(--line)}
.plan.dark .pd{color:#cdd6c9;border-color:rgba(255,255,255,.18)}
.plan ul{list-style:none;margin-bottom:30px;flex:1}
.plan li{font-size:13px;line-height:1.6;color:#4a4236;padding-left:20px;position:relative;margin-bottom:12px}
.plan.dark li{color:#d7ded3}
.plan li:before{content:"";position:absolute;left:0;top:9px;width:7px;height:7px;border-radius:50%;background:var(--terra)}
.plan .btn{width:100%}
.plan.dark .btn{background:var(--paper);color:var(--ink)}
.plan.dark .btn:hover{background:var(--terra);color:#fff}
.founding{margin-top:26px;padding:clamp(30px,4vw,48px);background:var(--paper2);border:1px solid var(--line);border-radius:12px;text-align:center}
.founding .eyebrow{margin-bottom:14px}
.founding h3{font-family:var(--serif);font-weight:300;font-size:clamp(32px,4vw,52px);margin-bottom:14px}
.founding p{font-size:15px;line-height:1.8;color:#4a4236;max-width:60ch;margin:0 auto 14px}
.founding p .big{font-family:var(--serif);font-size:22px;color:var(--terra)}
.founding .small{font-size:11.5px;color:var(--muted);max-width:66ch;margin:0 auto;line-height:1.7}

/* MID WAITLIST CTA */
.cta-mid{position:relative;min-height:72vh;display:flex;align-items:center;overflow:hidden;border-top:1px solid var(--line)}
.cta-mid-bg{position:absolute;inset:0}
.cta-mid-bg img{width:100%;height:100%;object-fit:cover;object-position:center}
.cta-mid-scrim{position:absolute;inset:0;background:linear-gradient(90deg,rgba(28,8,4,.76) 0%,rgba(28,8,4,.42) 46%,rgba(28,8,4,.06) 76%)}
.cta-mid-text{position:relative;z-index:2;max-width:1240px;margin:0 auto;width:100%;padding:72px clamp(28px,5vw,80px);display:flex;flex-direction:column;align-items:flex-start}
.cta-mid-text .eyebrow{margin-bottom:18px;color:#f0c9bc}
.cta-mid-text h2{font-family:var(--serif);font-weight:300;font-size:clamp(32px,4.2vw,58px);line-height:1.05;letter-spacing:-.5px;margin-bottom:18px;color:#fff;max-width:16ch}
.cta-mid-text h2 em{font-style:italic}
.cta-mid-text p{font-size:14.5px;line-height:1.85;color:#f4e7e1;max-width:40ch;margin-bottom:34px}
.cta-mid-text .btn{align-self:flex-start;background:var(--paper);color:var(--ink)}
.cta-mid-text .btn:hover{background:var(--terra);color:#fff}

/* FAQ */
.faq{padding:clamp(60px,8vw,110px) 0;border-top:1px solid var(--line)}
.faq-head{text-align:center;margin-bottom:44px}
.faq-head .eyebrow{margin-bottom:14px}
.faq-head h2{font-family:var(--serif);font-weight:300;font-size:clamp(32px,4vw,52px);letter-spacing:-.5px}
.faq-wrap{max-width:840px;margin:0 auto}
.faq-wrap details{border-top:1px solid var(--line);padding:22px 0}
.faq-wrap details:last-child{border-bottom:1px solid var(--line)}
.faq-wrap summary{cursor:pointer;font-family:var(--serif);font-weight:300;font-size:clamp(20px,2.3vw,26px);list-style:none;display:flex;justify-content:space-between;align-items:center;gap:20px}
.faq-wrap summary::-webkit-details-marker{display:none}
.faq-wrap summary:after{content:"+";font-family:var(--serif);font-size:26px;color:var(--terra);transition:transform .3s}
.faq-wrap details[open] summary:after{transform:rotate(45deg)}
.faq-wrap .ans{padding-top:16px;font-size:14px;line-height:1.85;color:#53493c;max-width:72ch}
.support{text-align:center;margin-top:36px;font-size:17px;color:var(--muted)}
.support a{color:var(--terra)}

/* WELLNESS LINE */
.wellness{padding:clamp(40px,6vw,70px) 24px;text-align:center;border-top:1px solid var(--line)}
.wellness p{font-family:var(--serif);font-style:italic;font-weight:300;font-size:clamp(18px,2vw,26px);color:var(--forest)}

/* CTA FOOTER */
.cta{background:var(--cta);color:var(--paper);text-align:center;padding:clamp(70px,9vw,120px) clamp(24px,5vw,70px) clamp(50px,6vw,70px)}
.cta .eyebrow{color:var(--cta-line);margin-bottom:18px}
.cta h2{font-family:var(--serif);font-weight:300;font-size:clamp(32px,4vw,52px);line-height:1.12;letter-spacing:-.5px;margin-bottom:18px}
.cta .csub{font-size:15px;color:#e8ece4;max-width:46ch;margin:0 auto 42px;opacity:.9}
.cta .csub em{font-style:italic;font-family:var(--serif);font-size:1.15em}
.wl{display:flex;gap:26px;max-width:720px;margin:0 auto 20px;align-items:flex-end;flex-wrap:wrap}
.wl .f{flex:1;min-width:190px;text-align:left}
.wl .f label{font-size:9px;letter-spacing:2px;text-transform:uppercase;color:var(--cta-line);display:block;margin-bottom:8px}
.wl input{width:100%;background:transparent;border:0;border-bottom:1px solid var(--cta-line);color:var(--paper);font-family:var(--sans);font-size:14px;padding:9px 2px;outline:none}
.wl input::placeholder{color:rgba(255,255,255,.4)}
.wl input:focus{border-color:#fff}
.wl button{background:var(--paper);color:var(--cta);border:0;cursor:pointer;font-family:var(--sans);font-size:11px;letter-spacing:2.4px;text-transform:uppercase;font-weight:500;padding:15px 40px}
.wl button:hover{background:var(--terra);color:#fff}
.cta .note{font-size:11px;color:var(--cta-line);opacity:.7;margin-top:26px}
.cta .tagline{margin-top:48px;padding-top:40px;border-top:1px solid rgba(255,255,255,.14);font-size:11px;letter-spacing:3px;text-transform:uppercase;color:var(--cta-line)}
.cta .flogo{font-family:var(--serif);font-size:26px;letter-spacing:7px;margin-bottom:22px}

@media(max-width:820px){
 .nav{justify-content:center}
 .nav .links{display:none}
 .hero{grid-template-columns:1fr;min-height:auto}
 .hero-img{order:-1;min-height:58vh}
 .hero-text{padding:44px clamp(22px,6vw,40px) 56px}
 .hero h1{font-size:clamp(38px,10vw,58px)}
 .split,.profile-sec{grid-template-columns:1fr;gap:0}
 .split-img,.pf-img{order:-1}
 .split-img img,.pf-img img{min-height:0;height:auto;aspect-ratio:4/5}
 .split > div:first-child{padding:46px clamp(22px,6vw,40px) 56px}
 .profile-sec > div:last-child{padding:46px clamp(22px,6vw,40px) 56px}
 .disc-row{grid-template-columns:1fr 1fr;row-gap:40px}
 .disc{border-left:0;padding:0 10px}
 .disc:last-child{grid-column:1/-1}
 .statement-box{padding:clamp(44px,11vw,72px) clamp(22px,6vw,34px)}
 .tiles,.plans{grid-template-columns:1fr}
 .steps{grid-template-columns:1fr;gap:30px}
 .intro{padding:clamp(48px,11vw,80px) 4px}
 .wl{flex-direction:column;align-items:stretch}
 .wl button{width:100%}
}

.cta .wl-thanks{font-family:var(--serif);font-style:italic;font-weight:300;font-size:clamp(19px,2.2vw,26px);color:var(--paper);max-width:42ch;margin:10px auto 0;line-height:1.5}
/* Cultural nutrition update */
.intro-line{display:block;margin-top:.7em}
.disc-sec .sub{line-height:1.12}
.statement-box h2 em{color:var(--terra)}
/* How Florence Works */
.how{padding:clamp(80px,9vw,130px) clamp(24px,5vw,70px);text-align:center;border-top:1px solid var(--line)}
.how-inner{max-width:1180px;margin:0 auto}
.how .eyebrow{margin-bottom:18px}
.how h2{font-family:var(--serif);font-weight:300;font-size:clamp(34px,4.4vw,60px);line-height:1.05;letter-spacing:-.5px;margin-bottom:clamp(48px,6vw,80px)}
.how h2 em{font-style:italic;color:var(--terra)}
.how-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,1fr);position:relative}
.how-steps::before{content:"";position:absolute;left:10%;right:10%;top:9px;height:1px;background:var(--line)}
.how-steps li{position:relative;padding:0 14px;text-align:center}
.how-steps li::before{content:"";display:block;width:19px;height:19px;margin:0 auto 26px;border-radius:50%;background:var(--paper);border:1px solid var(--terra);box-shadow:inset 0 0 0 5px var(--paper);background-color:var(--terra)}
.how-steps .hn{display:block;font-family:var(--serif);font-size:15px;letter-spacing:2px;color:var(--terra);margin-bottom:10px}
.how-steps h4{font-family:var(--serif);font-weight:400;font-size:clamp(19px,1.7vw,22px);line-height:1.2;color:var(--ink);margin-bottom:8px}
.how-steps p{font-size:13.5px;line-height:1.65;color:#53493c;max-width:22ch;margin:0 auto}
@media(max-width:900px){
 .how{text-align:left}
 .how .eyebrow,.how h2{text-align:center}
 .how-steps{grid-template-columns:1fr;max-width:420px;margin:0 auto}
 .how-steps::before{left:9px;right:auto;top:10px;bottom:10px;width:1px;height:auto}
 .how-steps li{display:grid;grid-template-columns:19px 1fr;column-gap:20px;text-align:left;padding:0 0 30px}
 .how-steps li::before{grid-row:1/4;margin:2px 0 0}
 .how-steps p{max-width:none;margin:0}
}
.cta-support{margin-top:22px;font-size:13px;color:inherit;opacity:.85}
.cta-support a{text-decoration:underline;text-underline-offset:3px;color:inherit}
.cta .wl-err{color:#f3c9bd;font-size:12px;letter-spacing:.5px;margin-top:14px;min-height:16px}
`;

const BODY = `<nav class="nav">
 <div class="links"><a href="#principle">The Philosophy</a><a href="#inside">What's Inside</a></div>
 <div class="logo">FLORENCE</div>
 <div class="links r"><a href="#memberships">Memberships</a><a href="#join">Join</a></div>
</nav>

<header class="hero">
 <div class="hero-text">
  <div class="eyebrow">Your food, traditions and health in one conversation</div>
  <h1>Culturally <em>intelligent</em><br><span class="caps">nutrition</span><br>for <em>women</em></h1>
  <a href="#join" class="btn">Join the Waitlist</a>
 </div>
 <div class="hero-img"><img src="/landing/eye.jpg" alt="A woman's eye framed by white leaves"></div>
</header>

<section class="intro">
 <div class="wrap">
  <p class="intro-lead">Florence brings together your lifestyle and culture, so you can nourish your body in a deeper, richer, more human way.</p>
 </div>
</section>

<section class="inside" id="inside">
 <div class="wrap">
  <div class="inside-head">
   <h2>What's <em>Inside</em></h2>
  </div>
  <div class="tiles">
   <div class="flip" onclick="this.classList.toggle('flipped')">
    <div class="flip-inner">
     <div class="flip-face flip-front"><img src="/landing/food.jpg" alt="Your kitchen"><div class="topscrim"></div><span class="num">01</span><span class="lab">Your Kitchen</span><span class="hint"><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 2.5-6.2"/><path d="M3 4v4h4"/></svg>Tap</span></div>
     <div class="flip-face flip-back"><span class="num">01</span><h3>Your Kitchen</h3><p>Your family recipes, weekly staples, and the flavors of home. Florence uses your heritage and cultural foods to give you nutritional guidance that fits your life.</p><span class="back-hint">Tap to return</span></div>
    </div>
   </div>

   <div class="flip" onclick="this.classList.toggle('flipped')">
    <div class="flip-inner">
     <div class="flip-face flip-front"><img src="/landing/neck.jpg" alt="Skin and hormones"><div class="topscrim"></div><span class="num">02</span><span class="lab">Hormones &amp; Skin</span><span class="hint"><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 2.5-6.2"/><path d="M3 4v4h4"/></svg>Tap</span></div>
     <div class="flip-face flip-back"><span class="num">02</span><h3>Hormones &amp; Skin</h3><p>Florence shows you which foods support your hormones and skin through every season of womanhood.</p><span class="back-hint">Tap to return</span></div>
    </div>
   </div>

   <div class="flip" onclick="this.classList.toggle('flipped')">
    <div class="flip-inner">
     <div class="flip-face flip-front"><img src="/landing/matcha.jpg" alt="Iced matcha in a ribbed glass"><div class="topscrim"></div><span class="num">03</span><span class="lab">Gut Health</span><span class="hint"><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 2.5-6.2"/><path d="M3 4v4h4"/></svg>Tap</span></div>
     <div class="flip-face flip-back"><span class="num">03</span><h3>Gut Health</h3><p>Florence shows you which foods from your own kitchen support digestion and a healthy gut.</p><span class="back-hint">Tap to return</span></div>
    </div>
   </div>

   <div class="flip" onclick="this.classList.toggle('flipped')">
    <div class="flip-inner">
     <div class="flip-face flip-front"><img src="/landing/pears.jpg" alt="Fresh pears in water"><div class="topscrim"></div><span class="num">04</span><span class="lab">Energy &amp; Mood</span><span class="hint"><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 2.5-6.2"/><path d="M3 4v4h4"/></svg>Tap</span></div>
     <div class="flip-face flip-back"><span class="num">04</span><h3>Energy &amp; Mood</h3><p>Florence shows you which foods support your energy, mood and focus throughout the day.</p><span class="back-hint">Tap to return</span></div>
    </div>
   </div>

  </div>
 </div>
</section>

<section class="statement" id="principle">
 <div class="statement-box">
  <div class="statement-inner">
   <div class="eyebrow">Our Core Principle</div>
   <h2>Your culture <em>restored.</em></h2>
   <p>For generations, women have turned to their kitchens and their elders for nourishment. Florence brings that knowledge together with nutrition science, so the food you grew up eating can support your body today.</p>
  </div>
 </div>
</section>

<section class="how" id="how">
 <span id="about" aria-hidden="true"></span><span id="disciplines" aria-hidden="true"></span>
 <div class="how-inner">
  <div class="eyebrow">How Florence Works</div>
  <h2>Nutrition built around <em>your life.</em></h2>
  <ol class="how-steps">
   <li><span class="hn">01</span><h4>Share your story</h4><p>Your goals, culture and the meals you cook.</p></li>
   <li><span class="hn">02</span><h4>Get your plan</h4><p>Built on your cultural foods.</p></li>
   <li><span class="hn">03</span><h4>Eat for every stage</h4><p>Pregnancy, perimenopause and after menopause.</p></li>
   <li><span class="hn">04</span><h4>Skin, gut &amp; hormones</h4><p>See what your meals do for you.</p></li>
   <li><span class="hn">05</span><h4>Talk to a dietitian</h4><p>A culturally intelligent dietitian reviews your plan and medications.</p></li>
  </ol>
 </div>
</section>

<section class="mem" id="memberships">
 <div class="wrap">
  <div class="mem-head">
   <div class="eyebrow">Simple &amp; Accessible Pricing</div>
   <h2>Find Your Florence</h2>
   <p>Choose the membership that fits the level of support you are looking for.</p>
  </div>
  <div class="plans">
   <div class="plan">
    <div class="pe">Conversational Care</div>
    <h3>Chat with Florence</h3>
    <div class="price">$18 <span>/ month</span></div>
    <div class="pd">Personalized nutritional guidance rooted in cultural intelligence, through thoughtful daily conversation.</div>
    <ul>
     <li>Conversations about the food you cook, your routines, traditions and goals.</li>
     <li>Guidance shaped by all five disciplines.</li>
     <li>One practical nourishment step at a time.</li>
    </ul>
    <a href="#join" class="btn">Join the Waitlist</a>
   </div>
   <div class="plan dark">
    <div class="pe">The Full Experience</div>
    <h3>All Access</h3>
    <div class="price">$28 <span>/ month</span></div>
    <div class="pd">Everything in Chat with Florence, plus a meal plan review by a culturally intelligent registered dietitian.</div>
    <ul>
     <li>Nutritional guidance for skin, gut, and hormone health rooted in global food traditions.</li>
     <li>Everything included in Chat with Florence.</li>
     <li>A culturally intelligent registered dietitian reviews one meal plan.</li>
     <li>Need more support? We connect you with a registered dietitian or nutritionist for more in depth guidance.</li>
     <li>Recipes from certified holistic practitioners.</li>
    </ul>
    <a href="#join" class="btn">Join the Waitlist</a>
   </div>
  </div>
  <div class="founding">
   <h3>Your First Chapter with Florence</h3>
   <p>Receive <strong>Chat with Florence</strong> and daily check-ins for <span class="big">$14 / month</span> for your first 6 months.</p>
   <p class="small">After 6 months, membership continues at the standard Chat with Florence rate of $18/month. This introductory rate applies to Chat with Florence. Joining the waitlist does not start a paid subscription.</p>
  </div>
 </div>
</section>

<section class="cta" id="join">
 <div class="flogo">FLORENCE</div>
 <h2>Join the Waitlist</h2>
 <p class="csub">Be the first to know when <em>Florence</em> launches.</p>
 <form class="wl" onsubmit="return false;">
  <div class="f"><label>First name</label><input type="text" placeholder="Your first name"></div>
  <div class="f"><label>Email address</label><input type="email" placeholder="you@email.com"></div>
  <button type="submit">Join</button>
 </form>
 <div class="tagline">AI nutritional guidance, shaped by the food you love</div>
 <p class="cta-support">Have a question? <a href="#ask-florence">Ask Florence Support.</a></p>
</section>
`;

export default function Home() {
  useEffect(() => {
    const imgs = document.querySelectorAll(".split-img, .pf-img");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("in-view");
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.18 }
      );
      imgs.forEach((el) => io.observe(el));
    } else {
      imgs.forEach((el) => el.classList.add("in-view"));
    }

    const form = document.querySelector(".cta form.wl") as HTMLFormElement | null;
    if (!form) return;
    let errEl = form.querySelector(".wl-err") as HTMLElement | null;
    if (!errEl) {
      errEl = document.createElement("p");
      errEl.className = "wl-err";
      form.appendChild(errEl);
    }
    const onSubmit = async (e: Event) => {
      e.preventDefault();
      const inputs = form.querySelectorAll("input");
      const first = (inputs[0] as HTMLInputElement)?.value.trim() || "";
      const email = (inputs[1] as HTMLInputElement)?.value.trim() || "";
      if (!first || !email || !email.includes("@")) {
        errEl!.textContent = "Please add your name and a valid email.";
        return;
      }
      errEl!.textContent = "";
      const btn = form.querySelector("button") as HTMLButtonElement | null;
      if (btn) {
        btn.textContent = "Joining...";
        btn.disabled = true;
      }
      try {
        await fetch("https://formspree.io/f/" + FORMSPREE_ID, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: "Florence Waitlist — New Signup",
            first_name: first,
            email: email.toLowerCase(),
          }),
        });
      } catch {}
      form.innerHTML =
        '<p class="wl-thanks">Thank you for trusting us. Your place on the waitlist is secured, and we will be in touch soon.</p>';
    };
    form.addEventListener("submit", onSubmit);
    return () => form.removeEventListener("submit", onSubmit);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
