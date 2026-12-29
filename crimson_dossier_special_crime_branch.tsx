import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Search,
  FileText,
  Users,
  Fingerprint,
  Lock,
  Unlock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Radio,
  Award,
  PlusCircle,
  ArrowLeft,
  Eye,
  HelpCircle,
  Gavel,
  Terminal,
  Activity,
  Sparkles,
  UserCheck,
  Clock,
  FolderOpen
} from 'lucide-react';

// ============================================================================
// BUILT-IN CAMPAIGN SCENARIOS (INSTANT ZERO-LATENCY PLAYABILITY)
// ============================================================================
const CAMPAIGN_CASES = [
  {
    id: 'scb-case-01',
    levelNumber: 1,
    code: 'SCB-884-A',
    title: 'The Lake Venna Submerged Sedan — Initial Inquiry',
    subtitle: 'Case File #884 • Coastal & Lake Division',
    difficulty: 'Easy',
    tags: ['Homicide', 'Political Pressure', 'Digital Trail'],
    story: `On her final shift before relocating to Ahmedabad to salvage her strained marriage and reconnect with her teenage daughter, ACP Sangavi Verma is summoned to the murky shoreline of Lake Venna. Divers have hauled up a submerged luxury sedan—and inside the locked trunk lies the body of 21-year-old computer science prodigy Navya Deshpande, showing signs of violent struggle and foul play.

The vehicle's registration triggers an immediate political firestorm: it belongs to Senior Politician Harshvardhan Rao, the public face and sponsor of "Abhaya," a flagship state-wide women's safety mobile application on which Navya was the lead student security intern.

Assigned alongside her aggressive, politically ambitious successor ACP Pramod Kanwal—who is eager to pin the murder on Navya's hot-tempered ex-boyfriend and close the file before nightfall—Verma must sift through campus alibis, backend telemetry, and physical forensics before the real predator erases the trail.`,
    chatter: [
      {
        triggerClues: 0,
        speaker: 'ACP Pramod Kanwal',
        role: 'Incoming Taskforce Lead',
        line: '"Look at the café CCTV, Sangavi. Sid Malhotra threatened her in front of twenty witnesses. Let’s pick him up, brief the press, and save the Minister from embarrassment."'
      },
      {
        triggerClues: 2,
        speaker: 'ACP Sangavi Verma',
        role: 'Outgoing Senior ACP',
        line: '"Don’t rush the arrest, Pramod. Look at the timestamps. Sid’s shouting match ended at 7:30 PM. The sedan’s telemetry shows it left campus three hours later."'
      },
      {
        triggerClues: 4,
        speaker: 'ACP Sangavi Verma',
        role: 'Outgoing Senior ACP',
        line: '"Someone used an executive override inside the Abhaya safety app to track her live coordinates. A tool built to protect women was weaponized to hunt her."'
      }
    ],
    suspects: [
      {
        suspectId: 's1',
        name: 'Siddharth "Sid" Malhotra',
        role: 'Ex-Boyfriend & Wealthy Scion',
        badgeColor: 'from-amber-600 to-orange-900',
        initials: 'SM',
        bio: 'Final-year business student from an influential industrial family. Dated Navya for eight months until she abruptly ended things three weeks ago.',
        alibi: 'Claims he went straight to his apartment after arguing with Navya at a campus café at 7:00 PM and stayed alone all night.',
        motive: 'Publicly humiliated by the breakup; witnesses heard him shouting that she was ruining her life.',
        interrogation: {
          default: '"I yelled at her at the café, yes! I was hurt and angry. But I loved Navya—I would never touch a hair on her head."',
          c1: '"I don’t even have access to Minister Rao’s private sedan! Why would I drive toward Lake Venna?"',
          c4: '"Ask the parking guard—I left campus on my motorbike at 7:45 PM. You’re wasting time on me while the real monster walks free."'
        }
      },
      {
        suspectId: 's2',
        name: 'Prof. Arvind Kulkarni',
        role: 'Computer Science Dept. Head',
        badgeColor: 'from-blue-600 to-indigo-950',
        initials: 'AK',
        bio: 'Faculty supervisor overseeing the university partnership for the Abhaya safety application. Known for ruthless academic ambition.',
        alibi: 'States he was attending an out-of-town faculty symposium and checking code submissions remotely from his hotel.',
        motive: 'Navya discovered he had plagiarized her core encryption algorithm for his upcoming keynote publication.',
        interrogation: {
          default: '"Navya was brilliant, albeit overly dramatic. Any disagreements we had were strictly academic regarding intellectual property rights."',
          c3: '"Dev_Root_09 is an engineering-tier runtime key. As department head, I only review high-level architecture, not live mobile telemetry."',
          c5: '"Code repository commits happen constantly under deadline pressure. You cannot equate a merged pull request with homicide."'
        }
      },
      {
        suspectId: 's3',
        name: 'Rohan Rao',
        role: 'Lead App Developer & Politician’s Son',
        badgeColor: 'from-rose-600 to-red-950',
        initials: 'RR',
        bio: 'Son of Senior Politician Harshvardhan Rao and lead mobile engineer on the Abhaya app. Cultivated a charming public persona while harboring deep insecurity.',
        alibi: 'Claims he was gaming online at his family residence from 9:30 PM until morning and never left the house.',
        motive: 'Obsessed with Navya after she rejected his repeated advances, and terrified she was about to expose his unauthorized surveillance backdoor.',
        interrogation: {
          default: '"My father’s car keys are kept on a hook in our foyer. Anyone on the campaign staff could have taken that sedan without us noticing."',
          c2: '"Lots of people wear silver smartwatches, Inspector. Showing me a scratched bezel proves nothing."',
          c4: '"That guard must be blind or lying! I never drove out of the campus garage at 10:50 PM—check my Discord status!"'
        }
      }
    ],
    clues: [
      {
        clueId: 'c1',
        title: 'Submerged Vehicle Telemetry Log',
        type: 'Digital',
        description: 'Onboard GPS navigation memory extracted from the submerged sedan confirms the car departed the university north lot at 10:52 PM and arrived at Lake Venna pier at 11:28 PM.'
      },
      {
        clueId: 'c2',
        title: 'Scratched Smartwatch Bezel',
        type: 'Forensic',
        description: 'Recovered from the muddy embankment beside the tire tracks: a damaged silver smartwatch bezel with microscopic wool fibers matching Navya’s navy sweater jammed in the strap pin.'
      },
      {
        clueId: 'c3',
        title: 'Abhaya Root Override Token',
        type: 'Digital',
        description: 'Server audit logs reveal an executive admin account ("Dev_Root_09") bypassed user consent protocols at 10:30 PM to continuously stream Navya’s live GPS coordinates.'
      },
      {
        clueId: 'c4',
        title: 'North Garage Guard Statement',
        type: 'Witness',
        description: 'Night security officer logs confirm Rohan Rao waved his badge and drove his father’s black luxury sedan out of the campus garage at 10:50 PM.'
      },
      {
        clueId: 'c5',
        title: 'Purged Git Repository Commit',
        type: 'Documentary',
        description: 'A force-deleted commit authored from Rohan Rao’s developer workstation showing custom spyware hooks injected into the Abhaya emergency tracking module.'
      }
    ],
    hints: [
      {
        hintId: 'h1',
        text: 'Compare the 10:50 PM garage departure timestamp against every suspect’s alibi—who physically had the keys and was seen driving the Minister’s sedan?'
      },
      {
        hintId: 'h2',
        text: 'Connect the unauthorized "Dev_Root_09" surveillance override to the purged Git commit authored by Rohan Rao.'
      }
    ],
    culpritId: 's3',
    solutionExplanation: `Rohan Rao engineered a covert surveillance backdoor inside the Abhaya women's safety app to obsessively monitor Navya Deshpande after she rejected his romantic advances. When Navya uncovered the unauthorized telemetry stream ("Dev_Root_09") and prepared to expose the breach, Rohan tracked her location at 10:30 PM, confronted her on campus, and fatally assaulted her. At 10:50 PM, he drove his father's luxury sedan—spotted by the night garage guard—to Lake Venna, losing his smartwatch bezel during the struggle to submerge the vehicle.`
  },
  {
    id: 'scb-case-02',
    levelNumber: 2,
    code: 'SCB-884-B',
    title: 'The Abhaya Backdoor Conspiracy',
    subtitle: 'Case File #884-II • Cyber & Homicide Taskforce',
    difficulty: 'Medium',
    tags: ['Corruption', 'Cyber-Stalking', 'Forensics'],
    story: `As ACP Sangavi Verma digs deeper into the submerged sedan from Lake Venna, the case fractures into multiple overlapping conspiracies. Inside the waterlogged trunk alongside Navya Deshpande’s body, forensics uncovers a sealed waterproof duffel bag packed with ₹40 Lakhs ($50,000) in unmarked currency linked to Senior Politician Harshvardhan Rao.

ACP Pramod Kanwal immediately suspects a political silencing operation: did Minister Rao murder a student intern to bury an illicit campaign slush fund? Meanwhile, campus records reveal Professor Arvind Kulkarni secretly cloned Navya’s research credentials, while ex-boyfriend Siddharth Malhotra erased his late-night chat history.

Verma must separate financial corruption and academic theft from cold-blooded murder—tracking digital key-fob signatures, velvet garment fibers, and root-level app overrides to expose the true killer.`,
    chatter: [
      {
        triggerClues: 0,
        speaker: 'ACP Pramod Kanwal',
        role: 'Incoming Taskforce Lead',
        line: '"Unmarked cash in the Minister’s own trunk! Either Harshvardhan Rao ordered a hit to cover up campaign kickbacks, or his inner circle did it for him."'
      },
      {
        triggerClues: 3,
        speaker: 'ACP Sangavi Verma',
        role: 'Outgoing Senior ACP',
        line: '"Look closely at the duffel bag seals, Pramod. Zero biological cross-contamination with the victim. Whoever put that cash in the trunk didn’t know Navya would end up inside it."'
      },
      {
        triggerClues: 6,
        speaker: 'ACP Sangavi Verma',
        role: 'Outgoing Senior ACP',
        line: '"Digital key-fob telemetry doesn’t lie. The smartphone that unlocked the sedan at 10:45 PM belongs to one person—and torn velvet from his designer jacket is still caught in the trunk latch."'
      }
    ],
    suspects: [
      {
        suspectId: 's1',
        name: 'Siddharth "Sid" Malhotra',
        role: 'Ex-Boyfriend & Campus Rival',
        badgeColor: 'from-amber-600 to-orange-900',
        initials: 'SM',
        bio: 'Navya’s ex-boyfriend who deleted his messaging archive minutes after news of her disappearance broke.',
        alibi: 'Claims he left the campus café at 7:30 PM after a heated argument and spent the night at home.',
        motive: 'Volatile breakup; initially suspected of erasing incriminating texts.',
        interrogation: {
          default: '"I deleted our chat history because I was buying anti-anxiety meds for her off the books and panicked when cops showed up! Check the café cameras!"',
          c5: '"See? The café CCTV proves she walked out at 7:30 PM and got into a cab alone. I never went near the lake."'
        }
      },
      {
        suspectId: 's2',
        name: 'Harshvardhan Rao',
        role: 'Senior Politician & App Sponsor',
        badgeColor: 'from-purple-600 to-indigo-950',
        initials: 'HR',
        bio: 'Cabinet contender spearheading the state-funded "Abhaya" women’s safety initiative ahead of upcoming elections.',
        alibi: 'Was delivering a live televised rally address 40 kilometers away between 9:30 PM and midnight.',
        motive: 'Fear that Navya discovered the illegal campaign cash stashed inside his vehicle trunk.',
        interrogation: {
          default: '"This is a smear campaign by my political rivals! I was on live television in front of ten thousand voters when this tragedy occurred."',
          c3: '"I... I will answer to the Election Commission regarding that duffel bag. Yes, it was off-book party funds, placed there at noon. I had no idea anyone else used my car that night!"'
        }
      },
      {
        suspectId: 's3',
        name: 'Prof. Arvind Kulkarni',
        role: 'CS Department Chair',
        badgeColor: 'from-blue-600 to-slate-900',
        initials: 'AK',
        bio: 'Respected academic chair who secretly misappropriated Navya’s zero-knowledge encryption paper.',
        alibi: 'Checked into a conference hotel in Pune; hotel Wi-Fi logs show active logins during the murder window.',
        motive: 'Navya had drafted an ethics complaint to the University Dean exposing his plagiarism.',
        interrogation: {
          default: '"I regret borrowing from Navya’s draft without attribution, Inspector, and I will resign my chair. But I am a scholar, not a murderer."',
          c4: '"Yes, she threatened to send that letter to the Dean. Shameful on my part—but I was two cities away when she died."'
        }
      },
      {
        suspectId: 's4',
        name: 'Rohan Rao',
        role: 'Lead Mobile Architect & Minister’s Son',
        badgeColor: 'from-rose-600 to-red-950',
        initials: 'RR',
        bio: 'Lead developer of the Abhaya app who resented Navya’s technical brilliance and rejection of his advances.',
        alibi: 'Insists he never left his bedroom and did not have access to his father’s vehicle.',
        motive: 'Used the safety app to stalk Navya and murdered her when she discovered his surveillance backdoor.',
        interrogation: {
          default: '"Why are you harassing me? Ask my father about the cash in his trunk or look at her unstable ex-boyfriend!"',
          c6: '"My phone’s Bluetooth key-fob app must have been spoofed! Anyone could clone a digital token!"',
          c7: '"Lots of guys own dark velvet bomber jackets, ACP Verma. That fabric scrap proves nothing!"'
        }
      }
    ],
    clues: [
      {
        clueId: 'c1',
        title: 'Autopsy Wrist Trauma Analysis',
        type: 'Forensic',
        description: 'Bruising and micro-abrasions on Navya’s wrists match the padded knuckle pattern of luxury composite driving gloves.'
      },
      {
        clueId: 'c2',
        title: 'Abhaya App Screen-Lock Override',
        type: 'Digital',
        description: 'System telemetry proves "Dev_Root_09" triggered an emergency remote-lock command on Navya’s phone at 10:30 PM, preventing her from sending an outgoing email.'
      },
      {
        clueId: 'c3',
        title: 'Trunk Cash Duffel Forensics',
        type: 'Physical',
        description: 'A waterproof bag containing $50,000 in unmarked bills was placed in the trunk hours earlier; zero victim DNA or struggle marks exist on the bag.'
      },
      {
        clueId: 'c4',
        title: 'Unsent Dean Ethics Complaint',
        type: 'Documentary',
        description: 'Saved in Navya’s local drafts: a detailed report accusing Prof. Kulkarni of stealing her cryptographic protocol.'
      },
      {
        clueId: 'c5',
        title: 'Café CCTV & Rideshare Receipt',
        type: 'Witness',
        description: 'Timestamped footage verifies Siddharth left the café alone at 7:35 PM while Navya took a verified rideshare back to the campus lab.'
      },
      {
        clueId: 'c6',
        title: 'Digital Key-Fob Device Handshake',
        type: 'Digital',
        description: 'The sedan’s immobilizer log shows the engine was unlocked and started at 10:45 PM via Bluetooth pairing with Rohan Rao’s personal smartphone UUID.'
      },
      {
        clueId: 'c7',
        title: 'Torn Velvet Fiber in Trunk Latch',
        type: 'Forensic',
        description: 'A jagged thread of imported midnight-velvet fabric caught inside the trunk striker plate, matching a limited-edition jacket photographed on Rohan Rao.'
      }
    ],
    hints: [
      {
        hintId: 'h1',
        text: 'Harshvardhan Rao’s cash bag explains his panic, but he was on live television 40 km away. Check whose smartphone UUID unlocked his sedan at 10:45 PM.'
      },
      {
        hintId: 'h2',
        text: 'Sid Malhotra’s argument happened at 7:30 PM—three hours before Navya’s phone was remotely locked by "Dev_Root_09".'
      },
      {
        hintId: 'h3',
        text: 'Combine the Bluetooth key-fob handshake (Clue 6) with the midnight-velvet jacket fiber caught in the trunk latch (Clue 7).'
      }
    ],
    culpritId: 's4',
    solutionExplanation: `While Harshvardhan Rao was guilty of stashing illicit campaign funds in his trunk and Prof. Kulkarni was guilty of academic plagiarism, neither committed the murder. Rohan Rao used his "Dev_Root_09" admin privilege on the Abhaya safety app at 10:30 PM to remotely freeze Navya's phone when she uncovered his spyware backdoor. Wearing driving gloves and his designer velvet jacket, Rohan confronted Navya, unlocked his father's sedan with his personal phone's Bluetooth key-fob at 10:45 PM (unaware of the cash bag already inside), and submerged the car in Lake Venna—leaving a torn velvet thread snagged in the trunk latch.`
  },
  {
    id: 'scb-case-03',
    levelNumber: 3,
    code: 'SCB-884-OMEGA',
    title: 'Shadows of Lake Venna: Full Taskforce',
    subtitle: 'Case File #884-Ω • High-Command Homicide Simulation',
    difficulty: 'Hard',
    tags: ['Psycho-Thriller', 'Zero-Day Exploit', 'Multi-Suspect Web'],
    story: `In the definitive reconstruction of the Navya Deshpande homicide, five suspects stand entangled in a labyrinth of institutional corruption, psychological obsession, and digital predation.

On her final day in uniform, ACP Sangavi Verma notices haunting parallels between Navya’s secret online distress and her own teenage daughter’s withdrawal into encrypted digital spaces. As ACP Pramod Kanwal demands immediate arrests across the university faculty and student body, forensic luminol sweeps reveal that Navya was not killed at the lake—she was ambushed inside the restricted university server room before being transported in Minister Rao’s sedan.

With five suspects holding plausible motives—from bribery and code theft to suppressed counseling records and obsessive stalking—only rigorous correlation of server badge access, remote IP routing, warranty serials, and zero-day code signatures will unmask the killer.`,
    chatter: [
      {
        triggerClues: 0,
        speaker: 'ACP Pramod Kanwal',
        role: 'Incoming Taskforce Lead',
        line: '"Five suspects, three scandals, and the Chief Minister’s office calling every ten minutes. Either Prof. Kulkarni killed her in that server room or the boyfriend snapped."'
      },
      {
        triggerClues: 4,
        speaker: 'ACP Sangavi Verma',
        role: 'Outgoing Senior ACP',
        line: '"Luminol lit up the server room workbench. Only two active security badges entered that lab after 10:00 PM: Prof. Kulkarni and Rohan Rao. Check their network routing."'
      },
      {
        triggerClues: 7,
        speaker: 'ACP Sangavi Verma',
        role: 'Outgoing Senior ACP',
        line: '"Kulkarni’s credentials were spoofed from a hotel IP address two hundred kilometers away. That leaves one badge physically inside the server room—and one serial number on that smartwatch."'
      }
    ],
    suspects: [
      {
        suspectId: 's1',
        name: 'Siddharth "Sid" Malhotra',
        role: 'Ex-Boyfriend',
        badgeColor: 'from-amber-600 to-orange-900',
        initials: 'SM',
        bio: 'Navya’s former partner who tried desperately to contact her throughout the evening of the murder.',
        alibi: 'Remained at his off-campus apartment after Navya blocked his number at 8:00 PM.',
        motive: 'Jealousy and anger over being cut out of her life.',
        interrogation: {
          default: '"I kept texting her because I knew she was scared of someone watching her! Then she blocked me at 8:00 PM."',
          c6: '"Read the decrypted messages! I was begging her to tell me who was stalking her!"'
        }
      },
      {
        suspectId: 's2',
        name: 'Harshvardhan Rao',
        role: 'Cabinet Contender & App Patron',
        badgeColor: 'from-purple-600 to-indigo-950',
        initials: 'HR',
        bio: 'Politician who funded the Abhaya project and bribed university officials to protect his son’s academic standing.',
        alibi: 'On live broadcast at an election rally during the 11:15–11:30 PM time-of-death window.',
        motive: 'Protecting his political campaign from exposure of illegal cash transfers and bribery.',
        interrogation: {
          default: '"Every movement of mine is documented by state security and television cameras!"',
          c4: '"A father helps his struggling son pass a thesis—unethical, yes, not murder!"'
        }
      },
      {
        suspectId: 's3',
        name: 'Prof. Arvind Kulkarni',
        role: 'CS Dept. Head & Server Custodian',
        badgeColor: 'from-blue-600 to-slate-900',
        initials: 'AK',
        bio: 'Accepted offshore bribes from Harshvardhan Rao while stealing Navya’s cryptographic research.',
        alibi: 'Authenticated via encrypted VPN from an out-of-town hotel IP at 11:20 PM.',
        motive: 'Preventing Navya from exposing both his plagiarism and the grade-fixing bribe.',
        interrogation: {
          default: '"My security badge has been cloned by students for months! Look at my hotel VPN logs at 11:20 PM!"',
          c9: '"Thank God for server access logs. I was 200 kilometers away when Navya was attacked."'
        }
      },
      {
        suspectId: 's4',
        name: 'Rohan Rao',
        role: 'Lead App Engineer & Minister’s Son',
        badgeColor: 'from-rose-600 to-red-950',
        initials: 'RR',
        bio: 'Fixated on Navya; weaponized the Abhaya safety app into a real-time audio and GPS spyware cage.',
        alibi: 'Claims he was asleep at home and never visited the campus server room or Lake Venna.',
        motive: 'Psychopathic entitlement and terror of losing everything when Navya decoded his zero-day spyware.',
        interrogation: {
          default: '"You’re building a fairy tale out of circumstantial garbage, Verma. My father’s lawyers will bury this taskforce."',
          c2: '"Anyone can fork code from a public GitHub repo!"',
          c8: '"Warranty serial #9942? I... I lost that watch at the gym weeks ago!"'
        }
      },
      {
        suspectId: 's5',
        name: 'Dr. Meera Joshi',
        role: 'Campus Counselor & Ethics Auditor',
        badgeColor: 'from-teal-600 to-emerald-950',
        initials: 'MJ',
        bio: 'University psychologist who met with Navya at 5:00 PM on the day of her death and failed to report her safety concerns immediately.',
        alibi: 'Attended a documented charity dinner with hospital board members from 8:00 PM to midnight.',
        motive: 'Feared professional negligence liability for failing to escalate Navya’s stalking disclosure.',
        interrogation: {
          default: '"Navya came to my office at 5:00 PM terrified that her own safety app was listening to her. I told her we would file a formal report in the morning—I never imagined she had only hours left."',
          c5: '"I withheld my session notes out of sheer guilt, Inspector, not because I harmed her."'
        }
      }
    ],
    clues: [
      {
        clueId: 'c1',
        title: 'Forensic Time-of-Death & Glove Striations',
        type: 'Forensic',
        description: 'Autopsy establishes fatal trauma between 11:15 PM and 11:30 PM, with defensive grip marks matching composite racing/driving gloves.'
      },
      {
        clueId: 'c2',
        title: 'Zero-Day Spyware Signature',
        type: 'Digital',
        description: 'Malicious payload injected into Navya’s phone via the Abhaya update server contains custom compiler flags unique to Rohan Rao’s private GitHub repository.'
      },
      {
        clueId: 'c3',
        title: 'Corrupted Dashcam MicroSD Frame',
        type: 'Physical',
        description: 'Recovered frame from a passing highway toll camera shows a male driver in a midnight-velvet jacket steering Minister Rao’s sedan toward Lake Venna at 11:05 PM.'
      },
      {
        clueId: 'c4',
        title: 'Offshore Wire Transfer Receipt',
        type: 'Documentary',
        description: 'Financial records prove Harshvardhan Rao wired $25,000 to Prof. Kulkarni’s shell account to pass Rohan’s failing senior thesis.'
      },
      {
        clueId: 'c5',
        title: '5:00 PM Counseling Session Audio Log',
        type: 'Witness',
        description: 'Dr. Meera Joshi’s encrypted dictaphone records Navya stating: "Someone on the Abhaya dev team is tracking every step I take."'
      },
      {
        clueId: 'c6',
        title: 'Decrypted Chat Archive (8:00 PM)',
        type: 'Digital',
        description: 'Recovered messages show Siddharth pleading to help Navya before she blocked him at 8:00 PM to protect him from getting involved.'
      },
      {
        clueId: 'c7',
        title: 'Server Room Luminol Blood Spatter',
        type: 'Forensic',
        description: 'Luminol testing reveals cleaned blood residue matching Navya on the campus server workbench; door logs show entry via Rohan’s and Kulkarni’s badges.'
      },
      {
        clueId: 'c8',
        title: 'Smartwatch Warranty Serial #9942',
        type: 'Physical',
        description: 'Laser-etched serial number inside the scratched watch bezel found at Lake Venna resolves directly to Rohan Rao’s personal retail warranty.'
      },
      {
        clueId: 'c9',
        title: 'Remote Hotel VPN Authentication',
        type: 'Documentary',
        description: 'ISP routing logs confirm Prof. Kulkarni’s 11:20 PM login originated from a biometric terminal 200 km away, proving his campus badge was cloned.'
      }
    ],
    hints: [
      {
        hintId: 'h1',
        text: 'Use Clue 9 (Remote Hotel VPN) and Clue 5 (Counseling Log) to clear Prof. Kulkarni and Dr. Meera Joshi from physical presence at 11:15 PM.'
      },
      {
        hintId: 'h2',
        text: 'Clue 4 proves bribery between Minister Rao and Prof. Kulkarni, which is a red herring for the murder itself.'
      },
      {
        hintId: 'h3',
        text: 'Match the Zero-Day Spyware signature (Clue 2) and Smartwatch Serial #9942 (Clue 8) directly to Rohan Rao.'
      }
    ],
    culpritId: 's4',
    solutionExplanation: `Rohan Rao is the sole perpetrator. After Navya discovered that Rohan had embedded a zero-day surveillance exploit (matching his private GitHub compiler flags) inside the Abhaya safety app to stalk her, she confided in Dr. Meera Joshi at 5:00 PM and blocked Siddharth at 8:00 PM to keep him safe. At 10:45 PM, Rohan ambushed Navya inside the campus server room—leaving luminol-detected blood traces—and transported her body in his father's sedan at 11:05 PM while wearing his velvet jacket and driving gloves. During the struggle at Lake Venna, his custom smartwatch (Warranty Serial #9942) snapped off on the embankment.`
  },
  {
    id: 'scb-case-04',
    levelNumber: 4,
    code: 'SCB-912-EXP',
    title: 'Midnight Express: The Deccan Queen Poisoning',
    subtitle: 'Bonus Special Operation • Railway Intelligence Unit',
    difficulty: 'Medium',
    tags: ['Locked-Room Mystery', 'Toxicology', 'Corporate Espionage'],
    story: `En route to Mumbai aboard the luxury overnight sleeper coach of the Deccan Queen Express, pharmaceutical whistleblower Dr. Vikramaditya Sen is found dead inside his locked first-class coupe just past Lonavala tunnel. A steel briefcase containing clinical trial falsification records sits handcuffed to his wrist—opened, yet still containing the decoy files.

With the train sealed between mountain gorges and four passengers sharing access to the private carriage corridor, the Special Crime Branch deploys remote forensic telemetry to identify who administered a fast-acting neurotoxin without breaking the interior deadbolt.`,
    chatter: [
      {
        triggerClues: 0,
        speaker: 'ACP Sangavi Verma',
        role: 'Special Crime Branch',
        line: '"A deadbolted cabin, an untouched glass of single malt, and a dead whistleblower. Look past the whisky glass—check how the toxin entered his bloodstream."'
      },
      {
        triggerClues: 4,
        speaker: 'ACP Pramod Kanwal',
        role: 'Taskforce Partner',
        line: '"The whisky had zero poison! The micro-puncture is on his right thumb—right against the briefcase combination latch."'
      }
    ],
    suspects: [
      {
        suspectId: 's1',
        name: 'Nandini Kulkarni',
        role: 'Apex Pharma VP of Legal',
        badgeColor: 'from-rose-600 to-red-950',
        initials: 'NK',
        bio: 'Chief corporate counsel for the pharmaceutical giant Dr. Sen was preparing to expose to federal regulators.',
        alibi: 'Claims she stayed in Cabin B reading litigation briefs and never entered Dr. Sen’s coupe.',
        motive: 'Faces 20 years in federal prison if Dr. Sen delivers the unredacted trial data.',
        interrogation: {
          default: '"I boarded this train to negotiate a lawful severance settlement, not commit murder!"',
          c6: '"A specialized locksmith kit? That’s absurd—I’m a corporate attorney!"'
        }
      },
      {
        suspectId: 's2',
        name: 'Kabir Bedi',
        role: 'Investigative Journalist',
        badgeColor: 'from-amber-600 to-orange-900',
        initials: 'KB',
        bio: 'Financial reporter scheduled to receive the whistleblower files from Dr. Sen upon arrival in Mumbai.',
        alibi: 'Was in the dining car speaking with the train conductor at the time of death.',
        motive: 'Suspected of double-crossing Sen to sell the documents to the highest bidder.',
        interrogation: {
          default: '"Vikram was my source! Killing him destroys the biggest story of my career!"'
        }
      },
      {
        suspectId: 's3',
        name: 'Rameshwar Nair',
        role: 'Senior Coach Attendant',
        badgeColor: 'from-blue-600 to-slate-900',
        initials: 'RN',
        bio: 'Veteran railway attendant who served Dr. Sen’s evening tea and nightcap.',
        alibi: 'Logged in the pantry car inventorying linen between 11:00 PM and midnight.',
        motive: 'Received a suspiciously large bank deposit two days before the journey.',
        interrogation: {
          default: '"That money was for my daughter’s wedding loan! I served him tea at 9:00 PM and never went back!"'
        }
      },
      {
        suspectId: 's4',
        name: 'Dr. Tara Menon',
        role: 'Co-Researcher & Rival',
        badgeColor: 'from-purple-600 to-indigo-950',
        initials: 'TM',
        bio: 'Co-author on the compromised drug study who stood to lose her medical license.',
        alibi: 'Asleep in Cabin D with noise-canceling headphones; verified by corridor camera inactivity.',
        motive: 'Desperate to bury her own signature on the falsified clinical trials.',
        interrogation: {
          default: '"I was cooperating with Vikram’s whistleblower filing to get immunity! Why would I silence him?"'
        }
      }
    ],
    clues: [
      {
        clueId: 'c1',
        title: 'Toxicology Needle-Tip Analysis',
        type: 'Forensic',
        description: 'Autopsy reveals a microscopic dermal puncture on Dr. Sen’s right thumb coated with synthetic aconitine neurotoxin; his whisky glass was completely clean.'
      },
      {
        clueId: 'c2',
        title: 'Briefcase Latch Residue',
        type: 'Physical',
        description: 'Trace oil residue on the spring-loaded briefcase combination switch matches the neurotoxin found on Dr. Sen’s thumb.'
      },
      {
        clueId: 'c3',
        title: 'Corridor CCTV Blindspot Log',
        type: 'Digital',
        description: 'Camera footage shows Nandini Kulkarni stepping into the corridor wearing latex gloves at 10:42 PM, minutes before Dr. Sen returned from the dining car.'
      },
      {
        clueId: 'c4',
        title: 'Attendant Bank Transfer Audit',
        type: 'Documentary',
        description: 'Financial records verify Rameshwar Nair’s deposit came from a legitimate credit union loan approved three weeks prior.'
      },
      {
        clueId: 'c5',
        title: 'Dining Car Conductor Witness Statement',
        type: 'Witness',
        description: 'The chief conductor confirms journalist Kabir Bedi was seated in the dining car from 10:30 PM until the emergency brake was pulled.'
      },
      {
        clueId: 'c6',
        title: 'Confiscated Cosmetics Compact',
        type: 'Physical',
        description: 'Found in Nandini Kulkarni’s luggage: a hollowed-out compact containing a micro-syringe applicator and bypass shim for railway cabin latches.'
      },
      {
        clueId: 'c7',
        title: 'Cabin D Door Sensor Log',
        type: 'Digital',
        description: 'Electronic magnetic reed sensor confirms Dr. Tara Menon’s cabin door never opened after 9:45 PM.'
      }
    ],
    hints: [
      {
        hintId: 'h1',
        text: 'The poison wasn’t in the drink—it was planted on the briefcase latch while Dr. Sen was in the dining car.'
      },
      {
        hintId: 'h2',
        text: 'Corridor CCTV (Clue 3) places Nandini Kulkarni outside Dr. Sen’s cabin wearing latex gloves at 10:42 PM.'
      },
      {
        hintId: 'h3',
        text: 'Nandini’s hollowed-out compact (Clue 6) contained both the latch bypass shim and the toxin micro-syringe.'
      }
    ],
    culpritId: 's1',
    solutionExplanation: `Nandini Kulkarni used a magnetic bypass shim hidden inside her cosmetics compact to slip into Dr. Sen's coupe while he was in the dining car at 10:42 PM. Knowing Sen would open his briefcase before sleeping, she coated the spring-loaded combination latch with fast-acting synthetic aconitine using a micro-syringe. When Sen returned, locked his deadbolt from the inside, and pressed the briefcase latch, the toxin entered his thumb instantaneously—creating the illusion of an impossible locked-room death.`
  }
];

