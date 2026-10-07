const kbImages = {};
const knowledge = {
overview:{
"Product Lineup":{
title:"Overview - Product Lineup",
source:"Product Catalogue — Slide 2",
content:`
<h3>Four product families</h3>
<ul>
<li><strong>the101 pro2</strong> – 5G home router with WiFi 7 and touchscreen</li>
<li><strong>loopTwo</strong> – Portable 5G broadband with speaker and camera (good for travellers and students)</li>
<li><strong>LoopPhone</strong> – 5G Android phone with Glance rear display</li>
<li><strong>SIM-only eSIM</strong> – Unlimited mobile plan on eSIM</li>
</ul>

<h3>Quick rule: the101 pro2 or loopTwo?</h3>
<ul>
<li>Stays put and runs the whole home → <strong>the101 pro2</strong></li>
<li>Carry it, play music or take photos → <strong>loopTwo</strong></li>
</ul>

<table border="1" cellpadding="6" style="border-collapse:collapse">
<tr><th></th><th>the101 pro2</th><th>loopTwo</th></tr>
<tr><td>Best for</td><td>Fixed home router</td><td>Broadband at home and on the go</td></tr>
<tr><td>Connection</td><td>5G, fibre, or both (SmartSwitch)</td><td>5G, Smart Switching between WiFi and 5G</td></tr>
<tr><td>WiFi</td><td>WiFi 7, 4×4, MLO</td><td>WiFi 6</td></tr>
<tr><td>Power</td><td>Mains (USB-C power in)</td><td>Built-in battery</td></tr>
<tr><td>Extras</td><td>Touchscreen, Smart Skins, the101 App</td><td>Speaker, 50MP camera, Android 16, Gemini, LoopShare</td></tr>
<tr><td>Unlimited</td><td>£25/mo + £255</td><td>£20/mo + £245</td></tr>
<tr><td>Lower-cost plan</td><td>SmartSwitch £15/mo, 20GB backup</td><td>lite £12/mo, 10GB</td></tr>
<tr><td>Device only</td><td>£295</td><td>£275</td></tr>
</table>

<div class="warning-box">
<ul>
<li>All plans are monthly rolling with no contract.</li>
<li>Coverage is UK only. If the customer is outside the UK, mention that we only cater to UK customers.</li>
</ul>
</div>
`
},
"Matching Customers to Products":{
title:"Overview - Matching Customers to Products",
source:["Product Catalogue — Slides 11, 20, 31","Team session recordings"],
content:`
<h3>the101 pro2</h3>
<ul>
<li>"I don't have fibre" / "I want to drop my landline" → <strong>unlimited</strong></li>
<li>"My broadband keeps dropping" / "I work from home" → <strong>SmartSwitch</strong> (keeps fibre, adds a 5G safety net)</li>
<li>"My broadband is fine, I just want better WiFi" → <strong>device only</strong> (WiFi 7, no monthly fee, 5G-ready later)</li>
</ul>

<h3>loopTwo</h3>
<ul>
<li>"I want internet at home and when I'm out" → <strong>unlimited</strong></li>
<li>"I mostly stream music and use a few devices" → <strong>lite</strong></li>
<li>"I want the speaker now and a plan later" → <strong>device only</strong></li>
</ul>

<h3>Mobile</h3>
<ul>
<li>"I need a new phone and want everything unlimited" → <strong>LoopPhone + unlimited</strong></li>
<li>"I want the phone but I'm staying on my network" → <strong>LoopPhone only</strong></li>
<li>"I'm happy with my phone, I just want a better plan" → <strong>eSIM only</strong></li>
</ul>
`
}
},

the101:{
"Features and Specs":{
title:"101 Pro 2 - Features and Specs",
source:"Product Catalogue — Slides 3–4",
content:`
<h3>Key features</h3>
<ul>
<li><strong>Advanced 5G</strong> – device shape is built around the antennas for stronger reception</li>
<li><strong>WiFi 7</strong> – 4×4 WiFi with MLO and band steering</li>
<li><strong>5G + your fibre</strong> – use either, or both with SmartSwitch</li>
<li><strong>Bigger touchscreen</strong> – scan to join WiFi, check signal, test speed</li>
<li><strong>Soft-touch + Smart Skins</strong> – change the skin and the screen theme changes with it</li>
<li><strong>Bought, not lent</strong> – customer pays once and owns the device</li>
</ul>

<h3>5G</h3>
<ul>
<li>Antennas: multiple receive paths make better use of signal</li>
<li>Carrier aggregation: 4CC combines up to four 5G carriers</li>
<li>Bandwidth: up to 300 MHz of spectrum working together</li>
<li>Network modes: 5G SA + NSA, FDD + TDD</li>
<li>Peak speed: up to 7.01 Gbps down / 2.5 Gbps up, subject to network</li>
</ul>

<h3>WiFi</h3>
<ul>
<li>WiFi 7, 4×4 – more capacity across more devices</li>
<li>Bands: 2.4GHz + 5GHz (<strong>no 6GHz</strong>)</li>
<li>MLO: uses multiple WiFi links together</li>
<li>Band steering: automatically connects devices to the right band</li>
<li>Peak WiFi speed: up to 7Gbps</li>
</ul>

<div class="warning-box">
<ul>
<li>Do not offer speeds to customers. Peak speeds are "good to know" only.</li>
<li>If asked, always say <strong>"up to"</strong> – never quote a flat figure. Real speeds depend on location, coverage and network conditions.</li>
</ul>
</div>
`
},
"Connection Modes and Rear Ports":{
title:"101 Pro 2 - Connection Modes and Rear Ports",
source:"Product Catalogue — Slide 5",
content:`
<h3>Four ways to connect</h3>
<ol>
<li><strong>5G built-in</strong> – use 5G as the home broadband</li>
<li><strong>Your broadband</strong> – use the101 pro2 as the home router</li>
<li><strong>5G + your broadband</strong> – two connections in one router</li>
<li><strong>SmartSwitch</strong> – detects when broadband degrades and switches to 5G</li>
</ol>

<h3>Rear ports (left to right)</h3>
<ul>
<li>USB-A</li>
<li>Ethernet</li>
<li>Card slot (unlabelled; looks like a SIM slot)</li>
<li>Reset</li>
<li>USB-C power (marked PD IN)</li>
</ul>

<div class="warning-box">
<ul>
<li>The role of the card slot and Ethernet port is still being confirmed. Do not give customers definite answers yet.</li>
<li>Working understanding from the team: the physical SIM slot can hold a SIM for 5G when the customer's fibre is the main connection.</li>
</ul>
</div>
`
},
"Touchscreen and the101 App":{
title:"101 Pro 2 - Touchscreen and the101 App",
source:["Product Catalogue — Slide 6","Team session recordings"],
content:`
<h3>Touchscreen</h3>
<ul>
<li><strong>Connect</strong> – scan a QR code to join WiFi</li>
<li><strong>5G</strong> – check 5G signal</li>
<li><strong>Speed</strong> – run a speed test</li>
<li><strong>Ambient</strong> – shows time and weather when idle</li>
</ul>

<h3>the101 App</h3>
<ul>
<li><strong>Connect</strong> – set up and manage WiFi</li>
<li><strong>Your plan</strong> – see and manage the service</li>
<li><strong>Your network</strong> – see and manage connections (limit how many people connect, block devices, bandwidth)</li>
<li><strong>Advanced</strong> – more control: parental controls and time limits, device reset, device removal</li>
</ul>

<h3>Device removal and reset</h3>
<ul>
<li><strong>Reset</strong> – works like a factory reset on a phone; can also restart the device from the app.</li>
<li><strong>Removal</strong> – de-associates the device from the buyer's account. Needed when the device is passed to a new customer, so it is not linked to the previous customer's app.</li>
</ul>

<div class="warning-box">
<ul>
<li>The app must be downloaded; the 101 Pro 2 screen is too small to manage everything. Unlike loop, it is not pre-installed.</li>
<li>Network vs Advanced: Network = connections and bandwidth. Advanced = device controls, parental controls, reset, removal.</li>
</ul>
</div>
`
},
"SmartSwitch":{
title:"101 Pro 2 - SmartSwitch",
source:["Product Catalogue — Slide 8","Team session recordings"],
content:`
<h3>How it works</h3>
<ol>
<li><strong>Fibre stays primary</strong> – customer keeps their existing fibre broadband</li>
<li><strong>Monitoring watches</strong> – detects when the broadband degrades</li>
<li><strong>Switch to 5G</strong> – automatic, or the customer switches manually</li>
<li><strong>20GB backup</strong> – 20GB of full-speed 5G backup data included every month</li>
</ol>

<ul>
<li>Switching is instant: the customer should not notice buffering when it switches.</li>
<li>No top-up. If the 20GB is used up, it is gone until it refreshes on the 1st of the month.</li>
</ul>

<div class="warning-box">
<ul>
<li>SmartSwitch is a <strong>backup service, not a replacement for broadband</strong>. The customer still needs their own fibre provider.</li>
<li>The product page uses both "Smart Backup" and "SmartSwitch". Confirm naming before using with customers.</li>
</ul>
</div>
`
}
},

looptwo:{
"Features and Specs":{
title:"loopTwo - Features and Specs",
source:"Product Catalogue — Slides 13–14",
content:`
<h3>Key features</h3>
<ul>
<li><strong>Advanced 5G + WiFi 6</strong> – strong reception, fast WiFi</li>
<li><strong>Smart Switching</strong> – switches between WiFi and 5G automatically</li>
<li><strong>Built-in battery</strong> – bigger battery, faster charging; works without being plugged in</li>
<li><strong>Connected speaker</strong> – improved amplifier, own 5G, WiFi, screen and Android 16; no Bluetooth pairing or phone needed</li>
<li><strong>Voice</strong> – Gemini built in with microphones (questions, timers, weather)</li>
<li><strong>50MP autofocus camera</strong> – set loop down, frame the shot, photos and videos ready to share</li>
<li><strong>Android 16</strong> – apps, camera and Gemini built in</li>
</ul>

<div class="warning-box">
<ul>
<li>WiFi 6 vs WiFi 7: customers who use WiFi normally will not notice much difference. The 101 Pro 2 can exceed loop's maximum speed because of WiFi 7.</li>
<li>Battery capacity, battery life and charge time are not stated. Do not quote figures.</li>
</ul>
</div>
`
},
"LoopShare":{
title:"loopTwo - LoopShare",
source:"Product Catalogue — Slide 15",
content:`
<p>Friends and family near the loop download the LoopShare app and connect. Music, photos and videos are shared as they happen, with no contacts or sending.</p>
<ul>
<li><strong>Share the music</strong> – everyone connected can control the music from their own phone</li>
<li><strong>Share the camera</strong> – a phone frames and takes the shot on loop's camera</li>
<li><strong>Instant Share</strong> – send to everyone or chosen people; it appears in their app</li>
</ul>

<div class="warning-box">
<ul>
<li>App platforms and number of people who can connect are still to be confirmed.</li>
<li>Privacy controls (camera and mic, LoopShare camera access) are still to be confirmed.</li>
</ul>
</div>
`
},
"Colours and Handle + Pin Sets":{
title:"loopTwo - Colours and Handle + Pin Sets",
source:"Product Catalogue — Slides 16, 35",
content:`
<ul>
<li>Body colours: lilac, grey, blue (soft-touch)</li>
<li>Handle + Pin sets: burgundy, black, tan, lilac, blue</li>
<li>3 body colours × 5 sets = <strong>15 possible looks</strong></li>
<li>Extra sets are £20 each; each handle comes with its pins</li>
</ul>
<p><em>Selling tip: a handle set is a low-cost way to refresh loop or make it a gift.</em></p>
`
}
},

mobile:{
"LoopPhone":{
title:"Mobile - LoopPhone",
source:"Product Catalogue — Slides 22–27",
content:`
<p>Pitch line: <em>"A phone that makes sense, at a price that makes sense."</em></p>

<h3>Highlights</h3>
<ul>
<li>6.83″ AMOLED, 120Hz, up to 5,000 nits peak (2,000 in sunlight)</li>
<li>7,000mAh silicon-anode battery, 45W wired charging (PPS, USB-C)</li>
<li>200MP main camera (also the selfie camera; Glance acts as the viewfinder), 2MP macro, 32MP front</li>
<li>Android 16 with Gemini</li>
<li><strong>eSIM only</strong> – no physical SIM tray</li>
</ul>

<h3>Glance (1.6″ rear touch display, LoopPhone only)</h3>
<ul>
<li>Glance It – identify a song without opening the phone</li>
<li>Glance Music – play, pause and skip from the back</li>
<li>Glance Games – tiny games for quick breaks</li>
<li>Glance Casts – live scores</li>
<li>Glance Cards – choose what to share with work, friends and family</li>
<li>Glance Home – clocks and wallpapers</li>
</ul>

<h3>Core specs</h3>
<ul>
<li>Chipset: MediaTek Dimensity 7100; 8GB RAM, 128GB storage</li>
<li>Network: 4G + 5G SA and NSA; WiFi 6; Bluetooth 5.4; NFC (Tap to Pay)</li>
<li>IP64 dust and splash resistant; 165.22 × 77.92 × 9.96 mm, 200g</li>
<li>Security: in-display fingerprint, face unlock (Class I)</li>
<li>Colours: blue, burgundy, lilac, grey (shown on the camera surround)</li>
<li>In the box: LoopPhone and a colour-matched soft-touch cover (charger not listed)</li>
</ul>

<div class="warning-box">
<ul>
<li>Do not tell customers a charger is included until confirmed.</li>
</ul>
</div>
`
},
"SIM-only eSIM":{
title:"Mobile - SIM-only eSIM",
source:"Product Catalogue — Slide 30",
content:`
<ul>
<li>5G mobile unlimited: <strong>£20/mo</strong>, no device to buy</li>
<li>Unlimited data, unlimited UK calls and texts, monthly rolling, no contract</li>
<li>Same plan as LoopPhone unlimited, without the phone</li>
<li>Customer can buy LoopPhone on its own later for £285</li>
</ul>

<div class="warning-box">
<ul>
<li>Check the customer's phone supports eSIM before selling.</li>
<li>Still to confirm: number porting, roaming and any fair use policy.</li>
</ul>
</div>
`
}
},

pricing:{
"the101 pro2 Plans and Pricing":{
title:"Pricing - the101 pro2",
source:["Product Catalogue — Slides 7, 9","Team session recordings"],
content:`
<table border="1" cellpadding="6" style="border-collapse:collapse">
<tr><th></th><th>unlimited</th><th>SmartSwitch</th><th>device only</th></tr>
<tr><td>Monthly fee</td><td>£25</td><td>£15</td><td>None</td></tr>
<tr><td>Device (once-off)</td><td>£255</td><td>£265</td><td>£295</td></tr>
<tr><td>Saving vs device only</td><td>£40</td><td>£30</td><td>—</td></tr>
<tr><td>Klarna (3 payments)</td><td>3 × £85</td><td>3 × £88.34</td><td>3 × £98.34</td></tr>
<tr><td>First-year cost*</td><td>£555</td><td>£445</td><td>£295</td></tr>
</table>
<p><em>*First-year cost = device price + 12 monthly payments. Calculated for agent reference; not a published price.</em></p>

<h3>What each plan includes</h3>
<ul>
<li><strong>unlimited</strong> – unlimited data, full 5G speeds, plug and play, no fixed line needed</li>
<li><strong>SmartSwitch</strong> – 20GB 5G backup per month, full 5G speeds, detects when broadband degrades, auto or manual switch</li>
<li><strong>device only</strong> – works with current broadband, 5G-ready when needed, no monthly fee</li>
</ul>

<h3>"5G ready later" (device only)</h3>
<p>The customer can subscribe later if they want to use 5G, paying for the plan only because they already own the device. Options: unlimited (£25) or SmartSwitch (£15).</p>

<div class="warning-box">
<ul>
<li>Whether a device-only customer can upgrade to unlimited or SmartSwitch later (including for a single month) is still being confirmed.</li>
</ul>
</div>
`
},
"loopTwo Plans and Pricing":{
title:"Pricing - loopTwo",
source:"Product Catalogue — Slides 17–18",
content:`
<table border="1" cellpadding="6" style="border-collapse:collapse">
<tr><th></th><th>unlimited</th><th>lite</th><th>device only</th></tr>
<tr><td>Monthly fee</td><td>£20</td><td>£12</td><td>None</td></tr>
<tr><td>Monthly data</td><td>Unlimited</td><td>10GB</td><td>—</td></tr>
<tr><td>Device (once-off)</td><td>£245</td><td>£255</td><td>£275</td></tr>
<tr><td>Saving vs device only</td><td>£30</td><td>£20</td><td>—</td></tr>
<tr><td>Klarna (3 payments)</td><td>3 × £81.67</td><td>3 × £85</td><td>3 × £91.67</td></tr>
<tr><td>First-year cost*</td><td>£485</td><td>£399</td><td>£275</td></tr>
</table>
<p><em>*Calculated for agent reference; not a published price.</em></p>
`
},
"Mobile Plans and Pricing":{
title:"Pricing - Mobile",
source:"Product Catalogue — Slides 28–29",
content:`
<table border="1" cellpadding="6" style="border-collapse:collapse">
<tr><th></th><th>LoopPhone + unlimited</th><th>LoopPhone only</th><th>eSIM only</th></tr>
<tr><td>Monthly fee</td><td>£20</td><td>None</td><td>£20</td></tr>
<tr><td>Phone (once-off)</td><td>£255</td><td>£285</td><td>—</td></tr>
<tr><td>Saving shown on page</td><td>£40</td><td>£10</td><td>—</td></tr>
<tr><td>Klarna (3 payments)</td><td>3 × £85</td><td>3 × £95</td><td>—</td></tr>
<tr><td>First-year cost*</td><td>£495</td><td>£285</td><td>£240</td></tr>
</table>

<div class="warning-box">
<ul>
<li>Both savings point to a £295 reference price that the page does not show. Confirm before quoting savings.</li>
</ul>
</div>
`
},
"Klarna":{
title:"Pricing - Klarna",
source:["Product Catalogue — Slide 9","Team session recordings"],
content:`
<ul>
<li>Customers can pay the device price up front or split it into <strong>3 interest-free (0%) Klarna payments</strong>.</li>
<li>3 instalments is the only option available.</li>
<li>Klarna pays us for the device, so the customer does not owe us. If the customer misses payments, it is between the customer and Klarna, not us.</li>
</ul>
`
}
},

addons:{
"Accessories Price List":{
title:"Add-ons - Accessories Price List",
source:"Product Catalogue — Slides 33–36",
content:`
<table border="1" cellpadding="6" style="border-collapse:collapse">
<tr><th>Product</th><th>Accessory</th><th>Price</th><th>In the box</th></tr>
<tr><td>the101 pro2</td><td>Smart Skins</td><td>£8 each</td><td>One skin included</td></tr>
<tr><td>loopTwo</td><td>Handle + Pin sets</td><td>£20 each</td><td>One set</td></tr>
<tr><td>LoopPhone</td><td>Soft-touch covers</td><td>£25 each</td><td>Colour-matched cover included</td></tr>
<tr><td>LoopPhone</td><td>Clear cover</td><td>£15</td><td>Pages disagree</td></tr>
<tr><td>LoopPhone</td><td>45W power adapter</td><td>£15</td><td>Not listed</td></tr>
<tr><td>LoopPhone</td><td>USB-C magnetic cable</td><td>£10</td><td>Not listed</td></tr>
</table>
<p>All accessories are once-off purchases.</p>

<h3>Options</h3>
<ul>
<li><strong>Smart Skins</strong>: Studio Kalki, Spectrum, Rasengani Atelier, Leah Rolando (artist designs), Burgundy, Blue (plain). Changing the skin changes the screen theme.</li>
<li><strong>Handle + Pin</strong>: burgundy, black, tan, lilac, blue</li>
<li><strong>Soft-touch covers</strong>: blue, burgundy, plum, dual tone grey, grey, ivory</li>
</ul>

<div class="warning-box">
<ul>
<li>Plum cover price shows "£XX" on the page – price not yet available.</li>
<li>Adapter photo shows a European two-pin plug; confirm the UK version before telling customers.</li>
</ul>
</div>
`
}
},

agent:{
"How to Explain Key Points":{
title:"Agent Q&A - How to Explain Key Points",
source:"Team session recordings",
content:`
<h3>Speeds</h3>
<p>Never offer speeds. If asked, say "up to" and explain it depends on signal and location.</p>

<h3>Managing the device</h3>
<p>The 101 Pro 2 needs the101 app to manage plan, data usage, network sharing and device settings. The touchscreen only does quick actions (connect, signal, speed test).</p>

<h3>Top-up for limited plans</h3>
<p>No top-up. SmartSwitch has 20GB per month; when used, it is gone until the 1st of the month.</p>

<h3>SmartSwitch switching</h3>
<p>Automatic and instant – customers should not feel the switch or any buffering. Manual switching is also possible.</p>

<h3>Cooling-off period</h3>
<p>14 days in the UK, starting from the <strong>activation date</strong>. Full refund if the customer does not want the service.</p>

<h3>Cancellation</h3>
<p>Plans are monthly rolling and renew automatically. Customers must cancel <strong>before the new billing cycle</strong>, otherwise they will be billed.</p>

<h3>Coverage</h3>
<p>No coverage checker for now. The customer can try the service within the cooling-off period. Our network uses multiple partner networks (Vodafone, EE and O2 mentioned) – if the customer's area is strong on one of them, service should be better.</p>

<h3>Skin at checkout</h3>
<p>The default skin may be chosen at checkout; extra skins are £8.</p>
`
},
"Customer Email Reminder (Promise to Pay)":{
title:"Agent Q&A - Customer Email Reminder (Promise to Pay)",
source:"Team session recordings",
content:`
<ul>
<li>Do not tell a customer a promise to pay was never completed if the record shows otherwise.</li>
<li>Check the account first: if the customer started a promise to pay and cancelled it right away, say it was <strong>initiated but cancelled</strong>.</li>
<li>Check payment history. A payment already made (e.g. the initial £1) means the payment was successful and the customer may have a bill from the next date.</li>
<li>Do not guess the reason the customer did not activate if it is not known.</li>
</ul>

<div class="warning-box">
<ul>
<li>Be careful with wording in emails: incorrect information given to customers can cause complaints.</li>
</ul>
</div>
`
}
},

open:{
"Open Items - the101 pro2":{
title:"Open Items - the101 pro2",
source:["Product Catalogue — Slide 12","Team session recordings"],
content:`
<ul>
<li><strong>SIM / eSIM</strong> – what ships with unlimited and SmartSwitch plans?</li>
<li><strong>Rear ports</strong> – card slot type and Ethernet port role</li>
<li><strong>SmartSwitch data cap</strong> – what happens after the 20GB? (Working answer: refreshes next month, no top-up.)</li>
<li><strong>Feature naming</strong> – "Smart Backup" vs "SmartSwitch"</li>
<li><strong>WiFi spec</strong> – page lists "4×4" and "4×5"</li>
<li><strong>the101 App</strong> – platforms, login, and which plan actions are self-serve</li>
<li><strong>Cancellation</strong> – notice period and final-bill rules</li>
<li><strong>Returns and warranty</strong> – cooling-off is 14 days from activation; warranty length to confirm</li>
<li><strong>Plan changes</strong> – adding or switching plans after purchase (including device only → plan)</li>
<li><strong>Default skin</strong> – in the box, or chosen at checkout?</li>
<li><strong>Klarna amounts</strong> – 3 × £88.34 and 3 × £98.34 total 2p over the price</li>
<li><strong>Coverage and fair use</strong> – coverage checker; any fair use on unlimited</li>
</ul>
`
},
"Open Items - loopTwo":{
title:"Open Items - loopTwo",
source:"Product Catalogue — Slide 21",
content:`
<ul>
<li><strong>Product naming</strong> – page brands it "loop" with "loopTwo" as the model</li>
<li><strong>Original loop</strong> – still sold or supported? Upgrade path?</li>
<li><strong>lite data cap</strong> – what happens after 10GB?</li>
<li><strong>Smart Switching</strong> – how it differs from the101 pro2's SmartSwitch</li>
<li><strong>Battery</strong> – capacity, life and charge time not stated</li>
<li><strong>Handle + Pin sets</strong> – which ships in the box</li>
<li><strong>LoopShare</strong> – app platforms and how many people can connect</li>
<li><strong>Privacy</strong> – camera and mic controls</li>
<li><strong>Google account</strong> – needed for Android 16 apps and Gemini?</li>
<li><strong>Klarna amounts</strong> – 3 × £81.67 and 3 × £91.67 total 1p over the price</li>
</ul>
`
},
"Open Items - LoopPhone and Mobile":{
title:"Open Items - LoopPhone and Mobile",
source:"Product Catalogue — Slide 32",
content:`
<ul>
<li><strong>Reference price</strong> – "save £40" and "save £10" imply £295, not shown</li>
<li><strong>Earlier pricing gap</strong> – LoopPhone price mismatch in source docs</li>
<li><strong>Network name</strong> – page says "LDL mobile"; confirm what agents call it</li>
<li><strong>eSIM only</strong> – help for customers who need a physical SIM</li>
<li><strong>Porting</strong> – PAC / switching process for keeping a number</li>
<li><strong>Roaming and fair use</strong> – use abroad, tethering, limits on unlimited</li>
<li><strong>Unlocked phone</strong> – is device-only LoopPhone unlocked for any network?</li>
<li><strong>Face unlock (Class I)</strong> – can it approve payments and banking apps?</li>
<li><strong>Clear cover</strong> – included or £15 extra? Pages disagree</li>
<li><strong>Updates and warranty</strong> – Android update period, warranty length</li>
</ul>
`
}
},
};

let currentCategory="";
function loadCategory(category){
 currentCategory=category;
 const list=document.getElementById('articleList');
 list.innerHTML='';
 Object.keys(knowledge[category]).forEach(article=>{
  const btn=document.createElement('button');
  btn.className='article-item';
  btn.textContent=formatLabel(article);
  btn.onclick=()=>openArticle(category,article);
  list.appendChild(btn);
 });
}
function openArticle(category,article){
 const entry=knowledge[category][article];
 document.getElementById('articleTitle').innerText=formatLabel(entry.title);
 document.getElementById('articleContent').innerHTML=entry.content;
 const footnote=document.getElementById('sourceFootnote');
 if(entry.source){
  const sources=Array.isArray(entry.source)?entry.source:[entry.source];
  const lines=sources.map(s=>'Source: '+s).join('<br>');
  footnote.innerHTML='<br><br>'+lines;
  footnote.style.display='block';
 } else {
  footnote.innerHTML='';
  footnote.style.display='none';
 }
}
function stripHtml(html){
 return (html||'')
  .replace(/<!--[\s\S]*?-->/g,' ')
  .replace(/<[^>]*>/g,' ')
  .replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/&quot;/g,'"').replace(/&#39;/g,"'")
  .replace(/\s+/g,' ').trim();
}
function normalizeText(str){
 return (str||'').toLowerCase()
  .replace(/[\u2010-\u2015\u2212-]/g,'')
  .replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"')
  .replace(/\u00A0/g,' ')
  .replace(/\s+/g,' ').trim();
}
function formatLabel(str){
 return str
  .replace(/e-SIM/gi,m=>m.replace('-','\u2011'));
}
function searchArticles(){
 const raw=document.getElementById('searchBox').value;
 const words=normalizeText(raw).split(' ').filter(Boolean);
 const list=document.getElementById('articleList');
 list.innerHTML='';
 if(!words.length){
  if(currentCategory&&knowledge[currentCategory]){loadCategory(currentCategory);}
  else{list.textContent='Select a category';}
  return;
 }
 const entries=[];
 Object.keys(knowledge).forEach(cat=>{
  Object.keys(knowledge[cat]).forEach(article=>{
   const e=knowledge[cat][article];
   entries.push({label:article+' ('+cat.charAt(0).toUpperCase()+cat.slice(1)+')',
    text:cat+' '+article+' '+(e.title||'')+' '+stripHtml(e.content)+' '+[].concat(e.source||[]).join(' '),
    open:()=>openArticle(cat,article)});
  });
 });
 entries.push({label:'Notes',text:'notes '+stripHtml(notesContent),open:()=>loadNotes(true)});
 let found=0;
 entries.forEach(en=>{
  const hay=normalizeText(en.text);
  if(words.every(w=>hay.includes(w))){
   const btn=document.createElement('button');
   btn.className='article-item';
   btn.textContent=formatLabel(en.label);
   btn.onclick=()=>{en.open();document.getElementById('searchBox').value=raw;};
   list.appendChild(btn);
   found++;
  }
 });
 if(!found){list.textContent='No articles found';}
}
const notesContent=`
<h3>Reminders when talking about products</h3>
<ul>
<li>Say "up to" for any peak speed – never promise a speed</li>
<li>WiFi 7 on the 101 Pro 2 uses 2.4GHz + 5GHz only (no 6GHz)</li>
<li>SmartSwitch is a backup, not a replacement for broadband</li>
<li>No top-up on limited data plans (20GB / 10GB)</li>
<li>Check eSIM compatibility before selling SIM-only or LoopPhone</li>
</ul>

<h3>Policies at a glance</h3>
<ul>
<li>All plans: monthly rolling, no contract</li>
<li>Cooling-off: 14 days from activation date</li>
<li>Klarna: 3 interest-free payments</li>
<li>UK customers only</li>
</ul>

<h3>Still being confirmed (do not state as fact)</h3>
<ul>
<li>What ships with each plan (SIM / eSIM, charger, clear cover)</li>
<li>Plan upgrades after purchase</li>
<li>Warranty length, fair use, coverage checker</li>
</ul>
`;
function loadNotes(fromSearch){
 currentCategory="notes";
 if(fromSearch!==true){
  document.getElementById('articleList').innerHTML='';
  document.getElementById('searchBox').value='';
 }
 document.getElementById('articleTitle').innerText='Notes';
 document.getElementById('articleContent').innerHTML=notesContent;
 const footnote=document.getElementById('sourceFootnote');
 footnote.innerHTML='';
 footnote.style.display='none';
}