// ============================================================================
// SCORING & RANK HELPERS
// ============================================================================
const BASE_SCORES = {
  Easy: 100,
  Medium: 150,
  Hard: 200
};

function calculateRank(score, isCorrect) {
  if (!isCorrect) return { title: 'SUSPENDED PENDING INQUIRY', color: 'text-rose-400', border: 'border-rose-500/40' };
  if (score >= 220) return { title: 'SPECIAL CRIME BRANCH LEGEND', color: 'text-amber-300', border: 'border-amber-500/50' };
  if (score >= 165) return { title: 'SENIOR ASSISTANT COMMISSIONER', color: 'text-emerald-300', border: 'border-emerald-500/50' };
  if (score >= 115) return { title: 'DETECTIVE INSPECTOR', color: 'text-sky-300', border: 'border-sky-500/50' };
  return { title: 'PROBATIONARY FIELD AGENT', color: 'text-slate-300', border: 'border-slate-500/50' };
}

// ============================================================================
// NEURAL CASE SYNTHESIZER (BACKGROUND SCENARIO ENGINE)
// ============================================================================
async function synthesizeCustomCase(premise, difficulty) {
  const counts = {
    Easy: { suspects: 3, clues: 5, hints: 2 },
    Medium: { suspects: 4, clues: 7, hints: 3 },
    Hard: { suspects: 5, clues: 9, hints: 3 }
  }[difficulty];

  const apiKey = '';
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  const systemInstruction = `You are the Special Crime Branch Tactical Case Engine. Build a gripping, gritty, logically airtight murder mystery video-game scenario. Never mention artificial intelligence, prompts, or generation in the text. Write like an intense modern noir thriller.`;

  const userPrompt = `Create a complete playable detective case based on this premise:
"${premise}"

Difficulty: ${difficulty}
Exact Requirements:
- Exactly ${counts.suspects} suspects with IDs "s1" through "s${counts.suspects}". Include initials (2 letters), role, bio, alibi, motive, and default interrogation quote.
- Exactly ${counts.clues} clues with IDs "c1" through "c${counts.clues}". Type must be one of: "Forensic", "Digital", "Physical", "Documentary", "Witness".
- Exactly ${counts.hints} progressive analytical hints with IDs "h1" through "h${counts.hints}".
- Exactly 3 police radio chatter lines triggered at 0, 2, and ${Math.max(3, counts.clues - 2)} discovered clues.
- Designate ONE suspectId as culpritId and write a thorough, airtight solutionExplanation proving how the clues eliminate red herrings and convict the culprit.`;

  const payload = {
    contents: [{ parts: [{ text: userPrompt }] }],
    systemInstruction: { parts: [{ text: systemInstruction }] },
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          title: { type: 'STRING' },
          subtitle: { type: 'STRING' },
          story: { type: 'STRING' },
          tags: { type: 'ARRAY', items: { type: 'STRING' } },
          chatter: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                triggerClues: { type: 'NUMBER' },
                speaker: { type: 'STRING' },
                role: { type: 'STRING' },
                line: { type: 'STRING' }
              },
              required: ['triggerClues', 'speaker', 'role', 'line']
            }
          },
          suspects: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                suspectId: { type: 'STRING' },
                name: { type: 'STRING' },
                initials: { type: 'STRING' },
                role: { type: 'STRING' },
                bio: { type: 'STRING' },
                alibi: { type: 'STRING' },
                motive: { type: 'STRING' },
                interrogationDefault: { type: 'STRING' }
              },
              required: ['suspectId', 'name', 'initials', 'role', 'bio', 'alibi', 'motive', 'interrogationDefault']
            }
          },
          clues: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                clueId: { type: 'STRING' },
                title: { type: 'STRING' },
                type: { type: 'STRING' },
                description: { type: 'STRING' }
              },
              required: ['clueId', 'title', 'type', 'description']
            }
          },
          hints: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                hintId: { type: 'STRING' },
                text: { type: 'STRING' }
              },
              required: ['hintId', 'text']
            }
          },
          culpritId: { type: 'STRING' },
          solutionExplanation: { type: 'STRING' }
        },
        required: ['title', 'subtitle', 'story', 'tags', 'chatter', 'suspects', 'clues', 'hints', 'culpritId', 'solutionExplanation']
      }
    }
  };

  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error(`SCB Server Status ${response.status}`);
      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error('Empty dossier payload received.');
      const parsed = JSON.parse(rawText);

      const colors = [
        'from-rose-600 to-red-950',
        'from-amber-600 to-orange-950',
        'from-blue-600 to-indigo-950',
        'from-purple-600 to-slate-900',
        'from-teal-600 to-emerald-950'
      ];

      return {
        id: `scb-custom-${Date.now()}`,
        levelNumber: 'CUSTOM',
        code: `SCB-${Math.floor(100 + Math.random() * 900)}-X`,
        title: parsed.title,
        subtitle: parsed.subtitle || 'Special Crime Branch • Custom Taskforce Operation',
        difficulty,
        tags: parsed.tags?.slice(0, 3) || ['Special Inquiry', difficulty, 'Classified'],
        story: parsed.story,
        chatter: parsed.chatter || [],
        suspects: parsed.suspects.map((s, idx) => ({
          ...s,
          badgeColor: colors[idx % colors.length],
          interrogation: {
            default: s.interrogationDefault
          }
        })),
        clues: parsed.clues,
        hints: parsed.hints,
        culpritId: parsed.culpritId,
        solutionExplanation: parsed.solutionExplanation
      };
    } catch (err) {
      lastError = err;
      await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempt)));
    }
  }
  throw lastError || new Error('Unable to decrypt case archive.');
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Navigation views: 'command' | 'create' | 'investigate' | 'accuse' | 'results'
  const [view, setView] = useState('command');

  // Persistent Career Progress
  const [careerStats, setCareerStats] = useState(() => {
    try {
      const saved = localStorage.getItem('scb_crimson_dossier_stats');
      return saved ? JSON.parse(saved) : { totalScore: 0, solvedIds: [] };
    } catch {
      return { totalScore: 0, solvedIds: [] };
    }
  });

  // Active Case Session State
  const [activeCase, setActiveCase] = useState(null);
  const [discoveredClueIds, setDiscoveredClueIds] = useState([]);
  const [revealedHintIds, setRevealedHintIds] = useState([]);
  const [activeTab, setActiveTab] = useState('briefing'); // 'briefing' | 'suspects' | 'evidence' | 'advisory'
  const [interrogatedSuspectId, setInterrogatedSuspectId] = useState(null);
  const [activeClueQuestion, setActiveClueQuestion] = useState('default');
  const [toastMessage, setToastMessage] = useState(null);

  // Accusation & Results State
  const [selectedSuspectId, setSelectedSuspectId] = useState('');
  const [caseResult, setCaseResult] = useState(null);

  // Custom Case Intake State
  const [customPremise, setCustomPremise] = useState('');
  const [customDifficulty, setCustomDifficulty] = useState('Medium');
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [synthError, setSynthError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('scb_crimson_dossier_stats', JSON.stringify(careerStats));
    } catch {
      // Ignore storage errors
    }
  }, [careerStats]);

  const showToast = (msg, type = 'info') => {
    setToastMessage({ msg, type });
    setTimeout(() => {
      setToastMessage((prev) => (prev?.msg === msg ? null : prev));
    }, 3200);
  };

  // Start any campaign or custom case
  const launchCase = (caseObj) => {
    setActiveCase(caseObj);
    setDiscoveredClueIds([]);
    setRevealedHintIds([]);
    setSelectedSuspectId('');
    setCaseResult(null);
    setInterrogatedSuspectId(null);
    setActiveClueQuestion('default');
    setActiveTab('briefing');
    setView('investigate');
    showToast(`CASE FILE ${caseObj.code} LOADED — TASKFORCE ACTIVE`, 'info');
  };

  // Discover Clue Handler (+5 PTS)
  const handleDiscoverClue = (clueId) => {
    if (discoveredClueIds.includes(clueId)) return;
    setDiscoveredClueIds((prev) => [...prev, clueId]);
    showToast('FORENSIC EVIDENCE LOGGED (+5 PTS)', 'success');
  };

  // Request Tactical Hint Handler (-10 PTS)
  const handleRequestHint = () => {
    if (!activeCase) return;
    const nextHint = activeCase.hints.find((h) => !revealedHintIds.includes(h.hintId));
    if (!nextHint) {
      showToast('ALL TACTICAL ADVISORIES UNLOCKED', 'warning');
      return;
    }
    setRevealedHintIds((prev) => [...prev, nextHint.hintId]);
    showToast('HQ TACTICAL ADVISORY DECRYPTED (-10 PTS)', 'warning');
  };

  // Execute Arrest Warrant & Calculate Verified Score
  const handleExecuteWarrant = () => {
    if (!selectedSuspectId || !activeCase) {
      showToast('SELECT A SUSPECT BEFORE EXECUTING WARRANT', 'error');
      return;
    }

    const isCorrect = selectedSuspectId === activeCase.culpritId;
    const baseBonus = isCorrect ? BASE_SCORES[activeCase.difficulty] : 0;
    const clueBonus = discoveredClueIds.length * 5;
    const hintPenalty = revealedHintIds.length * 10;
    const finalScore = Math.max(0, baseBonus + clueBonus - hintPenalty);

    const accusedSuspect = activeCase.suspects.find((s) => s.suspectId === selectedSuspectId);
    const trueCulprit = activeCase.suspects.find((s) => s.suspectId === activeCase.culpritId);

    const resultPayload = {
      isCorrect,
      baseBonus,
      clueBonus,
      hintPenalty,
      finalScore,
      accusedSuspect,
      trueCulprit,
      cluesFound: discoveredClueIds.length,
      totalClues: activeCase.clues.length,
      hintsUsed: revealedHintIds.length,
      rank: calculateRank(finalScore, isCorrect)
    };

    setCaseResult(resultPayload);

    if (isCorrect) {
      setCareerStats((prev) => {
        const alreadySolved = prev.solvedIds.includes(activeCase.id);
        return {
          totalScore: alreadySolved ? prev.totalScore : prev.totalScore + finalScore,
          solvedIds: alreadySolved ? prev.solvedIds : [...prev.solvedIds, activeCase.id]
        };
      });
    }

    setView('results');
  };

  // Custom Scenario Form Submission
  const handleCreateCustomCase = async (e) => {
    e.preventDefault();
    if (!customPremise.trim()) return;
    setIsSynthesizing(true);
    setSynthError('');

    try {
      const synthesized = await synthesizeCustomCase(customPremise.trim(), customDifficulty);
      launchCase(synthesized);
    } catch (err) {
      setSynthError('SCB Tactical Server connection interrupted. Verify network and retry file decryption.');
    } finally {
      setIsSynthesizing(false);
    }
  };

  // Live Score Preview during Investigation
  const livePotentialScore = activeCase
    ? Math.max(
        0,
        BASE_SCORES[activeCase.difficulty] +
          discoveredClueIds.length * 5 -
          revealedHintIds.length * 10
      )
    : 0;

  return (
    <div className="min-h-screen bg-[#060911] text-slate-100 font-sans selection:bg-rose-600 selection:text-white flex flex-col relative overflow-x-hidden">
      {/* Subtle Tactical Grid Background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
          backgroundSize: '36px 36px'
        }}
      />

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 animate-bounce">
          <div
            className={`px-4 py-3 rounded-lg border shadow-2xl backdrop-blur-md flex items-center gap-3 text-xs font-mono tracking-wider uppercase ${
              toastMessage.type === 'success'
                ? 'bg-emerald-950/90 border-emerald-500/60 text-emerald-200'
                : toastMessage.type === 'warning'
                ? 'bg-amber-950/90 border-amber-500/60 text-amber-200'
                : toastMessage.type === 'error'
                ? 'bg-rose-950/90 border-rose-500/60 text-rose-200'
                : 'bg-slate-900/95 border-slate-700 text-slate-200'
            }`}
          >
            <Radio className="w-4 h-4 animate-pulse shrink-0" />
            <span>{toastMessage.msg}</span>
          </div>
        </div>
      )}

      {/* TOP COMMAND HEADER */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#080c17]/95 backdrop-blur-md px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => setView('command')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-lg bg-rose-600/15 border border-rose-500/40 flex items-center justify-center group-hover:bg-rose-600/25 transition">
              <ShieldAlert className="w-5 h-5 text-rose-500" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl font-black tracking-wider text-white">
                  CRIMSON DOSSIER
                </span>
                <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950/80 border border-rose-800/60 text-rose-300 uppercase">
                  SCB-CORE v4.2
                </span>
              </div>
              <p className="text-[11px] font-mono text-slate-400 tracking-widest uppercase">
                Special Crime Branch • Tactical Investigation Terminal
              </p>
            </div>
          </button>

          {/* Career Status Pill */}
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden md:flex items-center gap-4 bg-slate-900/90 border border-slate-800 px-4 py-1.5 rounded-lg text-xs font-mono">
              <div className="flex items-center gap-1.5 text-amber-400">
                <Award className="w-4 h-4" />
                <span>MERIT: {careerStats.totalScore} PTS</span>
              </div>
              <span className="text-slate-700">|</span>
              <div className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  SOLVED: {careerStats.solvedIds.length}/{CAMPAIGN_CASES.length}
                </span>
              </div>
            </div>

            {view !== 'command' && (
              <button
                onClick={() => setView('command')}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300 transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>CASE ARCHIVES</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* MAIN CONTENT VIEWPORT */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 relative z-10">
        {/* ================================================================= */}
        {/* VIEW 1: COMMAND DESK / LEVEL SELECT                               */}
        {/* ================================================================= */}
        {view === 'command' && (
          <div className="space-y-10">
            {/* Hero Tactical Banner */}
            <section className="relative rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/95 via-[#0b101d] to-rose-950/20 p-6 sm:p-10 overflow-hidden shadow-2xl">
              <div className="max-w-3xl space-y-4 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono uppercase tracking-widest">
                  <Activity className="w-3.5 h-3.5" />
                  <span>Priority Homicide Taskforce Active</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                  Every Alibi Leaves a Digital Scar.
                </h1>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Step into the boots of <strong className="text-white">ACP Sangavi Verma</strong> on her final day in uniform. Cross-examine suspects, decrypt mobile telemetry, examine forensic trace evidence, and issue arrest warrants before political pressure buries the truth.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => launchCase(CAMPAIGN_CASES[0])}
                    className="px-6 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-rose-600/25 flex items-center gap-2 transition cursor-pointer"
                  >
                    <span>PLAY CAMPAIGN: LEVEL 01</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setView('create')}
                    className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-sm tracking-wide flex items-center gap-2 transition cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4 text-amber-400" />
                    <span>NEW CUSTOM CASE FILE</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Campaign Level Grid */}
            <section className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <FolderOpen className="w-5 h-5 text-rose-500" />
                    <span>ACTIVE CASE CAMPAIGN & SPECIAL OPERATIONS</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Select an operational tier below. Higher difficulty tiers expand the suspect roster, forensic complexity, and base merit points.
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-500">
                  4 SCENARIOS AVAILABLE
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CAMPAIGN_CASES.map((level) => {
                  const isSolved = careerStats.solvedIds.includes(level.id);
                  const diffBadge =
                    level.difficulty === 'Easy'
                      ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60'
                      : level.difficulty === 'Medium'
                      ? 'bg-amber-950/80 text-amber-300 border-amber-700/60'
                      : 'bg-rose-950/80 text-rose-300 border-rose-700/60';

                  return (
                    <div
                      key={level.id}
                      className="group rounded-2xl border border-slate-800 hover:border-rose-500/50 bg-slate-900/70 hover:bg-slate-900 p-6 flex flex-col justify-between transition duration-200 shadow-lg"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono font-bold text-slate-400 tracking-widest">
                            LEVEL 0{level.levelNumber} • {level.code}
                          </span>
                          <div className="flex items-center gap-2">
                            {isSolved && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/40 text-emerald-300">
                                <CheckCircle2 className="w-3 h-3" />
                                CLOSED
                              </span>
                            )}
                            <span
                              className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded border uppercase ${diffBadge}`}
                            >
                              {level.difficulty} ({BASE_SCORES[level.difficulty]} PTS)
                            </span>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-rose-400 transition">
                            {level.title}
                          </h3>
                          <p className="text-xs font-mono text-slate-400 mt-0.5">
                            {level.subtitle}
                          </p>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">
                          {level.story}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {level.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[11px] px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-400"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
                          <span>{level.suspects.length} Suspects</span>
                          <span>•</span>
                          <span>{level.clues.length} Clues</span>
                          <span>•</span>
                          <span>{level.hints.length} Hints</span>
                        </div>

                        <button
                          onClick={() => launchCase(level)}
                          className="px-4 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold tracking-wider uppercase flex items-center gap-1.5 transition cursor-pointer"
                        >
                          <span>{isSolved ? 'REPLAY CASE' : 'ENTER ROOM'}</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ================================================================= */}
        {/* VIEW 2: CUSTOM CASE FILE INTAKE                                   */}
        {/* ================================================================= */}
        {view === 'create' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs font-mono text-amber-400 uppercase tracking-widest">
                SPECIAL CRIME BRANCH • CUSTOM SCENARIO INTAKE
              </span>
              <h2 className="text-3xl font-black text-white mt-1">
                Initialize New Investigation Dossier
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Enter any thriller crime premise, setting, or suspect dynamic. The SCB Tactical Engine will construct suspects, alibis, forensic clues, and hidden perpetrator logic.
              </p>
            </div>

            {synthError && (
              <div className="p-4 rounded-xl bg-rose-950/80 border border-rose-700 text-rose-200 text-sm flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
                <span>{synthError}</span>
              </div>
            )}

            <form
              onSubmit={handleCreateCustomCase}
              className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 space-y-6 shadow-xl"
            >
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
                    Crime Premise & Incident Briefing
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setCustomPremise(
                        'During a cyclone blackout in a coastal lighthouse observatory in Goa, chief marine astrophysicist Dr. Kabir Rao is found locked inside the radio tower with a fatal blunt-force injury. A priceless deep-sea sonar decryption drive is missing, and four researchers isolated inside the facility each claim they were monitoring storm instruments.'
                      )
                    }
                    className="text-xs font-mono text-rose-400 hover:text-rose-300 underline cursor-pointer"
                  >
                    Load Sample Thriller Premise
                  </button>
                </div>
                <textarea
                  rows="5"
                  required
                  value={customPremise}
                  onChange={(e) => setCustomPremise(e.target.value)}
                  placeholder="Describe the victim, crime scene location, suspects, or thriller twist..."
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 p-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 font-bold mb-3">
                  Select Clearance & Complexity Tier
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    {
                      level: 'Easy',
                      desc: '3 Suspects • 5 Clues • 2 Hints',
                      pts: '100 Base Pts'
                    },
                    {
                      level: 'Medium',
                      desc: '4 Suspects • 7 Clues • 3 Hints',
                      pts: '150 Base Pts'
                    },
                    {
                      level: 'Hard',
                      desc: '5 Suspects • 9 Clues • 3 Hints',
                      pts: '200 Base Pts'
                    }
                  ].map((tier) => (
                    <button
                      key={tier.level}
                      type="button"
                      onClick={() => setCustomDifficulty(tier.level)}
                      className={`p-4 rounded-xl border text-left transition cursor-pointer ${
                        customDifficulty === tier.level
                          ? 'border-rose-500 bg-rose-950/30 shadow-lg shadow-rose-950/40'
                          : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white">{tier.level}</span>
                        <span className="text-[11px] font-mono text-amber-400">
                          {tier.pts}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1.5">{tier.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSynthesizing}
                className="w-full py-4 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:bg-slate-800 disabled:text-slate-400 text-white font-bold text-sm tracking-wider uppercase shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSynthesizing ? (
                  <>
                    <Terminal className="w-4 h-4 animate-spin text-rose-400" />
                    <span>DECRYPTING ARCHIVES & BUILDING WITNESS DOSSIERS...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>LAUNCH CUSTOM INVESTIGATION</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* ================================================================= */}
        {/* VIEW 3: TACTICAL INVESTIGATION ROOM                               */}
        {/* ================================================================= */}
        {view === 'investigate' && activeCase && (
          <div className="space-y-6">
            {/* TACTICAL HUD BAR */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/95 p-4 sm:p-5 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-rose-600/20 border border-rose-500/40 text-rose-400 font-bold">
                    {activeCase.code}
                  </span>
                  <span className="text-slate-400 uppercase">
                    TIER: <strong className="text-white">{activeCase.difficulty}</strong>
                  </span>
                  <span className="text-slate-600">•</span>
                  <span className="text-amber-400 font-bold">
                    PROJECTED SCORE: {livePotentialScore} PTS
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-black text-white">
                  {activeCase.title}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Progress Counters */}
                <div className="flex items-center gap-3 bg-slate-950 border border-slate-800 px-3.5 py-2 rounded-xl text-xs font-mono">
                  <div>
                    <span className="text-slate-500 block text-[10px]">EVIDENCE</span>
                    <span className="text-emerald-400 font-bold">
                      {discoveredClueIds.length} / {activeCase.clues.length}
                    </span>
                  </div>
                  <span className="text-slate-800">|</span>
                  <div>
                    <span className="text-slate-500 block text-[10px]">ADVISORIES</span>
                    <span className="text-amber-400 font-bold">
                      {revealedHintIds.length} / {activeCase.hints.length}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setView('accuse')}
                  className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs tracking-wider uppercase shadow-lg shadow-amber-500/20 flex items-center gap-2 transition cursor-pointer"
                >
                  <Gavel className="w-4 h-4" />
                  <span>ISSUE ARREST WARRANT</span>
                </button>
              </div>
            </div>

            {/* NAVIGATION TABS */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-900/70 p-1.5 rounded-xl border border-slate-800">
              {[
                { id: 'briefing', label: 'Case Briefing', icon: FileText },
                {
                  id: 'suspects',
                  label: `Suspects (${activeCase.suspects.length})`,
                  icon: Users
                },
                {
                  id: 'evidence',
                  label: `Evidence (${discoveredClueIds.length}/${activeCase.clues.length})`,
                  icon: Fingerprint
                },
                {
                  id: 'advisory',
                  label: `HQ Hints (${revealedHintIds.length}/${activeCase.hints.length})`,
                  icon: HelpCircle
                }
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer ${
                      active
                        ? 'bg-rose-600 text-white shadow'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: CASE BRIEFING & TASKFORCE RADIO */}
            {activeTab === 'briefing' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <FileText className="w-5 h-5 text-rose-500" />
                      <span>INCIDENT REPORT & CRIME SCENE OVERVIEW</span>
                    </h2>
                    <span className="text-xs font-mono text-slate-500">
                      CLASSIFIED: SCB EYES ONLY
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-line">
                    {activeCase.story}
                  </p>

                  <div className="pt-4 flex flex-wrap gap-3">
                    <button
                      onClick={() => setActiveTab('evidence')}
                      className="px-4 py-2.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition cursor-pointer"
                    >
                      <Search className="w-4 h-4" />
                      <span>EXAMINE FORENSIC EVIDENCE BOARD</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('suspects')}
                      className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition cursor-pointer"
                    >
                      <Users className="w-4 h-4" />
                      <span>INTERROGATE SUSPECTS</span>
                    </button>
                  </div>
                </div>

                {/* Taskforce Radio Chatter */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
                  <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                    <Radio className="w-4 h-4 text-rose-500 animate-pulse" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                      Taskforce Field Chatter
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {activeCase.chatter
                      .filter((c) => discoveredClueIds.length >= c.triggerClues)
                      .map((entry, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-rose-400">
                              {entry.speaker}
                            </span>
                            <span className="text-[10px] font-mono text-slate-500">
                              {entry.role}
                            </span>
                          </div>
                          <p className="text-xs text-slate-300 italic leading-relaxed">
                            {entry.line}
                          </p>
                        </div>
                      ))}

                    {discoveredClueIds.length < activeCase.clues.length && (
                      <p className="text-[11px] font-mono text-slate-500 text-center pt-2">
                        Discover more forensic evidence to unlock updated taskforce briefings...
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: SUSPECT DOSSIERS & INTERROGATION */}
            {activeTab === 'suspects' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeCase.suspects.map((suspect) => {
                  const isInterrogating = interrogatedSuspectId === suspect.suspectId;
                  const discoveredCluesObj = activeCase.clues.filter((c) =>
                    discoveredClueIds.includes(c.clueId)
                  );

                  const currentResponse =
                    suspect.interrogation?.[activeClueQuestion] ||
                    suspect.interrogation?.default ||
                    '"I have nothing further to say without my legal counsel present."';

                  return (
                    <div
                      key={suspect.suspectId}
                      className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 flex flex-col justify-between space-y-5 shadow-lg"
                    >
                      <div className="space-y-4">
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-14 h-14 rounded-xl bg-gradient-to-br ${suspect.badgeColor} flex items-center justify-center text-white font-black text-lg border border-white/15 shrink-0 shadow-inner`}
                          >
                            {suspect.initials}
                          </div>
                          <div>
                            <span className="text-[10px] font-mono uppercase tracking-widest text-rose-400">
                              SUSPECT ID: {suspect.suspectId.toUpperCase()}
                            </span>
                            <h3 className="text-xl font-bold text-white">{suspect.name}</h3>
                            <p className="text-xs font-medium text-slate-400">{suspect.role}</p>
                          </div>
                        </div>

                        <div className="space-y-2.5 text-xs text-slate-300 bg-slate-950/70 p-4 rounded-xl border border-slate-800/80">
                          <p>
                            <strong className="text-slate-400 uppercase font-mono">Profile:</strong>{' '}
                            {suspect.bio}
                          </p>
                          <p>
                            <strong className="text-amber-400 uppercase font-mono">
                              Stated Alibi:
                            </strong>{' '}
                            {suspect.alibi}
                          </p>
                          <p>
                            <strong className="text-rose-400 uppercase font-mono">
                              Suspected Motive:
                            </strong>{' '}
                            {suspect.motive}
                          </p>
                        </div>

                        {/* Interactive Interrogation Drawer */}
                        {isInterrogating && (
                          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/40 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-mono uppercase text-rose-300 font-bold">
                                Interrogation Transcript
                              </span>
                              <button
                                onClick={() => setInterrogatedSuspectId(null)}
                                className="text-[11px] text-slate-400 hover:text-white cursor-pointer"
                              >
                                Close
                              </button>
                            </div>

                            <p className="text-xs text-slate-200 italic bg-slate-950/90 p-3 rounded-lg border border-slate-800">
                              {currentResponse}
                            </p>

                            {discoveredCluesObj.length > 0 && (
                              <div className="space-y-1.5">
                                <span className="text-[10px] font-mono uppercase text-slate-400 block">
                                  Press Suspect With Discovered Evidence:
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                  <button
                                    onClick={() => setActiveClueQuestion('default')}
                                    className={`text-[11px] px-2.5 py-1 rounded border cursor-pointer ${
                                      activeClueQuestion === 'default'
                                        ? 'bg-rose-600 border-rose-500 text-white'
                                        : 'bg-slate-900 border-slate-700 text-slate-300'
                                    }`}
                                  >
                                    General Statement
                                  </button>
                                  {discoveredCluesObj.map((c) => (
                                    <button
                                      key={c.clueId}
                                      onClick={() => setActiveClueQuestion(c.clueId)}
                                      className={`text-[11px] px-2.5 py-1 rounded border cursor-pointer ${
                                        activeClueQuestion === c.clueId
                                          ? 'bg-rose-600 border-rose-500 text-white'
                                          : 'bg-slate-900 border-slate-700 text-slate-300'
                                      }`}
                                    >
                                      Confront: {c.title}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => {
                          setInterrogatedSuspectId(
                            isInterrogating ? null : suspect.suspectId
                          );
                          setActiveClueQuestion('default');
                        }}
                        className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center justify-center gap-2 transition cursor-pointer"
                      >
                        <UserCheck className="w-4 h-4 text-rose-400" />
                        <span>
                          {isInterrogating ? 'END INTERROGATION' : 'CROSS-EXAMINE SUSPECT'}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB 3: FORENSIC EVIDENCE BOARD */}
            {activeTab === 'evidence' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-slate-400">
                    Click <strong className="text-white">EXAMINE EVIDENCE</strong> on sealed forensic packets to analyze findings (+5 PTS per clue).
                  </p>
                  <span className="text-xs font-mono text-emerald-400">
                    +{discoveredClueIds.length * 5} EVIDENCE BONUS EARNED
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {activeCase.clues.map((clue) => {
                    const isDiscovered = discoveredClueIds.includes(clue.clueId);

                    return (
                      <div
                        key={clue.clueId}
                        className={`rounded-2xl border p-5 flex flex-col justify-between transition duration-200 ${
                          isDiscovered
                            ? 'bg-slate-900 border-emerald-500/50 shadow-lg shadow-emerald-950/20'
                            : 'bg-slate-950/80 border-slate-800 border-dashed hover:border-slate-700'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded bg-slate-800 text-slate-300">
                              {clue.type}
                            </span>
                            {isDiscovered ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 font-bold">
                                <Unlock className="w-3.5 h-3.5" />
                                +5 PTS
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500">
                                <Lock className="w-3.5 h-3.5" />
                                SEALED
                              </span>
                            )}
                          </div>

                          <h4 className="text-base font-bold text-white">{clue.title}</h4>

                          {isDiscovered ? (
                            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
                              {clue.description}
                            </p>
                          ) : (
                            <div className="py-6 px-4 rounded-xl bg-slate-900/50 border border-slate-800/60 text-center space-y-1">
                              <Fingerprint className="w-6 h-6 text-slate-600 mx-auto" />
                              <p className="text-xs text-slate-500 font-mono">
                                Forensic Packet Encrypted
                              </p>
                            </div>
                          )}
                        </div>

                        {!isDiscovered && (
                          <button
                            onClick={() => handleDiscoverClue(clue.clueId)}
                            className="mt-4 w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                            <span>EXAMINE EVIDENCE (+5 PTS)</span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 4: HQ TACTICAL ADVISORY (HINTS) */}
            {activeTab === 'advisory' && (
              <div className="max-w-3xl mx-auto rounded-2xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-amber-400 flex items-center gap-2">
                      <HelpCircle className="w-5 h-5" />
                      <span>SCB Central Intelligence Advisories</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Requesting a tactical lead deducts <strong className="text-rose-400">-10 PTS</strong> from your final case score.
                    </p>
                  </div>

                  <button
                    onClick={handleRequestHint}
                    disabled={revealedHintIds.length >= activeCase.hints.length}
                    className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold text-xs uppercase tracking-wider transition cursor-pointer shrink-0"
                  >
                    {revealedHintIds.length >= activeCase.hints.length
                      ? 'ALL ADVISORIES UNLOCKED'
                      : `DECRYPT LEAD (-10 PTS)`}
                  </button>
                </div>

                {revealedHintIds.length === 0 ? (
                  <div className="py-10 text-center space-y-2">
                    <Lock className="w-8 h-8 text-slate-600 mx-auto" />
                    <p className="text-sm text-slate-400">
                      No tactical advisories requested yet. Keep your score intact by solving through forensic deduction!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {activeCase.hints
                      .filter((h) => revealedHintIds.includes(h.hintId))
                      .map((hint, idx) => (
                        <div
                          key={hint.hintId}
                          className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/40 space-y-1"
                        >
                          <span className="text-[11px] font-mono uppercase text-amber-400 font-bold">
                            Tactical Lead #0{idx + 1} (-10 PTS)
                          </span>
                          <p className="text-sm text-amber-100 leading-relaxed">{hint.text}</p>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* VIEW 4: ACCUSATION & WARRANT EXECUTION                            */}
        {/* ================================================================= */}
        {view === 'accuse' && activeCase && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono text-rose-400 uppercase tracking-widest">
                  FINAL JUDICIAL ACTION • IRREVERSIBLE
                </span>
                <h2 className="text-3xl font-black text-white mt-1">
                  Execute Formal Arrest Warrant
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Select the primary perpetrator for <strong className="text-white">{activeCase.title}</strong>.
                </p>
              </div>
              <button
                onClick={() => setView('investigate')}
                className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300 cursor-pointer"
              >
                BACK TO CASE
              </button>
            </div>

            <div className="space-y-3">
              {activeCase.suspects.map((suspect) => {
                const selected = selectedSuspectId === suspect.suspectId;
                return (
                  <div
                    key={suspect.suspectId}
                    onClick={() => setSelectedSuspectId(suspect.suspectId)}
                    className={`p-5 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-4 ${
                      selected
                        ? 'border-rose-500 bg-rose-950/30 shadow-lg shadow-rose-950/40'
                        : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${suspect.badgeColor} flex items-center justify-center text-white font-black text-base shrink-0`}
                      >
                        {suspect.initials}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white">{suspect.name}</h4>
                        <p className="text-xs text-slate-400">{suspect.role}</p>
                        <p className="text-xs text-slate-500 mt-1">
                          Alibi: {suspect.alibi}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        selected ? 'border-rose-500 bg-rose-500' : 'border-slate-600'
                      }`}
                    >
                      {selected && <div className="w-2.5 h-2.5 rounded-full bg-white" />}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>
                Evidence Logged: {discoveredClueIds.length}/{activeCase.clues.length} (+
                {discoveredClueIds.length * 5} pts)
              </span>
              <span>
                Advisories Used: {revealedHintIds.length}/{activeCase.hints.length} (-
                {revealedHintIds.length * 10} pts)
              </span>
            </div>

            <button
              onClick={handleExecuteWarrant}
              disabled={!selectedSuspectId}
              className="w-full py-4 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-black text-sm tracking-widest uppercase shadow-xl transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Gavel className="w-5 h-5" />
              <span>CONFIRM & EXECUTE ARREST WARRANT</span>
            </button>
          </div>
        )}

        {/* ================================================================= */}
        {/* VIEW 5: VERDICT, SCORE BREAKDOWN & FULL CASE RECONSTRUCTION       */}
        {/* ================================================================= */}
        {view === 'results' && activeCase && caseResult && (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Verdict Banner */}
            <div
              className={`rounded-2xl border p-8 text-center space-y-4 shadow-2xl ${
                caseResult.isCorrect
                  ? 'bg-gradient-to-b from-emerald-950/60 to-slate-900 border-emerald-500/60'
                  : 'bg-gradient-to-b from-rose-950/60 to-slate-900 border-rose-500/60'
              }`}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-950/90 border border-current text-xs font-mono uppercase tracking-widest">
                {caseResult.isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-300">CASE CLOSED • CONVICTION SECURED</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-400" />
                    <span className="text-rose-300">CASE FAILED • WRONGFUL ARREST</span>
                  </>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                {caseResult.isCorrect
                  ? 'JUSTICE DELIVERED'
                  : 'THE REAL KILLER ESCAPED'}
              </h1>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <div className="px-5 py-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] font-mono text-slate-500 block">
                    FINAL CASE SCORE
                  </span>
                  <span className="text-2xl font-black text-amber-400">
                    {caseResult.finalScore} PTS
                  </span>
                </div>

                <div
                  className={`px-5 py-2.5 rounded-xl bg-slate-950 border ${caseResult.rank.border}`}
                >
                  <span className="text-[10px] font-mono text-slate-500 block">
                    TASKFORCE EVALUATION
                  </span>
                  <span className={`text-sm font-black font-mono ${caseResult.rank.color}`}>
                    {caseResult.rank.title}
                  </span>
                </div>
              </div>
            </div>

            {/* Score Calculation Audit */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[11px] font-mono text-slate-500 block">
                  VERDICT BONUS
                </span>
                <span className="text-xl font-bold text-white mt-1 block">
                  +{caseResult.baseBonus} PTS
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[11px] font-mono text-slate-500 block">
                  EVIDENCE ({caseResult.cluesFound}/{caseResult.totalClues})
                </span>
                <span className="text-xl font-bold text-emerald-400 mt-1 block">
                  +{caseResult.clueBonus} PTS
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[11px] font-mono text-slate-500 block">
                  ADVISORIES ({caseResult.hintsUsed})
                </span>
                <span className="text-xl font-bold text-rose-400 mt-1 block">
                  -{caseResult.hintPenalty} PTS
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[11px] font-mono text-slate-500 block">
                  DIFFICULTY TIER
                </span>
                <span className="text-xl font-bold text-amber-300 mt-1 block">
                  {activeCase.difficulty}
                </span>
              </div>
            </div>

            {/* Suspect Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-xs font-mono uppercase text-slate-500 font-bold">
                  Your Arrest Warrant Target
                </span>
                <h3 className="text-xl font-bold text-white">
                  {caseResult.accusedSuspect?.name}
                </h3>
                <p className="text-xs text-slate-400">{caseResult.accusedSuspect?.role}</p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 border border-emerald-500/40 space-y-2">
                <span className="text-xs font-mono uppercase text-emerald-400 font-bold">
                  Verified Perpetrator
                </span>
                <h3 className="text-xl font-bold text-emerald-300">
                  {caseResult.trueCulprit?.name}
                </h3>
                <p className="text-xs text-slate-400">{caseResult.trueCulprit?.role}</p>
              </div>
            </div>

            {/* Official Solution Reconstruction */}
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                <Clock className="w-5 h-5 text-amber-400" />
                <span>OFFICIAL FORENSIC TIMELINE & CASE RECONSTRUCTION</span>
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-line">
                {activeCase.solutionExplanation}
              </p>
            </div>

            {/* Action Footer */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setView('command')}
                className="flex-1 py-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm uppercase tracking-wider transition cursor-pointer"
              >
                SELECT NEXT CASE LEVEL
              </button>
              <button
                onClick={() => launchCase(activeCase)}
                className="px-6 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold text-sm uppercase tracking-wider transition cursor-pointer"
              >
                REPLAY THIS CASE
              </button>
            </div>
          </div>
        )}
      </main>

      {/* IMMERSIVE FOOTER */}
      <footer className="border-t border-slate-900 bg-[#05070e] px-6 py-4 text-center text-[11px] font-mono text-slate-600">
        SPECIAL CRIME BRANCH • TACTICAL CASE ARCHIVE SYSTEM • AUTHORIZED PERSONNEL ONLY
      </footer>
    </div>
  );
}