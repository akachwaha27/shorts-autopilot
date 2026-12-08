// ===== "The Only Secret Recording of Hitler's Normal Voice" : Halftone Dossier documentary, 1920x1080 =====
// Style: Halftone Dossier (two-ink print on old file paper: slate halftone + one muted red spot ink, typewriter
// type, stamps, redaction bars). Own drawing code, serious muted palette. Unattended run: no storyboard step.
(function () {
  const W0 = 1920, H0 = 1080, TAU = Math.PI * 2;
  const PH = [{"s":0.25,"e":6.36,"text":"For eleven minutes in 1942, Hitler didn't know he was being recorded.","words":[["for",0.25],["eleven",0.58],["minutes",1.25],["in",2.03],["1942",2.25],["hitler",2.69],["didnt",3.36],["know",3.91],["he",4.36],["was",4.58],["being",4.91],["recorded",5.47]]},{"s":6.6,"e":8.98,"text":"No crowd. No shouting. No script.","words":[["no",6.6],["crowd",6.79],["no",7.27],["shouting",7.46],["no",8.22],["script",8.41]]},{"s":9.18,"e":11.77,"text":"Just a man at a lunch table, talking.","words":[["just",9.18],["a",9.55],["man",9.64],["at",9.92],["a",10.1],["lunch",10.2],["table",10.66],["talking",11.12]]},{"s":12.76,"e":15.52,"text":"And it's the only tape like it we know of.","words":[["and",12.76],["its",13.03],["the",13.3],["only",13.56],["tape",13.92],["like",14.28],["it",14.63],["we",14.81],["know",14.99],["of",15.35]]},{"s":15.69,"e":18.04,"text":"The SS wanted it destroyed.","words":[["the",15.69],["ss",16.01],["wanted",16.23],["it",16.87],["destroyed",17.08]]},{"s":18.34,"e":21.63,"text":"Instead, it was sealed in a box for fifteen years.","words":[["instead",18.34],["it",18.93],["was",19.1],["sealed",19.35],["in",19.86],["a",20.03],["box",20.11],["for",20.37],["fifteen",20.62],["years",21.21]]},{"s":21.81,"e":23.86,"text":"Today, we open that box.","words":[["today",21.81],["we",22.38],["open",22.61],["that",23.06],["box",23.52]]},{"s":24.27,"e":29.83,"text":"How a Finnish radio engineer caught the most rehearsed voice of the century off script,","words":[["how",24.27],["a",24.5],["finnish",24.58],["radio",25.12],["engineer",25.5],["caught",26.12],["the",26.59],["most",26.82],["rehearsed",27.13],["voice",27.82],["of",28.21],["the",28.36],["century",28.59],["off",29.13],["script",29.37]]},{"s":30.34,"e":32.54,"text":"what Hitler actually admitted on that tape,","words":[["what",30.34],["hitler",30.58],["actually",30.95],["admitted",31.44],["on",31.93],["that",32.05],["tape",32.29]]},{"s":33.1,"e":36.83,"text":"and why the scariest thing about it is how normal it sounds.","words":[["and",33.1],["why",33.33],["the",33.57],["scariest",33.8],["thing",34.42],["about",34.81],["it",35.2],["is",35.35],["how",35.51],["normal",35.74],["it",36.21],["sounds",36.36]]},{"s":36.98,"e":39.5,"text":"Chapter one. The voice everyone knew.","words":[["chapter",36.98],["one",37.57],["the",37.82],["voice",38.07],["everyone",38.49],["knew",39.16]]},{"s":40.12,"e":42.78,"text":"You've heard Hitler's voice. Everyone has.","words":[["youve",40.12],["heard",40.52],["hitlers",40.93],["voice",41.49],["everyone",41.89],["has",42.54]]},{"s":42.97,"e":46.78,"text":"The shouting, the fist on the podium, the crowd roaring back.","words":[["the",42.97],["shouting",43.21],["the",43.84],["fist",44.08],["on",44.4],["the",44.56],["podium",44.8],["the",45.27],["crowd",45.51],["roaring",45.91],["back",46.47]]},{"s":47.13,"e":49.51,"text":"Hundreds of his speeches were recorded.","words":[["hundreds",47.13],["of",47.7],["his",47.85],["speeches",48.07],["were",48.64],["recorded",48.93]]},{"s":50.19,"e":53.68,"text":"Radio, newsreels, loudspeakers in town squares.","words":[["radio",50.19],["newsreels",50.64],["loudspeakers",51.44],["in",52.52],["town",52.7],["squares",53.06]]},{"s":53.86,"e":59.62,"text":"The Nazis even sold a cheap radio, the People's Receiver, so every home could tune in.","words":[["the",53.86],["nazis",54.12],["even",54.55],["sold",54.89],["a",55.24],["cheap",55.32],["radio",55.75],["the",56.18],["peoples",56.44],["receiver",57.04],["so",57.73],["every",57.9],["home",58.33],["could",58.67],["tune",59.1],["in",59.45]]},{"s":59.71,"e":61.93,"text":"But that voice was a performance.","words":[["but",59.71],["that",59.96],["voice",60.29],["was",60.7],["a",60.94],["performance",61.03]]},{"s":62.41,"e":64.58,"text":"He rehearsed his speeches carefully.","words":[["he",62.41],["rehearsed",62.55],["his",63.18],["speeches",63.39],["carefully",63.95]]},{"s":64.83,"e":69.54,"text":"His photographer took pictures of him practising poses and hand gestures,","words":[["his",64.83],["photographer",65.06],["took",65.97],["pictures",66.27],["of",66.88],["him",67.03],["practising",67.26],["poses",68.02],["and",68.4],["hand",68.63],["gestures",68.93]]},{"s":69.94,"e":72.2,"text":"so he could see which ones looked powerful.","words":[["so",69.94],["he",70.07],["could",70.2],["see",70.52],["which",70.71],["ones",71.03],["looked",71.29],["powerful",71.68]]},{"s":72.5,"e":76.86,"text":"He reportedly asked for those photos to be destroyed. They weren't.","words":[["he",72.5],["reportedly",72.66],["asked",73.47],["for",73.87],["those",74.11],["photos",74.52],["to",75.0],["be",75.16],["destroyed",75.32],["they",76.05],["werent",76.37]]},{"s":77.25,"e":79.32,"text":"Every public word was planned.","words":[["every",77.25],["public",77.66],["word",78.16],["was",78.49],["planned",78.74]]},{"s":79.47,"e":83.32,"text":"And his private moments? Nobody was allowed to record those.","words":[["and",79.47],["his",79.7],["private",79.94],["moments",80.49],["nobody",81.04],["was",81.51],["allowed",81.75],["to",82.3],["record",82.46],["those",82.93]]},{"s":83.49,"e":87.4,"text":"So for all those hours of tape, nobody really knew what he sounded like","words":[["so",83.49],["for",83.63],["all",83.84],["those",84.04],["hours",84.39],["of",84.73],["tape",84.87],["nobody",85.14],["really",85.55],["knew",85.96],["what",86.24],["he",86.51],["sounded",86.65],["like",87.13]]},{"s":87.69,"e":89.16,"text":"when he was just talking.","words":[["when",87.69],["he",87.99],["was",88.13],["just",88.35],["talking",88.65]]},{"s":89.99,"e":92.48,"text":"Until a birthday party in Finland.","words":[["until",89.99],["a",90.43],["birthday",90.52],["party",91.23],["in",91.68],["finland",91.86]]},{"s":93.18,"e":95.25,"text":"Chapter two. Why Finland?","words":[["chapter",93.18],["two",93.9],["why",94.21],["finland",94.52]]},{"s":95.88,"e":100.01,"text":"To get there, rewind to November 1939.","words":[["to",95.88],["get",96.16],["there",96.57],["rewind",97.26],["to",98.08],["november",98.36],["1939",99.46]]},{"s":100.39,"e":103.0,"text":"The Soviet Union attacks Finland.","words":[["the",100.39],["soviet",100.67],["union",101.23],["attacks",101.7],["finland",102.35]]},{"s":103.56,"e":109.96,"text":"Moscow says it needs a buffer to protect Leningrad, only about thirty kilometres from the border.","words":[["moscow",103.56],["says",104.04],["it",104.36],["needs",104.52],["a",104.92],["buffer",105.0],["to",105.48],["protect",105.64],["leningrad",106.2],["only",106.92],["about",107.24],["thirty",107.64],["kilometres",108.12],["from",108.92],["the",109.24],["border",109.48]]},{"s":110.51,"e":115.09,"text":"Finland, a country of under four million people, says no, and fights.","words":[["finland",110.51],["a",111.1],["country",111.19],["of",111.78],["under",111.95],["four",112.38],["million",112.71],["people",113.31],["says",113.82],["no",114.16],["and",114.33],["fights",114.58]]},{"s":115.5,"e":117.07,"text":"That's the Winter War.","words":[["thats",115.5],["the",115.96],["winter",116.24],["war",116.79]]},{"s":117.27,"e":120.75,"text":"The Finns hold out for more than three months in brutal cold,","words":[["the",117.27],["finns",117.48],["hold",117.83],["out",118.12],["for",118.33],["more",118.54],["than",118.83],["three",119.11],["months",119.47],["in",119.89],["brutal",120.04],["cold",120.46]]},{"s":121.23,"e":124.64,"text":"but in the peace deal they lose around a tenth of their land.","words":[["but",121.23],["in",121.44],["the",121.58],["peace",121.8],["deal",122.15],["they",122.44],["lose",122.72],["around",123.0],["a",123.43],["tenth",123.5],["of",123.86],["their",124.0],["land",124.35]]},{"s":124.99,"e":128.16,"text":"Including much of Karelia, and the city of Viipuri.","words":[["including",124.99],["much",125.69],["of",126.0],["karelia",126.15],["and",126.69],["the",126.92],["city",127.15],["of",127.46],["viipuri",127.62]]},{"s":128.36,"e":131.58,"text":"Now jump to June 1941.","words":[["now",128.36],["jump",128.93],["to",129.69],["june",130.06],["1941",130.82]]},{"s":132.19,"e":135.02,"text":"Germany invades the Soviet Union.","words":[["germany",132.19],["invades",132.9],["the",133.6],["soviet",133.91],["union",134.51]]},{"s":135.59,"e":139.33,"text":"Days later, Finland is at war with the Soviets again.","words":[["days",135.59],["later",135.95],["finland",136.39],["is",137.01],["at",137.19],["war",137.37],["with",137.64],["the",137.99],["soviets",138.26],["again",138.89]]},{"s":139.89,"e":143.04,"text":"Finland's stated aim? Win back the land it lost.","words":[["finlands",139.89],["stated",140.57],["aim",141.09],["win",141.34],["back",141.6],["the",141.94],["land",142.19],["it",142.53],["lost",142.7]]},{"s":143.56,"e":149.51,"text":"The Finns insist they're not Germany's ally, just fighting the same enemy at the same time.","words":[["the",143.56],["finns",143.81],["insist",144.22],["theyre",144.72],["not",145.22],["germanys",145.46],["ally",146.12],["just",146.46],["fighting",146.79],["the",147.45],["same",147.7],["enemy",148.03],["at",148.44],["the",148.6],["same",148.85],["time",149.18]]},{"s":149.7,"e":151.99,"text":"They call themselves co-belligerents.","words":[["they",149.7],["call",149.99],["themselves",150.27],["cobelligerents",150.99]]},{"s":152.07,"e":154.36,"text":"Which is a very diplomatic word.","words":[["which",152.07],["is",152.51],["a",152.69],["very",152.77],["diplomatic",153.13],["word",154.01]]},{"s":154.72,"e":159.73,"text":"Moscow saw it differently. To the Soviets, Finland was part of the invasion.","words":[["moscow",154.72],["saw",155.22],["it",155.46],["differently",155.63],["to",156.53],["the",156.69],["soviets",156.94],["finland",157.51],["was",158.09],["part",158.34],["of",158.66],["the",158.83],["invasion",159.08]]},{"s":159.93,"e":162.69,"text":"And leading Finland's army is this man.","words":[["and",159.93],["leading",160.19],["finlands",160.82],["army",161.53],["is",161.89],["this",162.06],["man",162.42]]},{"s":162.86,"e":165.36,"text":"Carl Gustaf Emil Mannerheim.","words":[["carl",162.86],["gustaf",163.28],["emil",163.9],["mannerheim",164.32]]},{"s":165.67,"e":170.38,"text":"A former general of the Russian Tsar, now Finland's commander-in-chief.","words":[["a",165.67],["former",165.75],["general",166.25],["of",166.83],["the",166.99],["russian",167.24],["tsar",167.82],["now",168.15],["finlands",168.4],["commanderinchief",169.06]]},{"s":170.91,"e":175.89,"text":"On the fourth of June 1942, he turns seventy-five.","words":[["on",170.91],["the",171.16],["fourth",171.55],["of",172.31],["june",172.57],["1942",173.08],["he",173.59],["turns",173.85],["seventyfive",174.48]]},{"s":176.45,"e":178.63,"text":"Finland makes him a Marshal.","words":[["finland",176.45],["makes",177.11],["him",177.59],["a",177.87],["marshal",177.97]]},{"s":178.75,"e":181.35,"text":"And the day before, a message arrives.","words":[["and",178.75],["the",179.01],["day",179.27],["before",179.53],["a",180.05],["message",180.14],["arrives",180.74]]},{"s":181.95,"e":184.36,"text":"Hitler is flying in for the party.","words":[["hitler",181.95],["is",182.48],["flying",182.66],["in",183.2],["for",183.38],["the",183.64],["party",183.91]]},{"s":185.29,"e":187.57,"text":"Officially, to say happy birthday.","words":[["officially",185.29],["to",186.1],["say",186.27],["happy",186.51],["birthday",186.92]]},{"s":187.76,"e":191.67,"text":"Really, historians say, to keep Finland firmly in the war.","words":[["really",187.76],["historians",188.27],["say",189.12],["to",189.38],["keep",189.55],["finland",189.89],["firmly",190.48],["in",190.99],["the",191.16],["war",191.41]]},{"s":192.04,"e":194.36,"text":"Chapter three. The microphone.","words":[["chapter",192.04],["three",192.69],["the",193.15],["microphone",193.43]]},{"s":194.64,"e":198.68,"text":"Mannerheim reportedly didn't want Hitler at his headquarters.","words":[["mannerheim",194.64],["reportedly",195.42],["didnt",196.2],["want",196.59],["hitler",196.9],["at",197.36],["his",197.52],["headquarters",197.75]]},{"s":198.86,"e":201.31,"text":"So the meeting happens near the town of Imatra,","words":[["so",198.86],["the",198.99],["meeting",199.18],["happens",199.63],["near",200.09],["the",200.34],["town",200.54],["of",200.79],["imatra",200.92]]},{"s":201.7,"e":205.37,"text":"on Mannerheim's private train, parked on a quiet siding.","words":[["on",201.7],["mannerheims",201.86],["private",202.76],["train",203.33],["parked",203.74],["on",204.23],["a",204.39],["quiet",204.47],["siding",204.88]]},{"s":205.55,"e":208.33,"text":"Hitler's plane lands at Immola airfield.","words":[["hitlers",205.55],["plane",206.14],["lands",206.56],["at",206.98],["immola",207.15],["airfield",207.66]]},{"s":208.97,"e":211.96,"text":"Finland's president, Risto Ryti, is there.","words":[["finlands",208.97],["president",209.69],["risto",210.51],["ryti",210.96],["is",211.32],["there",211.51]]},{"s":212.13,"e":215.99,"text":"So is Hitler's top commander, Field Marshal Wilhelm Keitel.","words":[["so",212.13],["is",212.29],["hitlers",212.45],["top",213.02],["commander",213.26],["field",213.98],["marshal",214.38],["wilhelm",214.95],["keitel",215.51]]},{"s":216.1,"e":220.45,"text":"And so is a sound engineer from Finland's national radio.","words":[["and",216.1],["so",216.38],["is",216.57],["a",216.76],["sound",216.85],["engineer",217.33],["from",218.08],["finlands",218.46],["national",219.22],["radio",219.98]]},{"s":221.1,"e":223.1,"text":"His name is Thor Damen.","words":[["his",221.1],["name",221.44],["is",221.88],["thor",222.1],["damen",222.54]]},{"s":223.32,"e":225.1,"text":"His job is simple.","words":[["his",223.32],["job",223.7],["is",224.08],["simple",224.34]]},{"s":225.3,"e":228.93,"text":"Record the birthday speeches for the radio, then pack up.","words":[["record",225.3],["the",225.77],["birthday",226.01],["speeches",226.64],["for",227.27],["the",227.51],["radio",227.74],["then",228.14],["pack",228.46],["up",228.77]]},{"s":229.53,"e":234.09,"text":"He places his microphone up on the luggage rack of the dining car.","words":[["he",229.53],["places",229.7],["his",230.22],["microphone",230.48],["up",231.34],["on",231.51],["the",231.68],["luggage",231.94],["rack",232.54],["of",232.88],["the",233.05],["dining",233.31],["car",233.83]]},{"s":234.7,"e":238.57,"text":"Hitler gives his congratulations. Mannerheim replies.","words":[["hitler",234.7],["gives",235.2],["his",235.62],["congratulations",235.88],["mannerheim",237.14],["replies",237.98]]},{"s":238.79,"e":240.06,"text":"Speeches done.","words":[["speeches",238.79],["done",239.63]]},{"s":240.95,"e":243.33,"text":"And Thor Damen doesn't switch it off.","words":[["and",240.95],["thor",241.19],["damen",241.52],["doesnt",241.93],["switch",242.43],["it",242.92],["off",243.09]]},{"s":243.55,"e":246.57,"text":"Recording private talk was strictly forbidden.","words":[["recording",243.55],["private",244.23],["talk",244.76],["was",245.06],["strictly",245.29],["forbidden",245.89]]},{"s":247.11,"e":249.16,"text":"Nobody gave him permission.","words":[["nobody",247.11],["gave",247.65],["him",248.0],["permission",248.27]]},{"s":249.46,"e":251.3,"text":"He just lets the tape run.","words":[["he",249.46],["just",249.64],["lets",250.01],["the",250.38],["tape",250.65],["run",251.02]]},{"s":251.78,"e":254.37,"text":"The coffee arrives. The guests relax.","words":[["the",251.78],["coffee",252.04],["arrives",252.55],["the",253.16],["guests",253.42],["relax",253.93]]},{"s":254.47,"e":256.21,"text":"And Hitler starts talking.","words":[["and",254.47],["hitler",254.71],["starts",255.18],["talking",255.66]]},{"s":256.44,"e":258.47,"text":"Chapter four. What Hitler said.","words":[["chapter",256.44],["four",257.01],["what",257.33],["hitler",257.66],["said",258.15]]},{"s":259.11,"e":261.15,"text":"Mostly, it's a monologue.","words":[["mostly",259.11],["its",259.75],["a",260.08],["monologue",260.18]]},{"s":261.47,"e":264.98,"text":"Mannerheim, Ryti and Keitel barely get a word in.","words":[["mannerheim",261.47],["ryti",262.37],["and",262.73],["keitel",263.0],["barely",263.54],["get",264.08],["a",264.35],["word",264.44],["in",264.8]]},{"s":265.13,"e":267.08,"text":"Which, honestly, tracks.","words":[["which",265.13],["honestly",265.64],["tracks",266.46]]},{"s":267.36,"e":269.73,"text":"The voice is the first surprise.","words":[["the",267.36],["voice",267.63],["is",268.09],["the",268.27],["first",268.54],["surprise",269.0]]},{"s":270.29,"e":272.42,"text":"It's low. Calm. A little hoarse.","words":[["its",270.29],["low",270.57],["calm",270.84],["a",271.22],["little",271.31],["hoarse",271.86]]},{"s":273.08,"e":277.2,"text":"He sounds like an older man explaining something over coffee.","words":[["he",273.08],["sounds",273.24],["like",273.73],["an",274.05],["older",274.21],["man",274.62],["explaining",274.86],["something",275.67],["over",276.39],["coffee",276.72]]},{"s":277.3,"e":280.37,"text":"Then comes the second surprise. What he admits.","words":[["then",277.3],["comes",277.62],["the",278.03],["second",278.27],["surprise",278.76],["what",279.4],["he",279.73],["admits",279.89]]},{"s":280.55,"e":285.51,"text":"He says the Soviet Union had more weapons than he ever imagined.","words":[["he",280.55],["says",280.74],["the",281.12],["soviet",281.41],["union",281.98],["had",282.46],["more",282.74],["weapons",283.13],["than",283.79],["he",284.17],["ever",284.36],["imagined",284.75]]},{"s":285.82,"e":290.78,"text":"In his words, if anyone had told him a state could line up thirty-five thousand tanks,","words":[["in",285.82],["his",285.97],["words",286.19],["if",286.55],["anyone",286.7],["had",287.14],["told",287.36],["him",287.65],["a",287.87],["state",287.94],["could",288.3],["line",288.67],["up",288.96],["thirtyfive",289.11],["thousand",289.84],["tanks",290.42]]},{"s":291.15,"e":293.03,"text":"he'd have said, you've gone mad.","words":[["hed",291.15],["have",291.4],["said",291.73],["youve",292.05],["gone",292.46],["mad",292.79]]},{"s":293.32,"e":297.79,"text":"He claims Germany has already destroyed thirty-four thousand of them.","words":[["he",293.32],["claims",293.48],["germany",293.94],["has",294.48],["already",294.71],["destroyed",295.25],["thirtyfour",295.94],["thousand",296.71],["of",297.33],["them",297.49]]},{"s":298.3,"e":304.65,"text":"Historians put the real Soviet total in 1941 nearer twenty-three thousand.","words":[["historians",298.3],["put",299.32],["the",299.63],["real",299.94],["soviet",300.34],["total",300.96],["in",301.47],["1941",301.68],["nearer",302.09],["twentythree",302.7],["thousand",303.83]]},{"s":305.16,"e":307.57,"text":"Still the biggest tank force on Earth.","words":[["still",305.16],["the",305.55],["biggest",305.78],["tank",306.33],["force",306.64],["on",307.02],["earth",307.18]]},{"s":308.06,"e":311.43,"text":"He complains that his army was built for good weather.","words":[["he",308.06],["complains",308.21],["that",308.9],["his",309.21],["army",309.44],["was",309.75],["built",309.98],["for",310.36],["good",310.59],["weather",310.9]]},{"s":311.69,"e":314.49,"text":"You cannot wage war in winter, he says.","words":[["you",311.69],["cannot",311.97],["wage",312.53],["war",312.9],["in",313.19],["winter",313.37],["he",313.93],["says",314.12]]},{"s":315.26,"e":318.99,"text":"About the war he started, which was now in its first winter.","words":[["about",315.26],["the",315.66],["war",315.9],["he",316.14],["started",316.29],["which",316.85],["was",317.25],["now",317.48],["in",317.72],["its",317.88],["first",318.12],["winter",318.51]]},{"s":319.36,"e":321.35,"text":"He grumbles about his ally Italy,","words":[["he",319.36],["grumbles",319.5],["about",320.09],["his",320.46],["ally",320.68],["italy",320.98]]},{"s":321.76,"e":326.79,"text":"whose defeats in Greece and North Africa had pulled German troops in to help.","words":[["whose",321.76],["defeats",322.16],["in",322.72],["greece",322.88],["and",323.36],["north",323.6],["africa",323.99],["had",324.47],["pulled",324.71],["german",325.19],["troops",325.67],["in",326.15],["to",326.31],["help",326.47]]},{"s":326.99,"e":329.33,"text":"And he insists he had no choice.","words":[["and",326.99],["he",327.27],["insists",327.46],["he",328.11],["had",328.3],["no",328.58],["choice",328.77]]},{"s":329.55,"e":335.79,"text":"That the Soviets were about to strike first, and had their eyes on the Romanian oil Germany needed.","words":[["that",329.55],["the",329.86],["soviets",330.1],["were",330.64],["about",330.95],["to",331.34],["strike",331.5],["first",331.97],["and",332.36],["had",332.59],["their",332.83],["eyes",333.22],["on",333.53],["the",333.68],["romanian",333.92],["oil",334.54],["germany",334.77],["needed",335.32]]},{"s":335.97,"e":339.17,"text":"That was his public excuse for the invasion, too.","words":[["that",335.97],["was",336.3],["his",336.55],["public",336.79],["excuse",337.28],["for",337.78],["the",338.02],["invasion",338.27],["too",338.93]]},{"s":339.4,"e":345.52,"text":"Most historians reject it. The attack was planned for months, as a war of conquest.","words":[["most",339.4],["historians",339.77],["reject",340.7],["it",341.25],["the",341.44],["attack",341.72],["was",342.27],["planned",342.55],["for",343.2],["months",343.48],["as",344.04],["a",344.22],["war",344.32],["of",344.6],["conquest",344.78]]},{"s":345.68,"e":350.3,"text":"So in private, he tells his hosts the same story he told the world.","words":[["so",345.68],["in",345.85],["private",346.03],["he",346.65],["tells",346.83],["his",347.28],["hosts",347.54],["the",347.99],["same",348.26],["story",348.61],["he",349.06],["told",349.23],["the",349.59],["world",349.86]]},{"s":350.76,"e":351.97,"text":"Just quieter.","words":[["just",350.76],["quieter",351.2]]},{"s":352.88,"e":355.62,"text":"And then someone looks up at the luggage rack.","words":[["and",352.88],["then",353.1],["someone",353.4],["looks",353.92],["up",354.29],["at",354.44],["the",354.58],["luggage",354.81],["rack",355.33]]},{"s":355.88,"e":357.61,"text":"Chapter five. Cut.","words":[["chapter",355.88],["five",356.74],["cut",357.24]]},{"s":357.83,"e":362.26,"text":"About eleven minutes in, Hitler's SS guards spot the microphone.","words":[["about",357.83],["eleven",358.25],["minutes",358.76],["in",359.36],["hitlers",359.53],["ss",360.13],["guards",360.3],["spot",360.81],["the",361.15],["microphone",361.4]]},{"s":362.47,"e":366.96,"text":"One of them catches Damen's eye, and draws a finger across his throat.","words":[["one",362.47],["of",362.71],["them",362.87],["catches",363.2],["damens",363.77],["eye",364.26],["and",364.51],["draws",364.75],["a",365.16],["finger",365.24],["across",365.74],["his",366.23],["throat",366.47]]},{"s":367.36,"e":368.59,"text":"Stop. Now.","words":[["stop",367.36],["now",368.06]]},{"s":368.84,"e":371.93,"text":"The recording ends in the middle of a sentence.","words":[["the",368.84],["recording",369.08],["ends",369.81],["in",370.14],["the",370.3],["middle",370.54],["of",371.03],["a",371.19],["sentence",371.28]]},{"s":372.38,"e":374.79,"text":"The SS want the tape destroyed.","words":[["the",372.38],["ss",372.67],["want",372.86],["the",373.24],["tape",373.53],["destroyed",373.92]]},{"s":375.06,"e":376.96,"text":"The Finns negotiate.","words":[["the",375.06],["finns",375.4],["negotiate",375.96]]},{"s":377.12,"e":380.08,"text":"And the deal is gloriously bureaucratic.","words":[["and",377.12],["the",377.38],["deal",377.64],["is",377.99],["gloriously",378.17],["bureaucratic",379.04]]},{"s":380.26,"e":382.37,"text":"The tape goes into a sealed container,","words":[["the",380.26],["tape",380.47],["goes",380.74],["into",381.01],["a",381.28],["sealed",381.35],["container",381.76]]},{"s":382.73,"e":385.53,"text":"with a promise that it will never be opened again.","words":[["with",382.73],["a",383.01],["promise",383.08],["that",383.57],["it",383.85],["will",383.99],["never",384.27],["be",384.62],["opened",384.76],["again",385.18]]},{"s":386.0,"e":390.99,"text":"It's handed to Kustaa Vilkuna, the head of Finland's State Censorship Office.","words":[["its",386.0],["handed",386.24],["to",386.72],["kustaa",386.88],["vilkuna",387.37],["the",387.93],["head",388.17],["of",388.49],["finlands",388.65],["state",389.3],["censorship",389.7],["office",390.51]]},{"s":391.66,"e":395.74,"text":"Basically, we promise we won't listen. Into the drawer it goes.","words":[["basically",391.66],["we",392.41],["promise",392.57],["we",393.16],["wont",393.32],["listen",393.66],["into",394.16],["the",394.49],["drawer",394.74],["it",395.24],["goes",395.41]]},{"s":396.39,"e":397.98,"text":"The war grinds on.","words":[["the",396.39],["war",396.73],["grinds",397.07],["on",397.75]]},{"s":398.28,"e":402.14,"text":"In 1944, Finland makes peace with the Soviets,","words":[["in",398.28],["1944",398.49],["finland",398.91],["makes",399.64],["peace",400.16],["with",400.68],["the",401.1],["soviets",401.41]]},{"s":402.55,"e":405.59,"text":"and then has to push German troops out of Lapland.","words":[["and",402.55],["then",402.78],["has",403.09],["to",403.31],["push",403.47],["german",403.77],["troops",404.22],["out",404.68],["of",404.91],["lapland",405.06]]},{"s":406.25,"e":409.81,"text":"Germany surrenders in May 1945.","words":[["germany",406.25],["surrenders",407.21],["in",408.58],["may",408.85],["1945",409.26]]},{"s":409.97,"e":412.02,"text":"And the box? It just sits there.","words":[["and",409.97],["the",410.23],["box",410.48],["it",410.74],["just",410.91],["sits",411.25],["there",411.6]]},{"s":412.29,"e":413.32,"text":"For years.","words":[["for",412.29],["years",412.67]]},{"s":414.12,"e":418.98,"text":"Then, in 1957, the box goes back to Finnish radio.","words":[["then",414.12],["in",414.63],["1957",414.89],["the",415.4],["box",415.78],["goes",416.17],["back",416.68],["to",417.19],["finnish",417.44],["radio",418.34]]},{"s":419.22,"e":422.1,"text":"A few years later, the world finally hears it.","words":[["a",419.22],["few",419.3],["years",419.54],["later",419.94],["the",420.34],["world",420.58],["finally",420.98],["hears",421.54],["it",421.94]]},{"s":422.59,"e":424.84,"text":"Chapter six. Real or fake?","words":[["chapter",422.59],["six",423.38],["real",423.72],["or",424.17],["fake",424.39]]},{"s":425.3,"e":427.12,"text":"Not everyone believed it.","words":[["not",425.3],["everyone",425.56],["believed",426.25],["it",426.95]]},{"s":427.42,"e":430.1,"text":"The voice was too soft. Too ordinary.","words":[["the",427.42],["voice",427.7],["was",428.16],["too",428.44],["soft",428.72],["too",429.09],["ordinary",429.36]]},{"s":430.37,"e":436.49,"text":"Even Rochus Misch, Hitler's former bodyguard, said it sounded like someone imitating him.","words":[["even",430.37],["rochus",430.7],["misch",431.2],["hitlers",431.62],["former",432.21],["bodyguard",432.71],["said",433.47],["it",433.8],["sounded",433.97],["like",434.56],["someone",434.89],["imitating",435.48],["him",436.24]]},{"s":436.63,"e":441.21,"text":"But voice specialists from Germany's federal police examined the tape.","words":[["but",436.63],["voice",436.86],["specialists",437.25],["from",438.1],["germanys",438.41],["federal",439.03],["police",439.58],["examined",440.04],["the",440.66],["tape",440.9]]},{"s":441.45,"e":443.96,"text":"Their verdict? Very obviously Hitler.","words":[["their",441.45],["verdict",441.85],["very",442.42],["obviously",442.74],["hitler",443.47]]},{"s":444.12,"e":448.28,"text":"Decades later, the Swiss actor Bruno Ganz studied it,","words":[["decades",444.12],["later",444.79],["the",445.28],["swiss",445.57],["actor",446.05],["bruno",446.54],["ganz",447.02],["studied",447.41],["it",448.08]]},{"s":448.35,"e":450.94,"text":"to play Hitler in the 2004 film Downfall.","words":[["to",448.35],["play",448.5],["hitler",448.82],["in",449.29],["the",449.45],["2004",449.68],["film",450.0],["downfall",450.31]]},{"s":451.51,"e":454.53,"text":"He wanted the real voice, not the stage one.","words":[["he",451.51],["wanted",451.68],["the",452.22],["real",452.48],["voice",452.84],["not",453.28],["the",453.55],["stage",453.82],["one",454.26]]},{"s":454.67,"e":457.41,"text":"So why does this one tape matter so much?","words":[["so",454.67],["why",454.84],["does",455.1],["this",455.44],["one",455.78],["tape",456.04],["matter",456.38],["so",456.89],["much",457.06]]},{"s":458.09,"e":461.26,"text":"Because it catches the man behind the performance.","words":[["because",458.09],["it",458.62],["catches",458.77],["the",459.3],["man",459.53],["behind",459.75],["the",460.21],["performance",460.43]]},{"s":461.87,"e":465.13,"text":"Not a figure on a newsreel, shouting at a crowd.","words":[["not",461.87],["a",462.13],["figure",462.22],["on",462.75],["a",462.93],["newsreel",463.02],["shouting",463.72],["at",464.43],["a",464.61],["crowd",464.69]]},{"s":465.7,"e":469.08,"text":"A man calmly explaining his war over coffee.","words":[["a",465.7],["man",465.8],["calmly",466.08],["explaining",466.64],["his",467.58],["war",467.86],["over",468.14],["coffee",468.52]]},{"s":469.28,"e":470.9,"text":"Blaming everyone else.","words":[["blaming",469.28],["everyone",469.88],["else",470.56]]},{"s":471.14,"e":473.34,"text":"Never once counting the cost.","words":[["never",471.14],["once",471.6],["counting",471.96],["the",472.7],["cost",472.97]]},{"s":474.32,"e":476.48,"text":"That's what makes it unsettling.","words":[["thats",474.32],["what",474.73],["makes",475.07],["it",475.48],["unsettling",475.65]]},{"s":476.97,"e":478.49,"text":"He sounds normal.","words":[["he",476.97],["sounds",477.19],["normal",477.84]]},{"s":478.63,"e":483.8,"text":"And we only know that because one radio engineer didn't switch off his microphone.","words":[["and",478.63],["we",478.86],["only",479.01],["know",479.32],["that",479.63],["because",479.94],["one",480.48],["radio",480.71],["engineer",481.1],["didnt",481.71],["switch",482.1],["off",482.56],["his",482.79],["microphone",483.02]]},{"s":484.34,"e":487.61,"text":"Want to see how that man got power in the first place?","words":[["want",484.34],["to",484.65],["see",484.81],["how",485.04],["that",485.27],["man",485.59],["got",485.82],["power",486.05],["in",486.44],["the",486.6],["first",486.83],["place",487.22]]},{"s":488.18,"e":492.11,"text":"Watch How Hitler Rose to Power in 14 Years, right here.","words":[["watch",488.18],["how",488.64],["hitler",488.91],["rose",489.46],["to",489.83],["power",490.01],["in",490.47],["14",490.65],["years",490.83],["right",491.29],["here",491.75]]},{"s":492.25,"e":497.7,"text":"And subscribe, because next time, we're telling another true story that sounds made up.","words":[["and",492.25],["subscribe",492.48],["because",493.18],["next",493.73],["time",494.04],["were",494.35],["telling",494.66],["another",495.21],["true",495.75],["story",496.06],["that",496.45],["sounds",496.77],["made",497.23],["up",497.54]]}];
  const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, '');
  const P = (i, w) => { const x = PH[i].words.find((q) => q[0] === norm(w)) || PH[i].words.find((q) => q[0].startsWith(norm(w))); if (!x) throw new Error('no word ' + w + ' in ' + i); return x[1]; };
  const PS = (i) => PH[i].s, PE = (i) => PH[i].e;
  const DURATION = +(PH[PH.length - 1].e + 1.2).toFixed(2);
  const C = {
    paper: '#e9e0c9', paperD: '#d9ceb3', paperL: '#f3ecda', ink: '#1f242d', slate: '#4a5c6f', slateL: '#8d9cab', slateD: '#33414f',
    sea: '#a7b5bd', earth: '#8a6c4c', earthL: '#b49a74', khaki: '#a6946b', red: '#a63a30', redD: '#7c2a22', mus: '#c29a48',
    skin: '#d7bc9c', skinD: '#b39272', snow: '#f1eee5', field: '#6a6f5d', dark: '#2a2e35', white: '#f7f2e5', wood: '#6e5038', woodD: '#4b3626',
  };
  const F = {
    head: (s) => `400 ${s}px "Archivo Black"`, mono: (s) => `500 ${s}px "IBM Plex Mono"`, hand: (s) => `400 ${s}px "Permanent Marker"`,
    serif: (s) => `700 ${s}px "Newsreader"`, serifR: (s) => `500 ${s}px "Newsreader"`, dm: (s) => `500 ${s}px "DM Mono"`,
  };
  try { [F.head(80), F.mono(40), F.hand(60), F.serif(60), F.serifR(40), F.dm(30)].forEach((f) => document.fonts.load(f, 'AaZz09?!·°')); } catch (e) {}
  const clamp = H.clamp, lerp = H.lerp, eio = H.ease.inOut, eo = H.ease.out, ein = H.ease.in, back = H.ease.back;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const NZ = H.makeNoise(11);
  let NOW = 0, BF = 0, DRY = false, EV = null;
  const ev = (type, t0, x) => { if (EV && NOW >= t0) EV.push([type, t0, x]); };
  const cacheM = {};
  const cache = (k, w, h, f) => { if (cacheM[k]) return cacheM[k]; const cv = H.layer(w, h); f(cv.getContext('2d'), cv); return (cacheM[k] = cv); };
  const fontsOK = () => { try { return document.fonts.check(F.head(40)) && document.fonts.check(F.mono(40)); } catch (e) { return true; } };

  // ---------- print materials ----------
  function halftone(c, x0, y0, w, h, step, ang, color, dens, k = 0.7) {
    if (DRY) return;
    c.save(); c.fillStyle = color; c.beginPath();
    const ca = Math.cos(ang), sa = Math.sin(ang), cx = x0 + w / 2, cy = y0 + h / 2, R = Math.hypot(w, h) / 2 + step;
    for (let v = -R; v <= R; v += step) for (let u = -R; u <= R; u += step) {
      const x = cx + u * ca - v * sa, y = cy + u * sa + v * ca;
      if (x < x0 - step || x > x0 + w + step || y < y0 - step || y > y0 + h + step) continue;
      const d = dens(x, y); if (d <= 0.04) continue;
      const r = Math.min(d, 1.08) * step * k; c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU);
    }
    c.fill(); c.restore();
  }
  const radial = (cx, cy, r0, r1, a = 1) => (x, y) => a * (1 - clamp((Math.hypot(x - cx, y - cy) - r0) / (r1 - r0)));
  const linY = (ya, yb, a = 1, b = 0) => (x, y) => lerp(a, b, clamp((y - ya) / (yb - ya)));
  const linX = (xa, xb, a = 1, b = 0) => (x, y) => lerp(a, b, clamp((x - xa) / (xb - xa)));
  const PAPER = () => cache('paper', W0, H0, (c) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, W0, H0);
    const g = c.getImageData(0, 0, W0, H0), d = g.data, r = H.rng(5);
    for (let y = 0; y < H0; y++) for (let x = 0; x < W0; x++) {
      const i = (y * W0 + x) * 4, f = NZ.n2(x * 0.004, y * 0.06) * 10 + NZ.n2(x * 0.02, y * 0.02) * 6, n = (r() - 0.5) * 14;
      const v = 246 + f + n; d[i] = Math.min(255, v + 3); d[i + 1] = Math.min(255, v); d[i + 2] = Math.min(255, v - 6); d[i + 3] = 255;
    }
    c.putImageData(g, 0, 0);
    const vg = c.createRadialGradient(W0 / 2, H0 / 2, 520, W0 / 2, H0 / 2, 1180); vg.addColorStop(0, 'rgba(120,96,64,0)'); vg.addColorStop(1, 'rgba(110,86,58,0.38)'); c.fillStyle = vg; c.fillRect(0, 0, W0, H0);
    // a fold crease and a coffee ring, like an old file
    const fg = c.createLinearGradient(0, 520, 0, 560); fg.addColorStop(0, 'rgba(110,90,70,0)'); fg.addColorStop(0.5, 'rgba(110,90,70,0.10)'); fg.addColorStop(0.56, 'rgba(255,255,255,0.12)'); fg.addColorStop(1, 'rgba(110,90,70,0)'); c.fillStyle = fg; c.fillRect(0, 520, W0, 40);
    c.strokeStyle = 'rgba(120,80,40,0.07)'; c.lineWidth = 9; c.beginPath(); c.arc(1730, 930, 88, 0.3, 5.6); c.stroke();
  });
  function grain(c, t) {
    const r = H.rng(900 + Math.floor(t * 2));
    c.save(); c.fillStyle = 'rgba(250,245,230,0.7)';
    for (let i = 0; i < 260; i++) { const s = r.range(1, 3); c.fillRect(r() * W0, r() * H0, s, s); }
    c.fillStyle = 'rgba(31,36,45,0.35)';
    for (let i = 0; i < 90; i++) { const s = r.range(1, 2.2); c.fillRect(r() * W0, r() * H0, s, s); }
    c.restore();
  }
  // background: paper + a big halftone wash (cached per variant)
  function bg(c, key, col = C.slate, kind = 'radial', a = 0.55) {
    const L = cache('bg' + key + col + kind + a, W0, H0, (k) => {
      k.fillStyle = C.paper; k.fillRect(0, 0, W0, H0);
      const save = DRY; DRY = false;
      const dens = kind === 'radial' ? radial(W0 / 2, H0 / 2, 380, 1150, a) : kind === 'top' ? linY(0, H0 * 0.9, a, 0.02) : kind === 'bottom' ? linY(H0 * 0.25, H0, 0.02, a) : kind === 'left' ? linX(0, W0 * 0.85, a, 0.02) : kind === 'right' ? linX(W0 * 0.15, W0, 0.02, a) : () => a;
      halftone(k, 0, 0, W0, H0, 15, 0.26, col, dens, 0.62);
      DRY = save;
    });
    c.drawImage(L, 0, 0);
  }
  function darkbg(c, key, col = C.dark) {
    const L = cache('dk' + key + col, W0, H0, (k) => {
      k.fillStyle = col; k.fillRect(0, 0, W0, H0); const save = DRY; DRY = false;
      halftone(k, 0, 0, W0, H0, 14, 0.26, 'rgba(233,224,201,0.10)', radial(W0 / 2, H0 * 0.45, 100, 1000, 1), 0.7); DRY = save;
    });
    c.drawImage(L, 0, 0);
  }

  // ---------- boiling ink shapes ----------
  const jit = (x, y, k, amp = 2.2) => { const r = H.rng(((x * 73856093) ^ (y * 19349663) ^ (k * 83492791) ^ (BF * 2654435761)) >>> 0); return [x + (r() - 0.5) * 2 * amp, y + (r() - 0.5) * 2 * amp]; };
  const boil = (pts, k, amp) => pts.map((p, i) => jit(Math.round(p[0]), Math.round(p[1]), k + i, amp));
  function smoothClosed(c, pts) {
    const n = pts.length; c.moveTo((pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2);
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
    c.closePath();
  }
  function smoothOpen(c, pts) {
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
    const l = pts[pts.length - 1]; c.lineTo(l[0], l[1]);
  }
  const ell = (cx, cy, rx, ry, n = 22, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + (i / n) * TAU; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
  const rectP = (x, y, w, h) => [[x, y], [x + w / 2, y], [x + w, y], [x + w, y + h / 2], [x + w, y + h], [x + w / 2, y + h], [x, y + h], [x, y + h / 2]];
  // blob: smooth closed shape, fill, optional halftone shade (in local coords), ink outline
  function blob(c, pts, fill, k, o = {}) {
    const q = o.noBoil ? pts : boil(pts, k, o.amp ?? 1.8);
    c.beginPath(); smoothClosed(c, q);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (o.ht && !DRY) { c.save(); c.clip(); o.ht(c); c.restore(); c.beginPath(); smoothClosed(c, q); }
    if (o.lw !== 0) { c.lineWidth = o.lw || 5; c.lineJoin = 'round'; c.strokeStyle = o.stroke || C.ink; c.stroke(); }
  }
  function poly(c, pts, fill, k, o = {}) { // straight-edged shape
    const q = o.noBoil ? pts : boil(pts, k, o.amp ?? 1.4);
    c.beginPath(); q.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (o.ht && !DRY) { c.save(); c.clip(); o.ht(c); c.restore(); c.beginPath(); q.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); }
    if (o.lw !== 0) { c.lineWidth = o.lw || 5; c.lineJoin = 'round'; c.strokeStyle = o.stroke || C.ink; c.stroke(); }
  }
  function line(c, pts, lw, col, k, o = {}) {
    const q = o.noBoil ? pts : boil(pts, k, o.amp ?? 1.5);
    c.beginPath(); smoothOpen(c, q); c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = col; c.stroke();
  }
  // shade helper: halftone darkening toward a side of a box (local coords)
  const shade = (x, y, w, h, col = C.ink, side = 'left', a = 0.55, step = 9) => (c) => {
    const d = side === 'left' ? linX(x, x + w, a, 0) : side === 'right' ? linX(x, x + w, 0, a) : side === 'top' ? linY(y, y + h, a, 0) : side === 'bottom' ? linY(y, y + h, 0, a) : radial(x + w / 2, y + h / 2, 0, Math.max(w, h) * 0.7, a);
    halftone(c, x, y, w, h, step, 0.26, col, d, 0.68);
  };

  // ---------- type ----------
  function txt(c, s, x, y, size, o = {}) {
    const f = o.f || F.head; c.save(); c.font = f(size);
    if (o.ls) c.letterSpacing = o.ls + 'px';
    let w = c.measureText(s).width;
    if (o.maxW && w > o.maxW) { size *= o.maxW / w; c.font = f(size); if (o.ls) c.letterSpacing = (o.ls * o.maxW / w) + 'px'; w = c.measureText(s).width; }
    c.textAlign = o.al || 'center'; c.textBaseline = o.base || 'middle';
    if (o.rot) { c.translate(x, y); c.rotate(o.rot); x = 0; y = 0; }
    if (o.a != null) c.globalAlpha *= o.a;
    if (o.st) { c.lineWidth = o.sw || size * 0.18; c.lineJoin = 'round'; c.strokeStyle = o.st; c.strokeText(s, x, y); }
    if (o.mis) { c.fillStyle = o.mis === true ? C.red : o.mis; c.fillText(s, x + size * 0.045, y + size * 0.035); }
    c.fillStyle = o.c || C.ink; c.fillText(s, x, y);
    c.restore(); return w;
  }
  const tw = (c, s, size, f = F.head) => { c.save(); c.font = f(size); const w = c.measureText(s).width; c.restore(); return w; };
  // typewriter reveal; returns chars shown
  function typeText(c, s, x, y, size, t0, o = {}) {
    if (NOW < t0) return 0;
    const rate = o.rate || 0.045, n = Math.min(s.length, Math.floor((NOW - t0) / rate) + 1);
    ev('type', t0, s.length * rate);
    const shown = s.slice(0, n), done = n >= s.length;
    c.save(); c.font = (o.f || F.mono)(size); c.textAlign = 'left'; c.textBaseline = 'middle';
    let xx = x; if (o.al === 'center') xx = x - c.measureText(s).width / 2;
    c.fillStyle = o.c || C.ink; c.fillText(shown, xx, y);
    if (!done || (o.cursor && Math.floor(NOW * 2.2) % 2 === 0)) { const cw = c.measureText(shown).width; c.fillStyle = o.cc || C.red; c.fillRect(xx + cw + 3, y - size * 0.42, size * 0.5, size * 0.84); }
    c.restore(); return n;
  }
  // rubber stamp that slams in at t0
  function stamp(c, s, x, y, size, t0, o = {}) {
    if (NOW < t0) return;
    ev('stamp', t0);
    const u = NOW - t0, sc = u < 0.1 ? lerp(1.9, 1, eo(u / 0.1)) : 1, al = u < 0.1 ? u / 0.1 : 1;
    const col = o.c || C.red, f = o.f || F.head;
    c.save(); c.translate(x, y); c.rotate(o.rot ?? -0.1); c.scale(sc, sc); c.globalAlpha *= al * (o.a ?? 0.92);
    c.font = f(size); if (o.ls !== 0) c.letterSpacing = (o.ls ?? size * 0.08) + 'px';
    let w = c.measureText(s).width; if (o.maxW && w > o.maxW) { const k = o.maxW / w; c.scale(k, k); }
    const bw = w + size * 0.9, bh = size * 1.45;
    c.strokeStyle = col; c.lineWidth = size * 0.11; c.strokeRect(-bw / 2, -bh / 2, bw, bh);
    if (o.double !== false) { c.lineWidth = size * 0.04; c.strokeRect(-bw / 2 + size * 0.17, -bh / 2 + size * 0.17, bw - size * 0.34, bh - size * 0.34); }
    c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 0, size * 0.04);
    if (!DRY) { // worn ink: knock out specks
      c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; const r = H.rng(hashS(s) + (t0 * 100 | 0));
      for (let i = 0; i < 140; i++) { const rr = r.range(0.8, size * 0.05); c.beginPath(); c.arc(r.range(-bw / 2, bw / 2), r.range(-bh / 2, bh / 2), rr, 0, TAU); c.fill(); }
    }
    c.restore();
  }
  function hashS(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  // redaction bar growing from the left at t0 (or shrinking away if o.lift)
  function redact(c, x, y, w, h, t0, o = {}) {
    let p = seg(NOW, t0, t0 + (o.d || 0.35)); if (o.lift != null) p *= 1 - seg(NOW, o.lift, o.lift + 0.35);
    if (p <= 0) return; if (NOW - t0 < 0.05) ev('pen', t0);
    const r = H.rng(hashS('rd' + x + y));
    c.save(); c.fillStyle = o.c || C.ink; c.beginPath(); c.moveTo(x, y + r.range(-3, 3));
    const ww = w * eo(p); for (let i = 1; i <= 8; i++) c.lineTo(x + ww * i / 8, y + r.range(-3, 3));
    for (let i = 8; i >= 0; i--) c.lineTo(x + ww * i / 8, y + h + r.range(-3, 3)); c.closePath(); c.fill(); c.restore();
  }
  // marker underline / circle / cross (grease pencil)
  function marker(c, kind, x, y, w, h, t0, o = {}) {
    const p = seg(NOW, t0, t0 + (o.d || 0.45)); if (p <= 0) return; if (NOW - t0 < 0.05) ev('pen', t0);
    const col = o.c || C.red, lw = o.lw || 9, k = hashS(kind + x + y);
    c.save(); c.globalAlpha *= 0.9;
    if (kind === 'under') line(c, [[x, y], [x + w * 0.5 * p, y + 4], [x + w * p, y - 2]], lw, col, k, { amp: 1.2 });
    else if (kind === 'circle') { const pts = []; const n = Math.max(2, Math.floor(40 * p)); for (let i = 0; i <= n; i++) { const a = -2.2 + (i / 40) * TAU * 1.08; pts.push([x + Math.cos(a) * w * (1 + 0.04 * Math.sin(i)), y + Math.sin(a) * h]); } line(c, pts, lw, col, k, { amp: 1.2 }); }
    else if (kind === 'cross') { const p1 = clamp(p * 2), p2 = clamp(p * 2 - 1); line(c, [[x - w, y - h], [x - w + 2 * w * p1, y - h + 2 * h * p1]], lw, col, k); if (p2 > 0) line(c, [[x + w, y - h], [x + w - 2 * w * p2, y - h + 2 * h * p2]], lw, col, k + 1); }
    else if (kind === 'strike') line(c, [[x, y], [x + w * p, y - h * p]], lw, col, k);
    else if (kind === 'check') { const p1 = clamp(p * 2), p2 = clamp(p * 2 - 1); line(c, [[x, y], [x + w * 0.35 * p1, y + h * p1]], lw, col, k); if (p2 > 0) line(c, [[x + w * 0.35, y + h], [x + w * 0.35 + w * 0.65 * p2, y + h - h * 2 * p2]], lw, col, k + 1); }
    c.restore();
  }
  // a typed index card / label pinned on screen
  function card(c, x, y, w, h, rot, k, o = {}) {
    c.save(); c.translate(x, y); c.rotate(rot);
    c.fillStyle = 'rgba(31,36,45,0.18)'; c.fillRect(-w / 2 + 10, -h / 2 + 12, w, h);
    poly(c, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], o.fill || C.paperL, k, { lw: 3, ht: o.ht === false ? null : shade(-w / 2, -h / 2, w, h, C.earthL, 'bottom', 0.25, 8) });
    if (o.lines) { c.strokeStyle = 'rgba(74,92,111,0.28)'; c.lineWidth = 2; for (let yy = -h / 2 + 70; yy < h / 2 - 10; yy += 44) { c.beginPath(); c.moveTo(-w / 2 + 16, yy); c.lineTo(w / 2 - 16, yy); c.stroke(); } c.strokeStyle = 'rgba(166,58,48,0.35)'; c.beginPath(); c.moveTo(-w / 2 + 16, -h / 2 + 52); c.lineTo(w / 2 - 16, -h / 2 + 52); c.stroke(); }
    if (o.clip !== false) { c.fillStyle = '#8b8f94'; c.fillRect(-18, -h / 2 - 22, 36, 50); c.strokeStyle = C.ink; c.lineWidth = 3; c.strokeRect(-18, -h / 2 - 22, 36, 50); }
    if (o.draw) o.draw(c);
    c.restore();
  }
  // pop-in scale for an element appearing at t0
  const popS = (t0, d = 0.3) => { const u = seg(NOW, t0, t0 + d); if (NOW >= t0 && NOW - t0 < 0.05) ev('pop', t0); return u <= 0 ? 0 : back(u); };
  const fadeIn = (t0, d = 0.3) => eo(seg(NOW, t0, t0 + d));
  function withS(c, x, y, s, f) { if (s <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); f(c); c.restore(); }


  // ---------- people (busts, drawn facing right; face -1 mirrors) ----------
  // origin = bottom centre of the bust; at s=1 the bust is ~600 px tall (head top ~ -610)
  const PEOPLE = {
    hitler: { coat: '#6e6650', coatD: '#4c4636', shirt: '#857b5e', tie: '#3b3529', hair: '#2b2622', style: 'fringe', mous: 'brush', skin: '#d8bd9e', seed: 1 },
    mann: { coat: '#66737f', coatD: '#46515c', tabs: C.mus, hair: '#d9d5cc', style: 'short', mous: 'thin', skin: '#dcc3a8', seed: 2, tall: 1.06, lines: 1 },
    keitel: { coat: '#6a6f5d', coatD: '#4b4f42', tabs: '#c9c3b0', hair: '#9b968d', style: 'short', cap: '#5c6152', skin: '#d6b99a', seed: 3 },
    ryti: { coat: '#363b46', coatD: '#22262e', shirt: '#ece6d6', tie: '#5b3a33', hair: '#9b9488', style: 'bald', glasses: 1, skin: '#dcc2a6', seed: 4 },
    damen: { coat: '#7c6a54', coatD: '#574a3a', shirt: '#dcd4bf', tie: '#40546a', hair: '#4a3b2b', style: 'slick', phones: 1, skin: '#dcbf9f', seed: 5, young: 1 },
    ss: { coat: '#2a2d33', coatD: '#16181c', tabs: '#3b3f46', hair: '#3a332b', style: 'short', cap: '#22252a', skin: '#d4b796', seed: 6 },
    misch: { coat: '#6c705f', coatD: '#4c4f43', tabs: '#8b8e80', hair: '#6a5f52', style: 'short', cap: '#5a5e50', skin: '#d8bb9b', seed: 7, young: 1 },
    ganz: { coat: '#4f5359', coatD: '#34373c', shirt: '#cfc9bb', hair: '#e3ded3', style: 'swept', skin: '#dcc1a5', seed: 8, scarf: '#8a3a32', lines: 1 },
    vilkuna: { coat: '#3f3a34', coatD: '#29251f', shirt: '#ece6d6', tie: '#2f3d4c', hair: '#3a3029', style: 'slick', glasses: 1, skin: '#dbbf9f', seed: 9 },
    finn: { coat: '#7d8370', coatD: '#5a5f50', tabs: '#9da08f', hair: '#8a6a44', style: 'short', cap: '#6f7462', skin: '#dbbd9b', seed: 10, young: 1 },
  };
  const blinkAt = (seed) => { const per = 2.6 + (seed % 5) * 0.35, ph = (NOW + seed * 0.77) % per; return ph < 0.13 ? 1 - Math.abs(ph - 0.065) / 0.065 : 0; };
  function person(c, who, x, y, s, o = {}) {
    const D = PEOPLE[who], sd = D.seed, k = sd * 100, face = o.face || 1;
    const br = 1 + 0.012 * Math.sin(NOW * 1.9 + sd), bob = Math.sin(NOW * 1.25 + sd * 2) * 3.2 + (o.nod ? Math.sin(NOW * 6) * 4 * o.nod : 0);
    c.save(); c.translate(x, y); c.scale(s * face, s * (D.tall || 1)); c.globalAlpha *= o.a ?? 1;
    const sil = o.sil; // silhouette mode: all ink
    const coat = sil ? sil : D.coat, coatD = sil ? sil : D.coatD;
    // torso
    c.save(); c.scale(br, 1 / br * 1.0);
    blob(c, [[-250, 0], [-246, -150], [-218, -255], [-140, -300], [-62, -322], [62, -322], [140, -300], [218, -255], [246, -150], [250, 0]], coat, k, { ht: sil ? null : shade(-250, -330, 500, 330, coatD, 'left', 0.7, 10), lw: 6 });
    if (!sil) {
      if (D.shirt) { // suit: shirt V + tie + lapels
        poly(c, [[-62, -322], [62, -322], [0, -170]], D.shirt, k + 1, { lw: 4 });
        if (D.tie) poly(c, [[-14, -305], [14, -305], [22, -200], [0, -168], [-22, -200]], D.tie, k + 2, { lw: 3 });
        line(c, [[-62, -322], [-96, -230], [-10, -150]], 5, C.ink, k + 3); line(c, [[62, -322], [96, -230], [10, -150]], 5, C.ink, k + 4);
      } else { // uniform: closed collar, tabs, buttons, pocket flaps
        poly(c, [[-66, -322], [66, -322], [58, -282], [-58, -282]], D.coatD, k + 1, { lw: 4 });
        if (D.tabs) { poly(c, [[-60, -316], [-24, -316], [-24, -290], [-60, -290]], D.tabs, k + 2, { lw: 3 }); poly(c, [[24, -316], [60, -316], [60, -290], [24, -290]], D.tabs, k + 3, { lw: 3 }); }
        line(c, [[0, -282], [0, 0]], 4, 'rgba(31,36,45,0.75)', k + 4);
        for (let i = 0; i < 4; i++) { c.fillStyle = sd === 2 ? C.mus : '#2c2e31'; c.beginPath(); c.arc(16, -250 + i * 62, 7, 0, TAU); c.fill(); }
        poly(c, [[-180, -200], [-80, -200], [-82, -168], [-178, -168]], null, k + 5, { lw: 4 }); poly(c, [[80, -200], [180, -200], [178, -168], [82, -168]], null, k + 6, { lw: 4 });
        if (sd === 2) { line(c, [[-230, -250], [-140, -290]], 8, C.mus, k + 7); line(c, [[230, -250], [140, -290]], 8, C.mus, k + 8); }
      }
      if (D.scarf) blob(c, [[-80, -330], [80, -330], [70, -270], [20, -240], [30, -120], [-10, -120], [-20, -250], [-80, -280]], D.scarf, k + 9, { lw: 4, ht: shade(-80, -330, 160, 210, C.ink, 'left', 0.4, 8) });
    }
    c.restore();
    // neck + head
    const hx = 8 + (o.lean || 0) * 30, hy = -455 + bob, tilt = (o.tilt || 0) + Math.sin(NOW * 0.9 + sd) * 0.02;
    poly(c, [[-48, -300], [52, -300], [46, -400], [-40, -400]], sil || D.skin, k + 10, { lw: 5, ht: sil ? null : shade(-48, -400, 100, 100, D.skin === undefined ? C.ink : C.skinD, 'top', 0.8, 8) });
    c.save(); c.translate(hx, hy); c.rotate(tilt);
    const skin = sil || D.skin;
    // ear (back side)
    blob(c, ell(-62, 6, 18, 28, 12), skin, k + 11, { lw: 4 });
    // head
    blob(c, [[-88, -40], [-80, -100], [-40, -132], [20, -138], [70, -112], [92, -60], [98, -10], [110, 18], [96, 30], [96, 62], [78, 100], [40, 128], [-10, 126], [-56, 96], [-84, 46]], skin, k + 12, { lw: 5, ht: sil ? null : shade(-90, -140, 200, 270, C.skinD, 'left', 0.9, 8) });
    if (!sil) {
      if (D.lines) { line(c, [[30, 70], [52, 92]], 2.5, 'rgba(31,36,45,0.5)', k + 13); line(c, [[10, -70], [60, -74]], 2.5, 'rgba(31,36,45,0.35)', k + 14); }
      // eyes + brows
      const bl = o.closed ? 1 : blinkAt(sd), ey = -6, look = o.look || 0;
      [[22, 0.85], [72, 1]].forEach(([ex, sz], i) => {
        c.fillStyle = C.ink; c.beginPath(); c.ellipse(ex + look * 5, ey, 7 * sz, Math.max(1.2, 9 * sz * (1 - bl)), 0, 0, TAU); c.fill();
        const by = ey - 26 + (o.brow || 0) * (i ? -1 : 1) * 4;
        line(c, [[ex - 20, by + (o.stern ? -4 : 2)], [ex + 18, by + (o.stern ? 4 : -2)]], 6, D.hair && D.style !== 'bald' ? D.hair : '#7a7064', k + 15 + i);
      });
      if (D.glasses) { c.strokeStyle = C.ink; c.lineWidth = 4; c.beginPath(); c.arc(22, -4, 20, 0, TAU); c.moveTo(94, -4); c.arc(74, -4, 20, 0, TAU); c.moveTo(42, -6); c.lineTo(54, -6); c.moveTo(2, -6); c.lineTo(-56, -2); c.stroke(); }
      // nose
      line(c, [[96, -12], [114, 22], [94, 32]], 5, C.ink, k + 17);
      // mouth
      const tk = o.talk ? o.talk * (0.35 + 0.65 * Math.max(0, NZ.n2(NOW * 7 + sd, 3.1) + 0.45)) : 0, mx = 62, my = 74;
      if (tk > 0.08) { c.fillStyle = '#3a2420'; c.beginPath(); c.ellipse(mx, my + 4, 18, 4 + 13 * tk, 0, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 4; c.stroke(); }
      else line(c, [[mx - 20, my + (o.frown ? 4 : 0)], [mx + 16, my + (o.frown ? 4 : -2)]], 5, C.ink, k + 18);
      if (D.mous === 'brush') poly(c, [[50, 52], [84, 50], [86, 64], [50, 66]], '#2b2622', k + 19, { lw: 2 });
      if (D.mous === 'thin') line(c, [[44, 58], [66, 54], [90, 58]], 6, '#bdb6aa', k + 19);
    }
    // hair / cap
    const hc = sil || D.hair;
    if (D.cap && !o.nocap) {
      blob(c, [[-100, -80], [-96, -140], [-40, -176], [60, -178], [126, -150], [132, -96], [40, -82]], sil || D.cap, k + 20, { lw: 5, ht: sil ? null : shade(-100, -180, 240, 100, C.ink, 'left', 0.6, 8) });
      poly(c, [[-92, -96], [128, -98], [126, -72], [-88, -70]], sil || '#2a2c2f', k + 21, { lw: 4 });
      blob(c, [[40, -78], [150, -76], [168, -60], [60, -58]], sil || '#1d1f22', k + 22, { lw: 4 });
      if (!sil) { c.fillStyle = '#b7b2a3'; c.beginPath(); c.arc(28, -128, 12, 0, TAU); c.fill(); }
    } else if (D.style === 'fringe') {
      blob(c, [[-90, -30], [-96, -90], [-60, -134], [0, -146], [60, -132], [94, -96], [100, -64], [60, -76], [38, -50], [44, -86], [10, -96], [-30, -80], [-60, -40]], hc, k + 20, { lw: 4 });
    } else if (D.style === 'short') {
      blob(c, [[-88, -30], [-94, -92], [-56, -136], [10, -146], [70, -126], [96, -84], [70, -98], [10, -110], [-50, -96], [-70, -40]], hc, k + 20, { lw: 4 });
    } else if (D.style === 'slick') {
      blob(c, [[-88, -24], [-96, -96], [-50, -140], [20, -148], [80, -124], [98, -80], [60, -104], [0, -112], [-56, -88], [-72, -30]], hc, k + 20, { lw: 4 });
      line(c, [[-60, -110], [40, -128]], 3, 'rgba(255,255,255,0.25)', k + 23);
    } else if (D.style === 'bald') {
      blob(c, [[-90, -10], [-88, -60], [-70, -66], [-68, -14]], hc, k + 20, { lw: 3 });
    } else if (D.style === 'swept') {
      blob(c, [[-92, -20], [-100, -96], [-60, -146], [10, -156], [80, -138], [106, -90], [70, -110], [20, -112], [-40, -100], [-70, -40]], hc, k + 20, { lw: 4 });
    }
    if (D.phones && !sil) {
      line(c, [[-72, 0], [-96, -100], [-20, -168], [70, -150]], 12, '#2c2f33', k + 24);
      blob(c, ell(-66, 8, 30, 38, 14), '#2c2f33', k + 25, { lw: 4 });
    }
    c.restore();
    // arm
    if (o.arm) drawArm(c, D, o.arm, sil, k + 30);
    c.restore();
  }
  // arm: from near shoulder to hand target (local bust coords)
  function drawArm(c, D, A, sil, k) {
    const sh = [150, -250], hand = A.to, mid = [lerp(sh[0], hand[0], 0.5) + (A.bend ?? 60), lerp(sh[1], hand[1], 0.5) + 60];
    const col = sil || D.coat;
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = C.ink; c.lineWidth = 92; c.beginPath(); c.moveTo(sh[0], sh[1]); c.quadraticCurveTo(mid[0], mid[1], hand[0], hand[1]); c.stroke();
    c.strokeStyle = col; c.lineWidth = 80; c.stroke();
    c.restore();
    const hs = sil || D.skin || C.skin;
    c.save(); c.translate(hand[0], hand[1]); c.rotate(A.rot || 0);
    if (A.type === 'fist') blob(c, [[-34, -30], [30, -34], [44, 0], [34, 34], [-30, 36], [-44, 4]], hs, k + 1, { lw: 5 });
    else if (A.type === 'point') { blob(c, ell(0, 0, 36, 32, 14), hs, k + 1, { lw: 5 }); poly(c, [[20, -12], [96, -10], [96, 6], [20, 10]], hs, k + 2, { lw: 4 }); }
    else if (A.type === 'flat') { blob(c, [[-30, -40], [40, -50], [70, -20], [64, 20], [0, 34], [-36, 20]], hs, k + 1, { lw: 5 }); }
    else if (A.type === 'cup') { blob(c, ell(0, 0, 34, 30, 14), hs, k + 1, { lw: 5 }); poly(c, [[-10, -70], [62, -70], [56, 10], [-4, 10]], C.white, k + 2, { lw: 4 }); line(c, [[62, -50], [84, -38], [60, -14]], 6, C.ink, k + 3); }
    else blob(c, ell(0, 0, 36, 32, 14), hs, k + 1, { lw: 5 });
    c.restore();
  }
  // simple full figure silhouette (crowds, soldiers, skiers)
  function figure(c, x, y, s, col, o = {}) {
    const ph = (o.walk ? NOW * o.walk : 0) + (o.seed || 0), sw = o.walk ? Math.sin(ph * TAU) : 0;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = 26;
    c.beginPath(); c.moveTo(0, -120); c.lineTo(-sw * 34, 0); c.moveTo(0, -120); c.lineTo(sw * 34, 0); c.stroke();
    if (o.ski) { c.lineWidth = 7; c.beginPath(); c.moveTo(-sw * 34 - 70, 6); c.lineTo(-sw * 34 + 60, 2); c.moveTo(sw * 34 - 70, 6); c.lineTo(sw * 34 + 60, 2); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(30, -190); c.lineTo(60 + sw * 30, 0); c.stroke(); }
    c.fillStyle = col; c.beginPath(); c.roundRect(-34, -250, 68, 140, 26); c.fill();
    c.beginPath(); c.arc(0, -280, 30, 0, TAU); c.fill();
    if (o.helmet) { c.beginPath(); c.ellipse(0, -292, 40, 26, 0, Math.PI, TAU); c.fill(); c.fillRect(-44, -294, 88, 8); }
    if (o.rifle) { c.lineWidth = 8; c.beginPath(); c.moveTo(-30, -150); c.lineTo(40, -300); c.stroke(); }
    c.restore();
  }

  // ---------- props ----------
  function mic(c, x, y, s, k = 501) {
    withS(c, x, y, s, (c) => {
      line(c, [[0, -150], [0, -60]], 8, C.ink, k);
      c.save(); c.rotate(Math.sin(NOW * 1.3) * 0.03);
      blob(c, [[-40, -70], [40, -70], [46, 40], [30, 76], [-30, 76], [-46, 40]], '#9aa0a5', k + 1, { lw: 5, ht: shade(-46, -70, 92, 150, C.ink, 'left', 0.7, 7) });
      c.strokeStyle = 'rgba(31,36,45,0.6)'; c.lineWidth = 3; for (let i = -50; i < 70; i += 14) { c.beginPath(); c.moveTo(-36, i); c.lineTo(36, i); c.stroke(); }
      poly(c, [[-56, -10], [-46, -10], [-46, 20], [-56, 20]], C.ink, k + 2, { lw: 2 }); poly(c, [[46, -10], [56, -10], [56, 20], [46, 20]], C.ink, k + 3, { lw: 2 });
      c.restore();
    });
  }
  // reel-to-reel recorder; on = reels spin
  function recorder(c, x, y, s, on = true, k = 520) {
    withS(c, x, y, s, (c) => {
      poly(c, [[-260, -150], [260, -150], [270, 150], [-270, 150]], C.wood, k, { lw: 6, ht: shade(-270, -150, 540, 300, C.woodD, 'bottom', 0.7, 10) });
      poly(c, [[-240, -130], [240, -130], [240, 60], [-240, 60]], '#3a3d42', k + 1, { lw: 4 });
      [-120, 120].forEach((rx, i) => {
        c.save(); c.translate(rx, -40); c.rotate(on ? NOW * (i ? 2.4 : 3.1) : 0);
        c.fillStyle = '#8f949a'; c.beginPath(); c.arc(0, 0, 82, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 4; c.stroke();
        c.fillStyle = '#3e2f24'; c.beginPath(); c.arc(0, 0, i ? 52 : 68, 0, TAU); c.fill();
        c.fillStyle = '#3a3d42'; for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(Math.cos(j * TAU / 3) * 34, Math.sin(j * TAU / 3) * 34, 12, 0, TAU); c.fill(); }
        c.fillStyle = C.paperL; c.beginPath(); c.arc(0, 0, 10, 0, TAU); c.fill();
        c.restore();
      });
      c.strokeStyle = '#3e2f24'; c.lineWidth = 5; c.beginPath(); c.moveTo(-120, 28); c.lineTo(120, 12); c.stroke();
      // VU meter + lamp
      poly(c, [[-80, 80], [80, 80], [80, 136], [-80, 136]], C.paperL, k + 2, { lw: 3 });
      const nv = on ? 0.5 + 0.45 * NZ.n2(NOW * 5, 1.7) : 0; c.strokeStyle = C.red; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 132); c.lineTo(Math.cos(Math.PI * (1.15 - nv * 0.7)) * 60, 132 - Math.sin(Math.PI * (1.15 - nv * 0.7)) * 60 * 0.8); c.stroke();
      const lamp = on && Math.floor(NOW * 1.6) % 2 === 0;
      c.fillStyle = lamp ? '#d9483b' : '#5a2a25'; c.beginPath(); c.arc(190, 108, 18, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 3; c.stroke();
      if (lamp && !DRY) { c.fillStyle = 'rgba(217,72,59,0.22)'; c.beginPath(); c.arc(190, 108, 38, 0, TAU); c.fill(); }
      txt(c, 'REC', 190, 70, 22, { f: F.mono, c: C.paperL });
      [-200, -150].forEach((kx) => { c.fillStyle = '#c9c3b2'; c.beginPath(); c.arc(kx, 108, 16, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.stroke(); });
    });
  }
  function waveform(c, x, y, w, h, amp, col = C.ink, o = {}) {
    const n = Math.floor(w / (o.step || 7)), sp = o.speed || 1;
    c.save(); c.fillStyle = col;
    for (let i = 0; i < n; i++) {
      const u = i / n; if (o.cut != null && u > o.cut) break;
      const tt = (o.still ? 0 : NOW * 6 * sp) + i * 0.32;
      let a = Math.abs(NZ.n2(tt * 0.35, i * 0.07 + 1.3)) * 1.6 + Math.abs(NZ.n2(tt * 1.3, 4.1)) * 0.5;
      if (o.shout) a = a * 1.4 + (Math.sin(i * 0.9 + NOW * 9) > 0.6 ? 0.6 : 0);
      const hh = Math.max(2, h * amp * clamp(a, 0, 1.1) * (o.env ? o.env(u) : 1));
      c.fillRect(x + i * (o.step || 7), y - hh / 2, (o.step || 7) * 0.62, hh);
    }
    c.restore();
  }
  function radioSet(c, x, y, s, k = 540, on = true) {
    withS(c, x, y, s, (c) => {
      blob(c, [[-150, 200], [-150, -60], [-120, -170], [-40, -210], [40, -210], [120, -170], [150, -60], [150, 200]], '#2d2b29', k, { lw: 6, ht: shade(-150, -210, 300, 410, '#000', 'left', 0.5, 9) });
      c.fillStyle = '#8a7c63'; c.beginPath(); c.arc(0, -60, 100, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 5; c.stroke();
      if (!DRY) halftone(c, -100, -160, 200, 200, 8, 0.8, 'rgba(31,36,45,0.55)', radial(0, -60, 20, 100, 0.8), 0.6);
      poly(c, [[-90, 90], [90, 90], [90, 150], [-90, 150]], '#d9cfb3', k + 1, { lw: 3 });
      const nd = on ? Math.sin(NOW * 0.7) * 30 : 0; c.strokeStyle = C.red; c.lineWidth = 4; c.beginPath(); c.moveTo(nd, 94); c.lineTo(nd, 146); c.stroke();
      [-60, 60].forEach((kx, i) => { c.save(); c.translate(kx, 178); c.rotate(i ? NOW * 0.2 : -0.4); c.fillStyle = '#6d6252'; c.beginPath(); c.arc(0, 0, 16, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 3; c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -14); c.stroke(); c.restore(); });
      if (on && !DRY) for (let i = 0; i < 3; i++) { const u = ((NOW * 0.8 + i / 3) % 1); c.strokeStyle = `rgba(166,58,48,${0.6 * (1 - u)})`; c.lineWidth = 6; c.beginPath(); c.arc(0, -60, 120 + u * 160, -1.1, 1.1); c.stroke(); c.beginPath(); c.arc(0, -60, 120 + u * 160, Math.PI - 1.1, Math.PI + 1.1); c.stroke(); }
    });
  }
  function horn(c, x, y, s, k = 560) { // loudspeaker on a pole
    withS(c, x, y, s, (c) => {
      poly(c, [[-12, 0], [12, 0], [10, -400], [-10, -400]], '#55585c', k, { lw: 4 });
      [[-1, -380], [1, -330]].forEach(([d, yy], i) => { c.save(); c.translate(0, yy); c.scale(d, 1); poly(c, [[10, -14], [60, -24], [150, -70], [150, 50], [60, 18], [10, 12]], '#8d9297', k + 1 + i, { lw: 4, ht: shade(10, -70, 140, 120, C.ink, 'left', 0.6, 7) }); c.restore(); });
      if (!DRY) for (let i = 0; i < 3; i++) { const u = ((NOW * 1.2 + i / 3) % 1); c.strokeStyle = `rgba(31,36,45,${0.5 * (1 - u)})`; c.lineWidth = 5; c.beginPath(); c.arc(150, -390, 30 + u * 120, -0.6, 0.6); c.stroke(); c.beginPath(); c.arc(-150, -340, 30 + u * 120, Math.PI - 0.6, Math.PI + 0.6); c.stroke(); }
    });
  }
  function filmStrip(c, x, y, w, h, k = 580, fill) {
    c.save(); c.translate(x, y);
    poly(c, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], '#25272b', k, { lw: 4 });
    const off = (NOW * 60) % 40; c.fillStyle = C.paperL;
    for (let xx = -w / 2 - 40 + off; xx < w / 2; xx += 40) { if (xx < -w / 2 + 4) continue; c.fillRect(xx, -h / 2 + 8, 18, 14); c.fillRect(xx, h / 2 - 22, 18, 14); }
    const fw = (h - 60) * 1.33, n = Math.floor(w / (fw + 16)); const off2 = (NOW * 60) % (fw + 16);
    c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip();
    for (let i = -1; i <= n; i++) { const fx = -w / 2 + 8 + i * (fw + 16) + off2; c.fillStyle = '#c9c0a8'; c.fillRect(fx, -h / 2 + 30, fw, h - 60); if (fill) { c.save(); c.translate(fx + fw / 2, 0); fill(c, fw, h - 60, i); c.restore(); } }
    c.restore(); c.restore();
  }
  function podium(c, x, y, s, k = 600) {
    withS(c, x, y, s, (c) => {
      poly(c, [[-210, -240], [210, -240], [180, 260], [-180, 260]], '#5c4632', k, { lw: 6, ht: shade(-210, -240, 420, 500, C.ink, 'left', 0.6, 10) });
      poly(c, [[-240, -270], [240, -270], [232, -228], [-232, -228]], '#4a3828', k + 1, { lw: 5 });
      // a stack of microphones on the podium
      [-70, 0, 70].forEach((mx, i) => { line(c, [[mx, -270], [mx + (i - 1) * 20, -340]], 6, C.ink, k + 2 + i); blob(c, ell(mx + (i - 1) * 20, -360, 20, 26, 10), '#8a8f94', k + 5 + i, { lw: 4 }); });
    });
  }
  function cup(c, x, y, s, k = 620, steam = true) {
    withS(c, x, y, s, (c) => {
      blob(c, ell(0, 30, 90, 22, 18), '#e7e1d2', k, { lw: 4 });
      poly(c, [[-56, -50], [56, -50], [46, 26], [-46, 26]], C.white, k + 1, { lw: 5, ht: shade(-56, -50, 112, 76, C.slateL, 'left', 0.5, 7) });
      line(c, [[56, -36], [86, -24], [80, 4], [50, 10]], 7, C.ink, k + 2);
      c.fillStyle = '#4b3424'; c.beginPath(); c.ellipse(0, -50, 54, 10, 0, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 4; c.stroke();
      if (steam && !DRY) for (let i = 0; i < 3; i++) { const u = (NOW * 0.5 + i / 3) % 1; c.strokeStyle = `rgba(74,92,111,${0.55 * Math.sin(u * Math.PI)})`; c.lineWidth = 6; c.beginPath(); for (let j = 0; j <= 10; j++) { const yy = -60 - j * 12 - u * 60, xx = (i - 1) * 22 + Math.sin(j * 0.7 + NOW * 2 + i) * 10; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); }
    });
  }
  function canister(c, x, y, s, o = {}, k = 640) {
    withS(c, x, y, s, (c) => {
      const lid = o.lid || 0;
      blob(c, ell(0, 60, 230, 52, 26), '#7d8288', k, { lw: 5 });
      poly(c, [[-230, 60], [-230, -20], [230, -20], [230, 60]], '#8d9298', k + 1, { lw: 0, ht: shade(-230, -20, 460, 80, C.ink, 'left', 0.55, 8) });
      c.strokeStyle = C.ink; c.lineWidth = 5; c.beginPath(); c.moveTo(-230, -20); c.lineTo(-230, 60); c.moveTo(230, -20); c.lineTo(230, 60); c.stroke();
      if (o.tape) { c.fillStyle = '#3e2f24'; c.beginPath(); c.ellipse(0, -20, 170, 36, 0, 0, TAU); c.fill(); c.fillStyle = '#8f949a'; c.beginPath(); c.ellipse(0, -20, 40, 9, 0, 0, TAU); c.fill(); }
      c.save(); c.translate(-240 * lid * 0.2, -20 - 260 * lid); c.rotate(-0.5 * lid);
      blob(c, ell(0, 0, 236, 54, 26), '#a3a8ae', k + 2, { lw: 5, ht: shade(-236, -54, 472, 108, C.ink, 'bottom', 0.45, 8) });
      blob(c, ell(0, -6, 190, 40, 24), null, k + 3, { lw: 3 });
      c.restore();
      if (o.seal) { // red string cross + wax seal
        const sp = o.seal; c.strokeStyle = C.red; c.lineWidth = 7;
        c.beginPath(); c.moveTo(-200 * sp, -20 + 20 * sp); c.lineTo(200 * sp, -20 - 20 * sp); c.moveTo(0, -60 * sp); c.lineTo(0, 100 * sp); c.stroke();
        if (sp > 0.8) { blob(c, ell(0, -20, 52, 40, 14), C.redD, k + 4, { lw: 4 }); blob(c, ell(0, -20, 30, 22, 10), C.red, k + 5, { lw: 2 }); }
      }
    });
  }
  function calendarPage(c, x, y, s, top, big, k = 660, o = {}) {
    withS(c, x, y, s, (c) => {
      c.save(); c.rotate(o.rot || -0.03);
      c.fillStyle = 'rgba(31,36,45,0.2)'; c.fillRect(-190, -230, 400, 480);
      poly(c, [[-200, -240], [200, -240], [200, 240], [-200, 240]], C.paperL, k, { lw: 5 });
      poly(c, [[-200, -240], [200, -240], [200, -120], [-200, -120]], o.col || C.red, k + 1, { lw: 5 });
      for (let i = -150; i <= 150; i += 60) { c.fillStyle = C.ink; c.beginPath(); c.arc(i, -240, 10, 0, TAU); c.fill(); }
      txt(c, top, 0, -178, 54, { c: C.paperL, maxW: 360 });
      txt(c, big, 0, 60, o.bs || 160, { f: F.serif, maxW: 360 });
      c.restore();
    });
  }
  function tank(c, x, y, s, col = C.ink) {
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col;
    c.beginPath(); c.roundRect(-40, -10, 80, 20, 10); c.fill(); c.fillRect(-30, -24, 60, 16); c.fillRect(-12, -36, 30, 14); c.fillRect(14, -32, 38, 6);
    c.restore();
  }
  function plane(c, x, y, s, rot = 0, k = 680) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    blob(c, [[-300, -10], [-200, -36], [180, -40], [290, -24], [320, 0], [290, 22], [-200, 26], [-300, 10]], '#8a8f95', k, { lw: 5, ht: shade(-300, -40, 620, 66, C.ink, 'bottom', 0.6, 7) });
    poly(c, [[-260, -20], [-320, -110], [-280, -110], [-200, -24]], '#7c8187', k + 1, { lw: 4 });
    poly(c, [[-40, 0], [60, 0], [-20, 120], [-80, 120]], '#6f747a', k + 2, { lw: 4 });
    for (let i = 0; i < 3; i++) { c.fillStyle = C.ink; c.fillRect(160 - i * 40, -26, 18, 12); }
    [[-10, 50], [-50, 100]].forEach(([ex, ey]) => { c.fillStyle = '#3a3d42'; c.fillRect(ex + 10, ey - 10, 40, 20); if (!DRY) { c.fillStyle = 'rgba(31,36,45,0.25)'; c.beginPath(); c.ellipse(ex + 54, ey, 6, 42 * Math.abs(Math.sin(NOW * 40)), 0, 0, TAU); c.fill(); } });
    c.restore();
  }
  function pine(c, x, y, s, col = C.slateD, k = 700) {
    const sw = Math.sin(NOW * 1.1 + x * 0.01) * 4;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#4b3a2b'; c.fillRect(-8, -40, 16, 40);
    for (let i = 0; i < 4; i++) { const w = 90 - i * 18, yy = -40 - i * 55; c.fillStyle = col; c.beginPath(); c.moveTo(-w + sw * i * 0.3, yy); c.lineTo(sw * (i + 1) * 0.6, yy - 90); c.lineTo(w + sw * i * 0.3, yy); c.closePath(); c.fill(); }
    c.restore();
  }
  function snow(c, t, n = 160, sp = 1, col = 'rgba(247,242,229,0.9)') {
    const r = H.rng(77); c.save(); c.fillStyle = col;
    for (let i = 0; i < n; i++) { const vx = r.range(-30, 10) * sp, vy = r.range(60, 140) * sp, s0 = r.range(3, 8); const x = ((r() * W0 + t * vx) % W0 + W0) % W0 + Math.sin(t * 2 + i) * 8, y = ((r() * H0 + t * vy) % H0 + H0) % H0; c.beginPath(); c.arc(x, y, s0, 0, TAU); c.fill(); }
    c.restore();
  }
  function cake(c, x, y, s, k = 720) {
    withS(c, x, y, s, (c) => {
      blob(c, ell(0, 120, 300, 50, 26), '#cfc7b4', k, { lw: 4 });
      poly(c, [[-260, 110], [-260, -20], [260, -20], [260, 110]], '#e8dcc0', k + 1, { lw: 5, ht: shade(-260, -20, 520, 130, C.earthL, 'left', 0.5, 8) });
      blob(c, ell(0, -20, 260, 44, 26), C.paperL, k + 2, { lw: 5 });
      line(c, [[-260, 30], [-200, 50], [-140, 30], [-80, 50], [-20, 30], [40, 50], [100, 30], [160, 50], [220, 30], [260, 44]], 6, C.red, k + 3);
      const r = H.rng(12);
      for (let i = 0; i < 25; i++) { const a = r() * TAU, rr = Math.sqrt(r()) * 0.9, cx = Math.cos(a) * 220 * rr, cy = -20 + Math.sin(a) * 34 * rr - 6; c.fillStyle = i % 3 ? C.slateL : C.mus; c.fillRect(cx - 4, cy - 46, 8, 46); const fl = 1 + 0.25 * Math.sin(NOW * 13 + i * 2.1); if (!DRY) { c.fillStyle = 'rgba(194,154,72,0.35)'; c.beginPath(); c.arc(cx, cy - 56, 14 * fl, 0, TAU); c.fill(); } c.fillStyle = '#d9a53c'; c.beginPath(); c.ellipse(cx, cy - 56, 5, 10 * fl, 0, 0, TAU); c.fill(); }
    });
  }
  function cabinet(c, x, y, s, open = 0, k = 740, inside) {
    withS(c, x, y, s, (c) => {
      poly(c, [[-200, -420], [200, -420], [200, 420], [-200, 420]], '#7a7f74', k, { lw: 6, ht: shade(-200, -420, 400, 840, C.ink, 'left', 0.5, 10) });
      for (let i = 0; i < 4; i++) { const yy = -400 + i * 205, d = i === 1 ? open : 0; c.save(); c.translate(0, d * 60); if (i === 1 && open > 0 && inside) { poly(c, [[-170, yy - 120 * open], [170, yy - 120 * open], [170, yy + 180], [-170, yy + 180]], '#5c6058', k + 9, { lw: 4 }); inside(c, yy); } poly(c, [[-180, yy], [180, yy], [180, yy + 185], [-180, yy + 185]], '#8a8f84', k + 1 + i, { lw: 4 }); poly(c, [[-50, yy + 80], [50, yy + 80], [50, yy + 100], [-50, yy + 100]], '#c9c3b2', k + 5 + i, { lw: 3 }); poly(c, [[-60, yy + 30], [60, yy + 30], [60, yy + 66], [-60, yy + 66]], C.paperL, k + 15 + i, { lw: 2 }); c.restore(); }
    });
  }
  function derrick(c, x, y, s, k = 760) {
    withS(c, x, y, s, (c) => {
      c.strokeStyle = C.ink; c.lineWidth = 6; c.beginPath(); c.moveTo(-70, 0); c.lineTo(0, -300); c.lineTo(70, 0); for (let i = 1; i < 6; i++) { const yy = -i * 50, w = 70 * (1 - i / 6); c.moveTo(-w, yy); c.lineTo(w, yy); c.moveTo(-w, yy); c.lineTo(w * 0.8, yy - 50); } c.stroke();
      const a = Math.sin(NOW * 2.2 + x) * 0.25; c.save(); c.translate(130, -90); c.rotate(a); poly(c, [[-90, -10], [90, -10], [90, 10], [-90, 10]], C.dark, k, { lw: 3 }); blob(c, ell(-96, 0, 22, 30, 10), C.dark, k + 1, { lw: 3 }); c.restore();
      c.fillStyle = C.dark; c.fillRect(120, -90, 20, 90);
    });
  }
  function train(c, x, y, s, k = 780) {
    withS(c, x, y, s, (c) => {
      for (let car = 0; car < 2; car++) {
        const ox = car * 640;
        poly(c, [[ox - 300, -260], [ox + 300, -260], [ox + 300, 0], [ox - 300, 0]], car ? '#3f4a42' : '#3a4440', k + car, { lw: 6, ht: shade(ox - 300, -260, 600, 260, '#000', 'bottom', 0.5, 9) });
        blob(c, [[ox - 310, -260], [ox, -300], [ox + 310, -260]], '#2c3330', k + 5 + car, { lw: 5 });
        for (let i = 0; i < 5; i++) { const wx = ox - 250 + i * 104, lit = 0.75 + 0.25 * Math.sin(NOW * 2 + i + car); c.fillStyle = `rgba(214,180,110,${lit})`; c.fillRect(wx, -210, 76, 90); c.strokeStyle = C.ink; c.lineWidth = 4; c.strokeRect(wx, -210, 76, 90); }
        [ox - 210, ox - 130, ox + 130, ox + 210].forEach((wx) => { c.save(); c.translate(wx, 10); c.rotate(0); c.fillStyle = '#25282b'; c.beginPath(); c.arc(0, 0, 36, 0, TAU); c.fill(); c.strokeStyle = '#6a6e72'; c.lineWidth = 4; c.stroke(); c.restore(); });
      }
      c.fillStyle = '#3c3a36'; c.fillRect(-600, 40, 2000, 14); c.fillRect(-600, 60, 2000, 6);
      for (let i = -600; i < 1400; i += 50) { c.fillStyle = '#5a4b3b'; c.fillRect(i, 50, 30, 14); }
    });
  }
  function clipboard(c, x, y, s, items, k = 800) {
    withS(c, x, y, s, (c) => {
      poly(c, [[-260, -340], [260, -340], [260, 340], [-260, 340]], C.wood, k, { lw: 6 });
      poly(c, [[-230, -300], [230, -300], [230, 320], [-230, 320]], C.paperL, k + 1, { lw: 3 });
      poly(c, [[-90, -370], [90, -370], [90, -300], [-90, -300]], '#8d9297', k + 2, { lw: 4 });
      items.forEach((it, i) => { const yy = -200 + i * 130; if (NOW < it.t) return; typeText(c, it.s, -200, yy, 40, it.t, { rate: 0.035 }); if (it.check != null) { poly(c, [[110, yy - 34], [178, yy - 34], [178, yy + 34], [110, yy + 34]], null, k + 5 + i, { lw: 4 }); marker(c, 'check', 120, yy - 10, 64, 30, it.check, { lw: 10 }); } });
    });
  }
  function building(c, x, y, s, k = 820) {
    withS(c, x, y, s, (c) => {
      poly(c, [[-300, 0], [-300, -320], [300, -320], [300, 0]], '#9b9586', k, { lw: 6, ht: shade(-300, -320, 600, 320, C.ink, 'left', 0.5, 10) });
      for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(214,180,110,0.85)'; c.fillRect(-260 + i * 92, -290 + r * 90, 54, 60); c.strokeStyle = C.ink; c.lineWidth = 3; c.strokeRect(-260 + i * 92, -290 + r * 90, 54, 60); }
      c.strokeStyle = C.ink; c.lineWidth = 6; c.beginPath(); c.moveTo(200, -320); c.lineTo(230, -620); c.lineTo(260, -320); for (let i = 1; i < 6; i++) { const yy = -320 - i * 50; c.moveTo(200 + i * 5, yy); c.lineTo(260 - i * 5, yy); } c.stroke();
      if (!DRY) for (let i = 0; i < 3; i++) { const u = (NOW * 0.7 + i / 3) % 1; c.strokeStyle = `rgba(166,58,48,${0.7 * (1 - u)})`; c.lineWidth = 6; c.beginPath(); c.arc(230, -620, 30 + u * 220, 0, TAU); c.stroke(); }
    });
  }
  function crowd(c, y0, rows, t, col = C.slateD) {
    for (let r = 0; r < rows; r++) {
      const yy = y0 + r * 70, sc = 0.55 + r * 0.16, rr = H.rng(31 + r);
      for (let x = -60 + (r % 2) * 40; x < W0 + 80; x += 88 * sc) {
        const ph = rr() * TAU, bob = Math.abs(Math.sin(t * 5 + ph)) * 14 * sc;
        c.fillStyle = r === rows - 1 ? C.ink : col; c.beginPath(); c.arc(x, yy - 70 * sc - bob, 30 * sc, 0, TAU); c.fill();
        c.beginPath(); c.roundRect(x - 44 * sc, yy - 40 * sc - bob, 88 * sc, 120 * sc, 30 * sc); c.fill();
        if (rr() < 0.18) { const hw = Math.sin(t * 7 + ph) * 18 * sc; c.beginPath(); c.ellipse(x + 30 * sc + hw, yy - 160 * sc - bob, 26 * sc, 10 * sc, 0, 0, TAU); c.fill(); c.lineWidth = 12 * sc; c.strokeStyle = c.fillStyle; c.beginPath(); c.moveTo(x + 20 * sc, yy - 40 * sc - bob); c.lineTo(x + 30 * sc + hw, yy - 150 * sc - bob); c.stroke(); }
      }
    }
  }
  function curtain(c, open, k = 840) { // open 0..1
    [-1, 1].forEach((sd) => {
      const w = W0 / 2 * (1 - open * 0.78);
      c.save(); if (sd > 0) { c.translate(W0, 0); c.scale(-1, 1); }
      const pts = [[0, 0], [w, 0]]; for (let i = 0; i <= 10; i++) pts.push([w - Math.sin(i * 1.3 + NOW * 0.8) * 10 - (i / 10) * 40, i * H0 / 10]); pts.push([0, H0]);
      poly(c, pts, '#7a3a30', k + (sd > 0 ? 1 : 0), { lw: 6, ht: (cc) => { for (let i = 0; i < 8; i++) halftone(cc, i * w / 8, 0, w / 8, H0, 10, 0.26, C.ink, linX(i * w / 8, (i + 1) * w / 8, 0.1, 0.6), 0.66); } });
      c.restore();
    });
    poly(c, [[0, 0], [W0, 0], [W0, 90], [0, 90]], '#6a3028', k + 2, { lw: 6 });
  }
  function clapper(c, x, y, s, open, label, k = 860) {
    withS(c, x, y, s, (c) => {
      poly(c, [[-260, -60], [260, -60], [260, 200], [-260, 200]], '#26282c', k, { lw: 6 });
      txt(c, label, 0, 70, 64, { c: C.paperL, maxW: 460 }); txt(c, 'SCENE · TAKE', 0, 150, 30, { f: F.mono, c: C.slateL });
      c.save(); c.translate(-260, -60); c.rotate(-0.5 * open);
      poly(c, [[0, -60], [520, -60], [520, 0], [0, 0]], '#26282c', k + 1, { lw: 5 });
      c.fillStyle = C.paperL; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(20 + i * 86, -60); c.lineTo(60 + i * 86, -60); c.lineTo(30 + i * 86, 0); c.lineTo(-10 + i * 86, 0); c.closePath(); c.fill(); }
      c.restore();
    });
  }
  function thermometer(c, x, y, s, val, k = 880) { // val -45..30 C
    withS(c, x, y, s, (c) => {
      poly(c, [[-40, -380], [40, -380], [40, 260], [-40, 260]], C.paperL, k, { lw: 5 });
      const u = (val + 45) / 75; c.fillStyle = C.red; c.fillRect(-14, 230 - u * 560, 28, u * 560); c.beginPath(); c.arc(0, 250, 40, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 5; c.stroke();
      for (let v = -40; v <= 30; v += 10) { const yy = 230 - (v + 45) / 75 * 560; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.moveTo(40, yy); c.lineTo(66, yy); c.stroke(); txt(c, (v > 0 ? '+' : '') + v + '°', 120, yy, 30, { f: F.mono }); }
    });
  }


  // ---------- map (country shapes from Zorbly's own WW2 film, restyled as a printed dossier map) ----------
  const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) * 180 / Math.PI;
  const WX = (lon) => lon, WY = (lat) => -merc(lat);

  const COAST = {
    main: [[-9, 37], [-9.5, 38.7], [-8.7, 41.2], [-9.3, 43], [-8.3, 43.6], [-5.8, 43.6], [-3.8, 43.5], [-1.8, 43.4], [-1.5, 43.6], [-1.2, 44.7], [-1.2, 46.2], [-2.3, 47.2], [-3.2, 47.6], [-4.4, 47.8], [-4.8, 48.4], [-3.5, 48.8], [-2, 48.65], [-1.5, 48.65], [-1.9, 49.7], [-1.3, 49.7], [-1.1, 49.35], [0.1, 49.5], [1.1, 49.95], [1.6, 50.5], [1.85, 50.95], [2.4, 51.05], [2.9, 51.25], [3.6, 51.4], [4.2, 52.05], [4.75, 52.95], [5.4, 53.3], [6.9, 53.4], [7.1, 53.5], [8, 53.7], [8.5, 53.55], [8.7, 53.9], [8.9, 54.1], [8.6, 54.4], [8.3, 54.9], [8.3, 55.5], [8.1, 56], [8.1, 56.6], [8.6, 57.1], [10.6, 57.75], [10.5, 57.2], [10.3, 56.6], [10.9, 56.4], [10.2, 56.1], [10, 55.6], [9.6, 55.2], [9.5, 54.8], [10, 54.5], [10.2, 54.4], [11.1, 54.4], [10.9, 53.95], [11.5, 54], [12.1, 54.15], [12.5, 54.45], [13.4, 54.65], [13.8, 54.1], [14.3, 53.92], [15.6, 54.2], [16.5, 54.55], [17.9, 54.83], [18.6, 54.75], [18.7, 54.4], [19.4, 54.35], [19.9, 54.45], [19.95, 54.95], [20.9, 55.2], [21.1, 55.7], [21, 56.5], [21.1, 57], [21.5, 57.4], [22.6, 57.75], [23.2, 57.3], [23.9, 57], [24.4, 57.3], [24.4, 58.3], [23.5, 58.6], [23.5, 59.2], [24.7, 59.5], [26, 59.6], [28, 59.45], [29, 59.8], [30.2, 59.95],
      [56, 60], [56, 35.5], [36.2, 36.6], [34.6, 36.8], [32.5, 36.1], [30.7, 36.9], [29.1, 36.7], [28.2, 36.8], [27.3, 37], [26.7, 38.4], [26.2, 39.3], [26.2, 40], [27.5, 40.4], [29.5, 40.7], [29.3, 41.05], [29.4, 41.25], [31.8, 41.5], [33, 42], [35.1, 42.05], [36.3, 41.3], [39.7, 41], [41.6, 41.6], [41, 43], [39.7, 43.6], [37.8, 44.7], [36.7, 45.2], [37.5, 46], [39.3, 47.1], [38.2, 47.1], [37.5, 47.05], [36.8, 46.7], [35.3, 46.4], [34.8, 46.1], [36.5, 45.35], [35.4, 45], [34.2, 44.45], [33.5, 44.6], [33.3, 45.2], [32.6, 45.4], [33.6, 46.1], [32.5, 46.5], [30.75, 46.5], [29.7, 45.4], [28.65, 44.2], [27.9, 43.2], [27.5, 42.5], [28, 41.9], [28.9, 41.2], [28.8, 41], [27.5, 41], [26.7, 40.4], [26.1, 40.6], [25.9, 40.85], [24.4, 40.9], [24, 40.3], [22.9, 40.6], [22.6, 39.9], [23, 39.3], [23.9, 38.2], [24, 37.7], [23, 37.9], [23.1, 37.4], [23, 36.5], [22.5, 36.5], [22.1, 37], [21.7, 36.8], [21.3, 37.7], [21.7, 38.2], [21.1, 38.3], [20.7, 38.9], [20.2, 39.6], [19.4, 40.4], [19.45, 41.3], [19.4, 41.9], [18.6, 42.4], [18.1, 42.65], [16.4, 43.5], [15.2, 44.1], [14.9, 45], [14.4, 45.3], [13.85, 44.85], [13.55, 45.5], [13.75, 45.65], [13.1, 45.7], [12.3, 45.4], [12.5, 44.9], [12.3, 44.4], [12.6, 44.05], [13.5, 43.6], [14.2, 42.45], [16.2, 41.9], [15.9, 41.6], [16.9, 41.1], [18, 40.65], [18.5, 40.1], [18.35, 39.8], [18, 40.05], [17.2, 40.5], [16.6, 40.1], [17.1, 39], [16.5, 38.4], [16.1, 37.95], [15.65, 38], [15.9, 38.7], [16.2, 39.3], [15.7, 40], [14.8, 40.65], [14.2, 40.8], [13.6, 41.2], [12.2, 41.75], [11.8, 42.1], [11.1, 42.4], [10.5, 42.95], [10.3, 43.55], [9.8, 44.05], [8.9, 44.4], [8.4, 44.3], [7.8, 43.8], [7.25, 43.7], [5.9, 43.1], [5.35, 43.3], [4.6, 43.4], [3.9, 43.5], [3.1, 43.1], [3.05, 42.6], [3.3, 42.3], [2.2, 41.4], [1.2, 41.1], [0.8, 40.7], [-0.3, 39.5], [0.2, 38.75], [-0.5, 38.3], [-0.9, 37.6], [-2.1, 36.75], [-4.4, 36.7], [-5.35, 36.15], [-6.3, 36.5], [-6.9, 37.2], [-7.9, 37]],
    fenno: [[30.2, 59.95], [28.7, 60.6], [26.9, 60.45], [25, 60.15], [23, 59.85], [22.2, 60.4], [21.3, 60.9], [21.6, 61.5], [21.5, 63.1], [22.8, 63.8], [25.4, 65], [24.2, 65.8], [22.2, 65.6], [21.2, 64.7], [20.4, 63.75], [18.8, 63.2], [17.4, 62.4], [17.2, 60.7], [18.6, 60.2], [18.3, 59.3], [17, 58.6], [16.7, 57.7], [16.4, 56.6], [15.6, 56.15], [14.3, 55.5], [13.2, 55.35], [12.9, 55.6], [12.6, 56.1], [12.9, 56.6], [11.9, 57.7], [11.2, 58.4], [11.1, 59], [10.7, 59.9], [10.4, 59.3], [10, 59], [8, 58.1], [7, 58], [5.6, 58.95], [5.1, 60.4], [4.9, 61.1], [5.1, 62.2], [6.2, 62.5], [7.7, 63.1], [9.6, 63.6], [10, 64.2], [11.2, 64.9], [12.2, 65.6], [12.6, 66.5], [14.4, 67.3], [15, 68.1], [16.5, 68.6], [18.9, 69.7], [21, 70.1], [23.7, 70.7], [25.8, 71.1], [27.7, 71], [29, 70.8], [31.1, 70.4], [30, 69.75], [31.3, 69.6], [33.5, 69.4], [36, 69.1], [40, 67.9], [41.2, 67], [40.5, 66.3], [38, 66.1], [35, 66.4], [32.5, 67.1], [34, 65.9], [34.8, 64.95], [34.8, 64.5], [38.1, 63.9], [40.5, 64.5], [45, 66], [56, 67], [56, 58], [31, 58]],
    gb: [[-5.7, 50.05], [-5, 50.4], [-4.5, 50.8], [-4.2, 51.2], [-3, 51.2], [-2.7, 51.5], [-3.2, 51.4], [-3.9, 51.6], [-5.1, 51.7], [-5.3, 51.9], [-4.6, 52.1], [-4.1, 52.4], [-4.1, 52.9], [-4.7, 52.8], [-4.6, 53.3], [-3.4, 53.3], [-3, 53.4], [-3, 53.9], [-2.9, 54.2], [-3.6, 54.5], [-3.1, 54.95], [-4.4, 54.7], [-5.1, 54.85], [-4.6, 55.5], [-4.9, 55.95], [-5.7, 55.4], [-5.6, 56.3], [-6.3, 56.6], [-5.8, 57.3], [-5.8, 57.9], [-5, 58.6], [-3, 58.65], [-3.1, 58.4], [-4, 57.9], [-4.2, 57.5], [-3.3, 57.7], [-2, 57.7], [-1.8, 57.5], [-2.1, 57.15], [-2.6, 56.5], [-3.2, 56], [-2.5, 56], [-2, 55.75], [-1.4, 55], [-1.1, 54.6], [-0.5, 54.5], [-0.1, 54.1], [-0.2, 53.7], [0.1, 53.5], [0.35, 53.1], [0.2, 52.85], [0.5, 52.95], [1.3, 52.93], [1.75, 52.5], [1.6, 52], [1, 51.8], [0.6, 51.5], [1.4, 51.35], [1.35, 51.1], [0.95, 50.9], [0.25, 50.75], [-0.2, 50.8], [-1.1, 50.8], [-2, 50.6], [-2.45, 50.55], [-3.4, 50.6], [-3.65, 50.2], [-4.15, 50.35], [-5.2, 49.95]],
    ire: [[-7.4, 55.4], [-6.2, 55.2], [-5.5, 54.7], [-5.5, 54.3], [-6.2, 54], [-6.1, 53.35], [-6, 52.9], [-6.4, 52.2], [-7, 52.1], [-8.3, 51.8], [-9.8, 51.45], [-10.3, 52.1], [-9.6, 52.6], [-9, 53.2], [-10, 53.5], [-10.1, 54], [-8.6, 54.3], [-8.7, 54.7], [-8.3, 55.1]],
    zea: [[11.1, 55.7], [11.8, 56], [12.6, 56], [12.6, 55.6], [12.2, 55.2], [12, 54.7], [11.2, 55.2]],
    fun: [[9.8, 55.5], [10.5, 55.6], [10.8, 55.3], [10.7, 55.05], [10, 55.1]],
    got: [[18.1, 57], [18.9, 57.9], [19, 57.4], [18.4, 56.9]],
    saa: [[21.9, 58.5], [23, 58.6], [22.9, 58.3], [22, 58]],
    cor: [[8.6, 42.4], [9.4, 43], [9.55, 42.1], [9.2, 41.4], [8.7, 41.7]],
    sar: [[8.2, 40.9], [9.2, 41.2], [9.8, 40.5], [9.6, 39.1], [8.5, 38.9], [8.4, 39.9]],
    sic: [[12.4, 38], [13.4, 38.2], [15.6, 38.3], [15.1, 37], [15.1, 36.7], [14.3, 36.9], [12.5, 37.6]],
  };
  const LAKES = { ladoga: [[30.9, 60], [32.9, 60.2], [32.8, 61.2], [31.5, 61.7], [30.2, 61.2], [30.6, 60.5]] };
  // shared borders (so neighbours meet exactly)
  const B = {
    gerpol: [[18, 54.83], [17.9, 54.5], [17.4, 54], [17.3, 53.6], [16.9, 53.25], [16.3, 52.95], [15.85, 52.6], [15.9, 52.2], [16.4, 51.75], [17, 51.5], [17.8, 51.2], [18.2, 51], [18.6, 50.6], [18.95, 50.4], [18.85, 50.28], [18.6, 50.2], [18.35, 50.1], [18.35, 49.9]],
    gercze: [[18.35, 49.9], [17.7, 50.05], [17, 50.35], [16.7, 50.15], [16.3, 50.5], [15.8, 50.75], [15, 50.85], [14.8, 51], [14.3, 50.9], [13.5, 50.7], [12.9, 50.4], [12.3, 50.25], [12.1, 50.3], [12.5, 49.9], [12.6, 49.5], [13, 49.3], [13.5, 48.95], [13.8, 48.77]],
    geraut: [[13.8, 48.77], [13.5, 48.55], [12.9, 48.2], [13, 47.75], [13, 47.5], [12.2, 47.65], [11, 47.4], [10.5, 47.55], [10.2, 47.3], [9.6, 47.55]],
    autcze: [[13.8, 48.77], [14.7, 48.6], [15, 49], [16.1, 48.75], [16.95, 48.6]],
    czepol: [[18.35, 49.9], [18.8, 49.5], [19.2, 49.4], [19.7, 49.4], [20.2, 49.2], [21, 49.4], [22, 49.3], [22.6, 49.1], [23, 48.9], [24, 48.4], [24.5, 47.95]],
    polepr: [[18.75, 54], [18.95, 53.75], [19.5, 53.4], [20.3, 53.25], [21.5, 53.45], [22.4, 53.75], [22.8, 54.1], [22.7, 54.45]],
    polltu: [[22.7, 54.45], [23.4, 54.2], [23.95, 54], [24.6, 54.4], [24.7, 54.9], [25.4, 55.15], [26, 55.4], [26.6, 55.67]],
    frager: [[7.6, 47.6], [7.6, 48], [8.1, 48.95], [7.4, 49.15], [6.7, 49.2], [6.4, 49.45]],
    gerlow: [[6.4, 49.45], [6.5, 49.8], [6.15, 50.1], [6.1, 50.7], [6, 50.75], [6, 51], [6.2, 51.5], [6, 51.85], [6.8, 51.95], [7, 52.3], [7.05, 52.65], [7.2, 53.25]],
    czehun: [[24.5, 47.95], [23.5, 47.95], [22.9, 48], [22.15, 48.4], [21.4, 48.55], [20.3, 48.3], [19.6, 48.2], [18.85, 47.8], [17.9, 47.75], [17.1, 48], [16.95, 48.6]],
    finsov: [[32.3, 70], [31.8, 69.5], [28.5, 68.5], [29.9, 67.7], [29.9, 66], [30.1, 65.7], [29.7, 64.9], [30.6, 64.1], [30.5, 63.8], [31.6, 62.9], [31.2, 62.5], [32.3, 61.4], [31.2, 60.8], [30.6, 60.5], [30, 60.13]],
  };
  const rev = (a) => a.slice().reverse();
  // countries: [key, colour, polygon]. Drawn in this order; each is clipped to the land.
  const POLY = {
    ussr: [[26, 73], [58, 73], [58, 41.3], [41.5, 41.3], [41.5, 43], [28, 43], [26, 48]],
    tur: [[26, 40.7], [26.3, 40.9], [26.6, 41.3], [26.4, 41.7], [28, 42], [29.5, 42.5], [36, 42.5], [41.5, 41.5], [43.5, 41.1], [44.8, 39.7], [58, 39], [58, 35], [26, 35.5], [25.6, 40]],
    esp: [[-2, 44.5], [-10.5, 44.5], [-10.5, 35.5], [4.5, 35.5], [4.5, 41.5], [3.15, 42.45], [1.8, 42.45], [0.7, 42.7], [-1, 43], [-1.8, 43.4]],
    prt: [[-8.9, 41.9], [-8.1, 42], [-6.6, 41.9], [-6.2, 41.6], [-6.9, 41], [-6.8, 40.3], [-7, 39.7], [-7.5, 39.6], [-7, 39], [-7.2, 38.2], [-7.5, 37.5], [-7.4, 37.1], [-7.4, 36.5], [-10.4, 36.5], [-10.4, 41.9]],
    nor: [[3, 57.9], [7, 57.7], [9.5, 58.3], [11.1, 58.9], [14, 60], [15, 64], [18, 67], [22, 68.3], [27, 68.5], [30.5, 69.3], [30.9, 69.8], [30.9, 73], [3, 73]],
    swe: [[20.6, 69.05], [18.1, 68.5], [16.1, 67.5], [15.4, 66.5], [14.5, 66.1], [14.6, 65], [13.6, 64.5], [12.1, 63.5], [12.2, 62], [12.3, 61.3], [12.8, 61], [12.2, 60], [11.8, 59.6], [11.4, 59], [11.1, 58.95], [11, 58.9], [11, 55], [15, 54.9], [20, 56], [20, 60], [19.3, 61], [20, 63], [22.5, 64.6], [24.15, 65.8], [23.6, 66.5], [23.9, 67.5], [22, 68.5]],
    fin: [[24.15, 65.8], [23.6, 66.5], [23.9, 67.5], [22, 68.5], [20.6, 69.05], [24, 68.7], [26, 69.9], [28, 70.1], [28.9, 69.1], [30.8, 69.8], [31, 70.2], ...B.finsov, [28, 59.9], [23, 59.5], [20, 59.9], [19.5, 60.3], [20.5, 63.3], [22.5, 64.5]],
    est: [[28.2, 59.5], [27.5, 59], [27.5, 58], [27.4, 57.55], [26, 57.85], [25.3, 58.05], [24.3, 57.87], [23.8, 57.9], [21.5, 57.9], [21.5, 59.7], [28.2, 59.8]],
    lva: [[24.3, 57.87], [25.3, 58.05], [26, 57.85], [27.4, 57.55], [27.8, 57.2], [28.2, 56.2], [27.6, 55.8], [26.6, 55.67], [25, 56.3], [24, 56.3], [22.9, 56.4], [21.05, 56.07], [20.5, 56.1], [20.5, 57.9], [23.8, 57.9]],
    ltu: [[21.05, 56.07], [22.9, 56.4], [24, 56.3], [25, 56.3], [26.6, 55.67], ...rev(B.polltu), [22.6, 55.05], [21.3, 55.25], [20.9, 55.3], [20.5, 56.1]],
    hun: [[16.1, 46.85], [16.5, 47.4], [17.1, 47.7], [17.1, 48], [17.9, 47.75], [18.85, 47.8], [19.6, 48.2], [20.3, 48.3], [21.4, 48.55], [22.15, 48.4], [22.9, 48], [22, 47.4], [21.2, 46.4], [20.3, 46.15], [18.9, 45.9], [17.3, 45.95], [16.5, 46.5]],
    rom: [[22.9, 48], [23.5, 47.95], [24.5, 47.95], [25, 47.8], [25.6, 48.3], [26.4, 48.55], [27.5, 48.45], [28.5, 48.1], [29.2, 47.4], [29.6, 46.8], [30.1, 46.4], [30.3, 46.1], [30.5, 45], [29, 43.6], [28.5, 43.5], [27, 43.7], [25, 43.7], [23, 43.8], [22.7, 44.2], [22.5, 44.7], [21.4, 44.8], [21.5, 45.2], [20.6, 45.6], [20.3, 46.15], [21.2, 46.4], [22, 47.4]],
    yug: [[13.7, 46.5], [14.5, 46.4], [15, 46.6], [16, 46.65], [16.1, 46.85], [16.5, 46.5], [17.3, 45.95], [18.9, 45.9], [20.3, 46.15], [20.6, 45.6], [21.5, 45.2], [21.4, 44.8], [22.5, 44.7], [22.7, 44.2], [22.4, 43.8], [23, 43.2], [22.4, 42.3], [23, 41.35], [22, 41.15], [20.8, 40.9], [20.5, 41.3], [20.6, 42], [19.6, 42.6], [19.4, 41.9], [18.5, 41.8], [15.5, 43], [14.3, 44.6], [14.5, 45.25], [14.4, 45.5], [14.1, 45.9], [14, 46.3]],
    bul: [[22.7, 44.2], [23, 43.8], [25, 43.7], [27, 43.7], [28.5, 43.5], [28.7, 42.5], [28, 42], [26.4, 41.7], [26, 41.3], [25, 41.2], [24, 41.5], [23, 41.35], [22.4, 42.3], [23, 43.2], [22.4, 43.8]],
    gre: [[19.3, 39.9], [20, 39.7], [20.8, 40.9], [22, 41.15], [23, 41.35], [24, 41.5], [25, 41.2], [26, 41.3], [26.4, 41.7], [26.6, 41.3], [26.3, 40.9], [26, 40.7], [25.5, 40], [26, 35.5], [19.3, 35.5]],
    alb: [[19.4, 41.9], [19.6, 42.6], [20.6, 42], [20.5, 41.3], [20.8, 40.9], [20, 39.7], [19.3, 39.9], [18.9, 41]],
    ita: [[7.5, 43.8], [7.7, 44.15], [6.9, 44.4], [7, 45.1], [6.8, 45.8], [7, 45.9], [7.9, 45.95], [8.4, 46.3], [9, 45.85], [9.3, 46.4], [10.4, 46.5], [10.45, 46.85], [11, 46.8], [12.1, 47], [12.4, 46.7], [13.7, 46.5], [14, 46.3], [14.1, 45.9], [14.4, 45.5], [14.5, 45.25], [14.2, 44.5], [13.5, 44.5], [16.5, 42.3], [19, 40.5], [19, 39], [16, 36], [11, 36], [7.5, 38], [7.8, 41.25], [9.9, 41.25], [9.9, 43.2], [7.5, 43.5]],
    che: [[6.1, 46.2], [6.1, 46.4], [6.9, 47.3], [7, 47.45], [7.6, 47.6], [8.6, 47.75], [9.6, 47.55], [9.55, 47.3], [9.6, 47.05], [10.45, 46.85], [10.4, 46.5], [9.3, 46.4], [9, 45.85], [8.4, 46.3], [7.9, 45.95], [7, 45.9], [6.8, 46.4]],
    fra: [[-1.8, 43.4], [-1, 43], [0.7, 42.7], [1.8, 42.45], [3.15, 42.45], [3.5, 42], [7.5, 43], [7.5, 43.8], [7.7, 44.15], [6.9, 44.4], [7, 45.1], [6.8, 45.8], [7, 45.9], [6.8, 46.4], [6.1, 46.2], [6.1, 46.4], [6.9, 47.3], [7, 47.45], ...B.frager, [5.8, 49.55], [4.9, 49.8], [4.8, 50.15], [4.2, 49.97], [4.1, 50.3], [3.3, 50.5], [2.55, 51.1], [2, 51.3], [-2, 50.2], [-6, 48.8], [-5.5, 47], [-2.5, 45], [-2.3, 43.5]],
    cors: [[8.2, 43.2], [9.8, 43.2], [9.8, 41.3], [8.2, 41.3]],
    bel: [[2.55, 51.1], [3.3, 50.5], [4.1, 50.3], [4.2, 49.97], [4.8, 50.15], [4.9, 49.8], [5.8, 49.55], [5.75, 50], [6.15, 50.1], [6.1, 50.7], [5.7, 50.8], [5.85, 51.15], [5, 51.45], [4.3, 51.35], [3.4, 51.35], [3, 51.5], [2.3, 51.3]],
    lux: [[5.8, 49.55], [6.4, 49.45], [6.5, 49.8], [6.15, 50.1], [5.75, 50]],
    nld: [[3.4, 51.35], [4.3, 51.35], [5, 51.45], [5.85, 51.15], [5.7, 50.8], [6.1, 50.7], [6, 50.75], [6, 51], [6.2, 51.5], [6, 51.85], [6.8, 51.95], [7, 52.3], [7.05, 52.65], [7.2, 53.25], [7, 53.8], [4.5, 53.5], [3, 51.8]],
    pol: [[18, 55], [18.7, 55], [18.5, 54.45], [18.35, 54.25], ...B.polepr, ...B.polltu, [27.6, 55.8], [28.2, 55.6], [27.9, 54.9], [27.3, 54.3], [27, 53.8], [26.6, 53.3], [27.3, 52.6], [27.8, 52.1], [27.3, 51.5], [27, 50.7], [26.4, 50.2], [26.2, 49.5], [26.4, 48.55], [25.6, 48.3], [25, 47.8], ...rev(B.czepol), ...rev(B.gerpol)],
    dan: [[18.5, 54.45], [18.35, 54.25], [18.75, 54], [19.2, 54.05], [19.6, 54.4], [19.3, 54.6], [18.8, 54.6]],
    epr: [[19.6, 54.4], [19.2, 54.05], ...B.polepr, [22.6, 55.05], [21.3, 55.25], [20.9, 55.4], [19.5, 55.3], [19.3, 54.6]],
    ger: [[8.3, 54.9], [9.5, 54.8], [10, 55], [14.5, 55], [18, 55], ...B.gerpol, ...B.gercze.slice(1), ...B.geraut.slice(1), [8.6, 47.75], ...B.frager, ...B.gerlow.slice(1), [6.9, 53.6], [6.5, 54], [8, 55]],
    aut: [...rev(B.geraut), ...B.autcze.slice(1), [17.1, 48.1], [17.1, 47.7], [16.5, 47.4], [16.1, 46.85], [16, 46.65], [15, 46.6], [14.5, 46.4], [13.7, 46.5], [12.4, 46.7], [12.1, 47], [11, 46.8], [10.45, 46.85], [9.6, 47.05], [9.55, 47.3]],
    cze: [...rev(B.gercze), ...B.czepol.slice(1), ...B.czehun.slice(1), ...rev(B.autcze).slice(1)],
    dnk: [[7.5, 54.95], [8.3, 54.9], [9.5, 54.8], [10, 54.8], [11, 54.62], [12.3, 54.55], [12.75, 55.5], [12.62, 56.03], [12.2, 56.4], [11.3, 57.3], [10.8, 58], [7.5, 57.5]],
    eire: [[-11, 51], [-5.9, 51], [-5.9, 56], [-11, 56]],
    nire: [[-8.2, 54.45], [-7.3, 54.1], [-6.6, 54.05], [-6.1, 54.05], [-5.3, 54], [-5.2, 55.4], [-7.3, 55.5], [-7.4, 55], [-8, 54.7]],
    gbr: [[-6.2, 49.9], [-2, 50.3], [1, 50.6], [1.6, 51.05], [2.2, 51.6], [2.5, 53], [0, 61], [-9, 61], [-9, 56.2], [-5.9, 55.2], [-5.4, 54.5], [-5.4, 53], [-5.75, 51.5]],
    // overlays (clipped to a parent country)
    rhl: [[5, 47.4], [8.4, 47.4], [9.1, 49], [9, 50], [8.4, 50.4], [7.7, 51], [7.5, 51.4], [7.3, 51.95], [5, 52.2]],
    core: [[13, 49.9], [13.7, 50.25], [14.5, 50.45], [15.4, 50.4], [16.1, 50.1], [16.5, 49.8], [17.2, 49.75], [17.9, 49.7], [18.3, 49.95], [26, 50.5], [26, 47], [17, 47.5], [16.9, 48.9], [16.3, 49], [15.6, 49.2], [14.6, 49], [13.9, 49.15], [13.3, 49.5]],
    bom: [[11, 51.6], [18.9, 51.6], [18.5, 49.5], [18.1, 49.1], [17.6, 48.85], [16.95, 48.6], [16.9, 47.5], [11, 47.5]],
    pole: [[22, 53.6], [21.9, 53.1], [22, 52.7], [22.8, 52.35], [23.65, 52.1], [23.6, 51.5], [24, 50.8], [24, 50.45], [23.2, 50.3], [22.8, 49.8], [22.6, 49.1], [22.6, 47], [30, 47], [30, 57], [24.5, 57], [23.6, 54.05], [22.9, 53.78]],
  };
  const ORDER = ['ussr', 'tur', 'esp', 'prt', 'nor', 'swe', 'fin', 'est', 'lva', 'ltu', 'hun', 'rom', 'yug', 'bul', 'gre', 'alb', 'ita', 'che', 'fra', 'cors', 'bel', 'lux', 'nld', 'pol', 'dan', 'epr', 'ger', 'aut', 'cze', 'dnk', 'eire', 'nire', 'gbr'];
  const CITY = { berlin: [13.4, 52.5], london: [-0.1, 51.5], paris: [2.35, 48.85], warsaw: [21, 52.2], moscow: [37.6, 55.75], vienna: [16.4, 48.2], prague: [14.4, 50.1], munich: [11.6, 48.1], rome: [12.5, 41.9], danzig: [18.65, 54.35], helsinki: [25, 60.2], leningrad: [30.3, 59.9], gleiwitz: [18.7, 50.3], brest: [23.7, 52.1], cologne: [6.95, 50.95], hamburg: [10, 53.55] };

  const wob = (p) => { const x = WX(p[0]), y = WY(p[1]); return [x + NZ.n2(x * 0.9 + 3.1, y * 0.9) * 0.085 + NZ.n2(x * 3.3, y * 3.3 + 7) * 0.03, y + NZ.n2(x * 0.9 - 5.7, y * 0.9 + 2.2) * 0.085 + NZ.n2(x * 3.3 + 9, y * 3.3) * 0.03]; };
  const dense = (poly, closed = true) => { const out = [], n = poly.length; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = poly[i], b = poly[(i + 1) % n], d = Math.hypot(b[0] - a[0], (b[1] - a[1]) * 1.6), k = Math.max(1, Math.round(d / 0.3)); for (let j = 0; j < k; j++) out.push([a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k]); } if (!closed) out.push(poly[n - 1]); return out; };
  const area = (pts) => { let s = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; } return s; };
  const toPath = (poly, orient) => { let pts = dense(poly).map(wob); if (orient && area(pts) < 0) pts.reverse(); const p = new Path2D(); pts.forEach((q, i) => (i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1]))); p.closePath(); return p; };


  COAST.afr = [[-6, 35.8], [-2, 35.1], [3, 36.8], [10, 37.3], [11, 36.8], [10.2, 34.3], [11.5, 33.2], [15.2, 32.3], [19.5, 30.6], [20.1, 32.4], [22.5, 32.9], [25, 31.7], [29, 30.9], [32, 31.2], [34.2, 31.3], [34.5, 25], [-6, 25]];
  Object.assign(CITY, { imatra: [28.78, 61.17], mikkeli: [27.27, 61.69], viipuri: [28.75, 60.71], ploiesti: [26.0, 44.95], rovaniemi: [25.7, 66.5], athens: [23.7, 38], tobruk: [23.9, 32.1] });
  const CEDED = [[27.75, 60.55], [28.6, 61.05], [29.2, 61.25], [29.55, 61.55], [30.2, 61.85], [31.0, 62.1], [31.6, 62.9], [32.3, 61.4], [31.2, 60.8], [30.6, 60.5], [30, 60.13], [28.7, 60.4], [27.8, 60.3]];
  const MAPCOL = { ussr: '#bfa391', ger: '#9ea7ac', fin: '#d3d3c4', ita: '#b9ae8d', rom: '#c7b690', swe: '#e4dcc6', nor: '#e4dcc6', est: '#cbb9a6', lva: '#cbb9a6', ltu: '#cbb9a6', pol: '#a9b0b0', epr: '#9ea7ac', aut: '#9ea7ac', cze: '#9ea7ac', gre: '#d8cdb0', alb: '#b9ae8d' };
  let MAPP = null;
  const mapPaths = () => {
    if (MAPP) return MAPP;
    const land = new Path2D(); for (const k in COAST) land.addPath(toPath(COAST[k], true));
    const Pp = {}; for (const k in POLY) Pp[k] = toPath(POLY[k], true);
    const lakes = new Path2D(); for (const k in LAKES) lakes.addPath(toPath(LAKES[k], true));
    const ceded = toPath(CEDED, true);
    MAPP = { land, P: Pp, lakes, ceded }; return MAPP;
  };
  const camMix = (a, b, u) => ({ lon: lerp(a.lon, b.lon, u), lat: lerp(a.lat, b.lat, u), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), u)) });
  const proj = (cam, lon, lat) => [W0 / 2 + (WX(lon) - WX(cam.lon)) * cam.z, H0 / 2 + (WY(lat) - WY(cam.lat)) * cam.z];
  const CAM = {
    eu: { lon: 20, lat: 52, z: 30 }, north: { lon: 26, lat: 60, z: 48 }, fin: { lon: 27, lat: 63, z: 62 }, karelia: { lon: 29.4, lat: 60.9, z: 230 },
    lenin: { lon: 29.6, lat: 60.3, z: 300 }, east: { lon: 30, lat: 55, z: 34 }, med: { lon: 18, lat: 39.5, z: 46 }, rom: { lon: 26.5, lat: 46, z: 80 }, lap: { lon: 26, lat: 66, z: 60 }, imatra: { lon: 28, lat: 61.4, z: 260 },
  };
  function drawMap(c, cam, st = {}, t = 0) {
    const M = mapPaths(), z = cam.z, ox = W0 / 2 - WX(cam.lon) * z, oy = H0 / 2 - WY(cam.lat) * z;
    c.save();
    c.fillStyle = '#d7d6c8'; c.fillRect(0, 0, W0, H0);
    // sea: slate halftone dots that drift slowly
    if (!DRY) { c.save(); c.translate((t * 6) % 30, 0); halftone(c, -30, 0, W0 + 60, H0, 16, 0.26, 'rgba(74,92,111,0.55)', () => 0.42, 0.6); c.restore(); }
    c.save(); c.setTransform(c.getTransform().multiply(new DOMMatrix([z, 0, 0, z, ox, oy])));
    const px = 1 / z;
    c.lineJoin = 'round';
    c.strokeStyle = 'rgba(233,224,201,0.85)'; c.lineWidth = 18 * px; c.stroke(M.land);
    c.strokeStyle = C.ink; c.lineWidth = 5 * px; c.stroke(M.land);
    c.fillStyle = C.paper; c.fill(M.land);
    c.save(); c.clip(M.land);
    const col = Object.assign({}, MAPCOL, st.col || {});
    for (const k of ORDER) { if (!col[k]) continue; c.fillStyle = col[k]; c.fill(M.P[k]); }
    for (const k of ORDER) { c.strokeStyle = 'rgba(31,36,45,0.55)'; c.lineWidth = 2.4 * px; c.stroke(M.P[k]); }
    for (const o of st.over || []) {
      const pth = o.k === 'ceded' ? M.ceded : M.P[o.k]; if (!pth || o.a === 0) continue;
      c.save(); c.clip(pth); c.globalAlpha = o.a ?? 1;
      if (o.fill) { c.fillStyle = o.fill; c.fillRect(-60, -160, 160, 160); }
      if (o.hatch) { c.strokeStyle = o.hatch; c.lineWidth = 5 * px; c.beginPath(); for (let i = -200; i < 200; i += 16 * px) { c.moveTo(-60 + i, -160); c.lineTo(-60 + i + 160, 0); } c.stroke(); }
      c.restore();
      if (o.edge) { c.strokeStyle = o.edge; c.lineWidth = 6 * px; c.setLineDash([14 * px, 10 * px]); c.stroke(pth); c.setLineDash([]); }
    }
    c.fillStyle = '#aab7bd'; c.fill(M.lakes); c.strokeStyle = C.ink; c.lineWidth = 3 * px; c.stroke(M.lakes);
    c.restore(); c.restore();
    // labels + cities (screen space), measured and kept inside the frame
    const ls = clamp(Math.sqrt(z / 60), 0.8, 1.6);
    for (const l of st.labels || []) {
      let [x, y] = proj(cam, l[0], l[1]); const size = (l[3] || 40) * ls, w = tw(c, l[2], size, F.head) + size * l[2].length * 0.12;
      x = clamp(x, 70 + w / 2, W0 - 70 - w / 2); y = clamp(y, 140, H0 - 70);
      txt(c, l[2], x, y, size, { f: F.head, ls: size * 0.12, c: l[4] || C.ink, st: 'rgba(233,224,201,0.85)', sw: size * 0.22, a: l[5] });
    }
    for (const cd of st.cities || []) {
      const [k, nm, side0] = cd, [x, y] = proj(cam, CITY[k][0], CITY[k][1]), sz = 34 * ls, w = tw(c, nm, sz, F.mono);
      let side = side0 || 1; if (side > 0 && x + 22 + w > W0 - 60) side = -1; if (side < 0 && x - 22 - w < 60) side = 1;
      const pu = 1 + 0.15 * Math.sin(t * 3 + x * 0.01);
      c.fillStyle = C.ink; c.beginPath(); c.arc(x, y, 11 * ls * pu, 0, TAU); c.fill(); c.fillStyle = C.paperL; c.beginPath(); c.arc(x, y, 4.5 * ls, 0, TAU); c.fill();
      txt(c, nm, x + side * 22 * ls, y - 2, sz, { f: F.mono, al: side > 0 ? 'left' : 'right', st: 'rgba(233,224,201,0.9)', sw: 9 });
    }
    c.restore();
  }
  // bold map arrow (screen space) through 2-3 lon/lat points, p = 0..1 grown
  function mapArrow(c, cam, pts, p, col, w = 30, dash) {
    if (p <= 0) return; const Q = pts.map((q) => proj(cam, q[0], q[1]));
    const at = (u) => { if (Q.length === 2) return [lerp(Q[0][0], Q[1][0], u), lerp(Q[0][1], Q[1][1], u)]; const m = 1 - u; return [m * m * Q[0][0] + 2 * m * u * Q[1][0] + u * u * Q[2][0], m * m * Q[0][1] + 2 * m * u * Q[1][1] + u * u * Q[2][1]]; };
    const pe = eo(clamp(p)), N = 28, L = []; for (let i = 0; i <= N; i++) L.push(at(pe * i / N));
    const a = L[N], b = L[N - 2], ang = Math.atan2(a[1] - b[1], a[0] - b[0]), hl = w * 1.5;
    const shaft = (lw, cc) => { c.strokeStyle = cc; c.lineWidth = lw; c.lineCap = 'butt'; c.lineJoin = 'round'; if (dash) c.setLineDash(dash); c.beginPath(); L.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.stroke(); c.setLineDash([]); };
    const head = (g, cc) => { c.fillStyle = cc; c.beginPath(); c.moveTo(a[0] + Math.cos(ang) * (hl + g), a[1] + Math.sin(ang) * (hl + g)); c.lineTo(a[0] + Math.cos(ang + 1.95) * (w * 1.15 + g), a[1] + Math.sin(ang + 1.95) * (w * 1.15 + g)); c.lineTo(a[0] + Math.cos(ang - 1.95) * (w * 1.15 + g), a[1] + Math.sin(ang - 1.95) * (w * 1.15 + g)); c.closePath(); c.fill(); };
    const pulse = 2 + Math.sin(NOW * 5) * 3;
    c.save(); shaft(w + 10, C.ink); head(7 + pulse, C.ink); shaft(w, col); head(pulse, col);
    if (pe > 0.2 && !dash) { c.strokeStyle = 'rgba(247,242,229,0.5)'; c.lineWidth = Math.max(4, w * 0.16); c.lineCap = 'round'; const n = Math.max(2, Math.round(Math.hypot(L[N][0] - L[0][0], L[N][1] - L[0][1]) / 80));
      for (let j = 0; j < n; j++) { const u = ((j + (NOW * 1.4) % 1) / n) * pe, q = at(u), q2 = at(Math.min(pe, u + 0.01)), an = Math.atan2(q2[1] - q[1], q2[0] - q[0]), cc = w * 0.3; if (u > pe * 0.92) continue; c.beginPath(); c.moveTo(q[0] + Math.cos(an + 2.4) * cc, q[1] + Math.sin(an + 2.4) * cc); c.lineTo(q[0], q[1]); c.lineTo(q[0] + Math.cos(an - 2.4) * cc, q[1] + Math.sin(an - 2.4) * cc); c.stroke(); } }
    c.restore();
  }
  function mapScene(c, lt, d, camA, camB, st) { const cam = camMix(camA, camB, eio(clamp(lt / d))); drawMap(c, cam, st, NOW); return cam; }


  // ---------- composition helpers ----------
  function headline(c, s, x, y, size, t0, o = {}) {
    if (NOW < t0) return; const u = eo(seg(NOW, t0, t0 + 0.32));
    txt(c, s, x, y + (1 - u) * 40, size, { mis: o.mis ?? true, a: u, maxW: o.maxW || 1700, c: o.c, al: o.al, f: o.f, ls: o.ls, st: o.st, sw: o.sw });
  }
  function tag(c, s, x, y, size, t0, o = {}) { // typed paper strip
    if (NOW < t0) return; const w = tw(c, s, size, F.mono) + size * 1.2, h = size * 1.7, u = eo(seg(NOW, t0, t0 + 0.2));
    c.save(); c.translate(x, y); c.rotate(o.rot ?? -0.02); c.globalAlpha *= u;
    const ax = o.al === 'left' ? w / 2 : o.al === 'right' ? -w / 2 : 0; c.translate(ax, 0);
    c.fillStyle = 'rgba(31,36,45,0.22)'; c.fillRect(-w / 2 + 7, -h / 2 + 8, w, h);
    poly(c, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], o.fill || C.paperL, hashS(s), { lw: 3 });
    typeText(c, s, -w / 2 + size * 0.6, 2, size, t0 + 0.05, { c: o.c || C.ink, rate: o.rate || 0.035 });
    c.restore();
  }
  function quote(c, s, x, y, size, t0, o = {}) {
    if (NOW < t0) return; const u = eo(seg(NOW, t0, t0 + 0.35));
    const lines = Array.isArray(s) ? s : [s];
    lines.forEach((ln, i) => txt(c, ln, x + (1 - u) * 30, y + i * size * 1.18, size, { f: F.serif, c: o.c || C.ink, a: u, maxW: o.maxW || 1500, al: o.al }));
    if (o.by) txt(c, o.by, x + (o.al === 'left' ? 0 : 0), y + lines.length * size * 1.18 + 14, size * 0.58, { f: F.mono, c: o.byc || C.red, a: u, al: o.al });
  }
  function chapterCard(c, lt, n, name, t0) {
    darkbg(c, 'card', '#2b2f36');
    // a manila folder slides in and its tab is typed
    const u = eo(clamp(lt / 0.45)), y = H0 / 2 + 40 + (1 - u) * 600;
    c.save(); c.translate(W0 / 2, y); c.rotate(-0.025 + Math.sin(NOW * 0.6) * 0.006);
    c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(-640, -300, 1300, 640);
    poly(c, [[-660, -330], [-260, -330], [-220, -380], [80, -380], [120, -330], [660, -330], [660, 330], [-660, 330]], '#c9ad78', 900 + n, { lw: 6, ht: shade(-660, -380, 1320, 710, '#8a6c44', 'bottom', 0.5, 12) });
    c.fillStyle = 'rgba(31,36,45,0.25)'; c.fillRect(-620, -270, 1240, 3);
    txt(c, 'FILE 0' + n, -80, -352, 34, { f: F.mono, c: C.ink });
    if (lt > 0.3) { const fs = Math.min(92, 92 * 1140 / tw(c, name, 92, F.head)); typeText(c, name, -560, -40, fs, t0 + 0.3, { f: F.head, rate: 0.05 }); }
    txt(c, 'HITLER · MANNERHEIM · 4 JUNE 1942', -560, 120, 34, { f: F.mono, c: C.slateD, al: 'left', a: fadeIn(t0 + 0.2) });
    c.restore();
    stamp(c, 'CHAPTER ' + n, W0 / 2 + 430, H0 / 2 + 270, 64, t0 + 0.85, { rot: -0.14 });
  }
  const nowLt = (s) => NOW - s; // helper for absolute times
  function tableScene(c, who, o = {}) { // dining car interior with a table (people placed by caller)
    bg(c, 'car', C.earth, 'top', 0.45);
    // windows with pines outside
    for (let i = 0; i < 3; i++) { const wx = 160 + i * 560; c.save(); c.beginPath(); c.roundRect(wx, 120, 420, 420, 30); c.clip(); c.fillStyle = '#c8cdc4'; c.fillRect(wx, 120, 420, 420); for (let j = 0; j < 5; j++) pine(c, wx + 40 + j * 90, 560, 0.9 + (j % 2) * 0.3, '#5b6a66', 700 + i * 10 + j); c.restore(); poly(c, [[wx, 120], [wx + 420, 120], [wx + 420, 540], [wx, 540]], null, 950 + i, { lw: 10, stroke: C.woodD }); }
    // luggage rack
    c.fillStyle = '#9a8559'; c.fillRect(0, 70, W0, 12); c.fillRect(0, 100, W0, 8);
    for (let x = 30; x < W0; x += 60) { c.fillRect(x, 70, 5, 38); }
    if (o.mic !== false) mic(c, o.micX || 1180, 230, 0.8);
    if (o.mic !== false) line(c, [[o.micX || 1180, 108], [o.micX || 1180, 120]], 5, C.ink, 960);
  }
  function tableFront(c, k = 970) {
    poly(c, [[-40, 860], [W0 + 40, 860], [W0 + 40, H0 + 40], [-40, H0 + 40]], '#e6dfcd', k, { lw: 6, ht: shade(0, 860, W0, 240, C.slateL, 'bottom', 0.5, 10) });
    c.strokeStyle = 'rgba(31,36,45,0.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 900); c.lineTo(W0, 900); c.stroke();
  }
  const SC = [];
  const S = (i, f, o = {}) => { SC.push(Object.assign({ cut: i === 0 ? 0 : (typeof i === 'object' ? i.t : PS(i) - 0.12), f }, o)); };
  const CH = [[10, 1, 'THE VOICE EVERYONE KNEW'], [26, 2, 'WHY FINLAND?'], [52, 3, 'THE MICROPHONE'], [72, 4, 'WHAT HITLER SAID'], [98, 5, 'CUT'], [118, 6, 'REAL OR FAKE?']];
  const chap = (n) => (c, lt) => { const ch = CH[n - 1]; chapterCard(c, lt, n, ch[2], PS(ch[0]) - 0.12); };

  // ================= COLD OPEN =================
  S(0, (c, lt) => { // the finished hook frame at t=0
    darkbg(c, 'open', '#262a31');
    // carriage window light on Hitler, mic above, recorder running
    c.save(); const g = c.createRadialGradient(1180, 560, 80, 1180, 560, 700); g.addColorStop(0, 'rgba(214,180,110,0.35)'); g.addColorStop(1, 'rgba(214,180,110,0)'); c.fillStyle = g; c.fillRect(0, 0, W0, H0); c.restore();
    person(c, 'hitler', 1250, H0 + 40, 1.32, { face: -1, talk: 0.6, look: -0.3 });
    mic(c, 840, 300, 1.0); line(c, [[840, 0], [840, 152]], 6, '#9aa0a5', 1);
    recorder(c, 420, 880, 0.95, true);
    line(c, [[840, 60], [600, 40], [430, 700]], 4, 'rgba(233,224,201,0.5)', 2, { amp: 0.6 });
    waveform(c, 120, 600, 620, 120, 0.9, 'rgba(233,224,201,0.85)', { speed: 0.6 });
    headline(c, 'HE DIDN’T KNOW', 560, 150, 128, -1, { c: C.paperL, mis: C.red, maxW: 1000 });
    headline(c, 'THE MIC WAS ON', 560, 290, 96, -1, { c: C.paperL, mis: C.red, maxW: 1000 });
    const mins = clamp(NOW / 6.1) * 11; tag(c, 'REC  ' + String(Math.floor(mins)).padStart(2, '0') + ':' + String(Math.floor((mins % 1) * 60)).padStart(2, '0') + '  · 1942', 1500, 940, 34, -1, { rate: 0.0001 });
  }, { nohud: 1, zoom: 0.035 });
  S(1, (c, lt) => { // no crowd, no shouting, no script
    bg(c, 'nos', C.slate, 'radial', 0.5);
    const items = [['crowd', P(1, 'crowd')], ['shouting', P(1, 'shouting')], ['script', P(1, 'script')]];
    items.forEach(([k, t0], i) => {
      const x = 360 + i * 600, y = 520, s = popS(t0 - 0.15);
      withS(c, x, y, s, (c) => {
        c.fillStyle = C.paperL; c.fillRect(-230, -250, 460, 500); c.strokeStyle = C.ink; c.lineWidth = 5; c.strokeRect(-230, -250, 460, 500);
        if (k === 'crowd') { c.save(); c.beginPath(); c.rect(-230, -250, 460, 500); c.clip(); c.translate(-W0 / 2 * 0.5 + 0, 0); c.scale(0.5, 0.5); crowd(c, 120, 4, NOW, C.slate); c.restore(); }
        if (k === 'shouting') { podium(c, 0, 220, 0.6); waveform(c, -200, -150, 400, 160, 1, C.ink, { shout: 1 }); }
        if (k === 'script') { for (let j = 0; j < 7; j++) { c.fillStyle = 'rgba(31,36,45,0.75)'; c.fillRect(-170, -190 + j * 56, 340 - (j % 3) * 60, 16); } }
        txt(c, k.toUpperCase(), 0, 300, 52);
      });
      marker(c, 'cross', x, y, 190, 190, t0 + 0.2, { lw: 22, d: 0.3 });
    });
  });
  S(2, (c, lt) => { // just a man at a lunch table
    tableScene(c);
    person(c, 'hitler', 760, 980, 1.0, { face: 1, talk: 0.9, arm: { type: 'flat', to: [330, -120 + Math.sin(NOW * 2) * 20], rot: -0.3 } });
    tableFront(c); cup(c, 1120, 880, 0.9); cup(c, 1560, 900, 0.8, 621);
    tag(c, '4 JUNE 1942 · DINING CAR', 1500, 640, 36, PS(2) + 0.3);
  });
  S(3, (c, lt) => { // the only tape like it
    bg(c, 'shelf', C.slate, 'top', 0.4);
    for (let r = 0; r < 3; r++) { c.fillStyle = C.woodD; c.fillRect(100, 340 + r * 260, 1720, 22); }
    const lbl = ['SPEECH 1933', 'RALLY 1934', 'SPEECH 1936', 'RALLY 1938', 'SPEECH 1939', 'RADIO 1940', 'SPEECH 1941', 'RALLY 1935', 'SPEECH 1937', 'RADIO 1938'];
    let n = 0;
    for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) {
      const x = 220 + i * 240, y = 250 + r * 260, special = r === 1 && i === 3;
      const lift = special ? eio(seg(NOW, P(3, 'only'), P(3, 'only') + 0.6)) : 0;
      withS(c, x, y - lift * 40, 1 + lift * 0.45, (c) => {
        c.fillStyle = special ? '#4a3a2a' : '#5e646b'; c.beginPath(); c.arc(0, 0, 80, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 4; c.stroke();
        c.fillStyle = special ? C.red : C.paperL; c.fillRect(-70, 70, 140, 40); c.strokeRect(-70, 70, 140, 40);
        txt(c, special ? 'PRIVATE 1942' : lbl[n % lbl.length], 0, 90, 20, { f: F.mono, c: special ? C.paperL : C.ink, maxW: 130 });
        if (!special) waveform(c, -50, 0, 100, 60, 1, 'rgba(233,224,201,0.8)', { shout: 1, step: 6 });
        else waveform(c, -50, 0, 100, 40, 0.5, 'rgba(233,224,201,0.9)', { step: 6 });
      });
      n++;
    }
    stamp(c, '1 OF 1', 1500, 560, 80, P(3, 'know'), { rot: 0.12 });
  });
  S(4, (c, lt) => { // the SS wanted it destroyed
    bg(c, 'ssd', C.slateD, 'left', 0.6);
    person(c, 'ss', 520, H0 + 40, 1.25, { face: 1, stern: 1, frown: 1, arm: { type: 'point', to: [420, -330], rot: -0.1 } });
    canister(c, 1350, 560, 1.0, { lid: 1, tape: 1 });
    stamp(c, 'DESTROY', 1350, 560, 120, P(4, 'destroyed'), { rot: -0.16 });
  });
  S(5, (c, lt) => { // sealed in a box for fifteen years
    bg(c, 'seal', C.slate, 'radial', 0.45);
    const tL = P(5, 'sealed'), lid = 1 - eio(seg(NOW, tL - 0.6, tL));
    canister(c, 760, 600, 1.15, { lid, tape: 1, seal: eio(seg(NOW, tL + 0.1, tL + 0.6)) });
    stamp(c, 'SEALED', 760, 360, 90, tL + 0.4, { rot: -0.08 });
    const tf = P(5, 'fifteen'), yrs = Math.floor(clamp((NOW - tf + 0.4) / 0.9) * 15);
    if (NOW > tf - 0.4) { txt(c, String(yrs), 1450, 520, 300, { f: F.serif, mis: true }); txt(c, 'YEARS', 1450, 720, 90, { a: fadeIn(tf) }); }
  });
  S(6, (c, lt) => { // today, we open that box
    darkbg(c, 'openbox', '#2a2e35');
    const tO = P(6, 'open'), lid = eio(seg(NOW, tO - 0.2, tO + 0.8));
    if (lid > 0) { c.save(); const g = c.createRadialGradient(W0 / 2, 560, 20, W0 / 2, 560, 700); g.addColorStop(0, `rgba(240,220,170,${0.55 * lid})`); g.addColorStop(1, 'rgba(240,220,170,0)'); c.fillStyle = g; c.fillRect(0, 0, W0, H0); c.restore(); }
    canister(c, W0 / 2, 640, 1.3, { lid, tape: 1 });
    tag(c, 'CASE FILE  1942-06-04  ·  YLE ARCHIVE', W0 / 2, 180, 40, PS(6) + 0.2, { fill: '#c9ad78' });
  }, { zoom: 0.08 });
  S(7, (c, lt) => { // engineer vs most rehearsed voice
    bg(c, 'vs', C.slate, 'radial', 0.4);
    person(c, 'damen', 470, H0 + 40, 1.05, { face: 1, look: 0.4 });
    person(c, 'hitler', 1450, H0 + 40, 1.05, { face: -1, talk: 1, arm: { type: 'fist', to: [300, -560 + Math.abs(Math.sin(NOW * 3)) * 60] } });
    podium(c, 1450, 1060, 0.9);
    tag(c, 'FINNISH RADIO ENGINEER', 470, 200, 36, P(7, 'finnish'));
    tag(c, 'MOST REHEARSED VOICE', 1450, 150, 36, P(7, 'rehearsed'), { fill: '#e8c9c2' });
    stamp(c, 'OFF SCRIPT', W0 / 2, 560, 76, P(7, 'off'), { rot: -0.12 });
  });
  S(8, (c, lt) => { // what he admitted: transcript with redactions lifting
    bg(c, 'tr', C.earth, 'bottom', 0.4);
    card(c, W0 / 2, 560, 1200, 820, -0.02, 30, { lines: 1, draw: (c) => {
      txt(c, 'TRANSCRIPT · DINING CAR · 4.6.1942', -540, -360, 30, { f: F.mono, al: 'left', c: C.red });
      const L = ['H: ...the Soviets had armament beyond', 'anything we imagined. Thirty-five', 'thousand tanks. If anyone had told me...', 'H: ...our army was built for good', 'weather. You cannot wage war in winter...'];
      L.forEach((s, i) => { txt(c, s, -540, -256 + i * 88, 40, { f: F.mono, al: 'left' }); redact(c, -548, -282 + i * 88, 1060, 52, -5, { lift: P(8, 'admitted') + i * 0.18 }); });
    } });
    stamp(c, 'WHAT HE ADMITTED', 1400, 900, 60, P(8, 'tape'), { rot: -0.08 });
  });
  S(9, (c, lt) => { // how normal it sounds
    darkbg(c, 'norm', '#2a2e35');
    person(c, 'hitler', 560, H0 + 40, 1.2, { face: 1, talk: 0.5 });
    waveform(c, 1000, 520, 820, 200, 0.45, 'rgba(233,224,201,0.85)', { speed: 0.5 });
    headline(c, 'HOW NORMAL', 1410, 300, 110, P(9, 'normal') - 0.1, { c: C.paperL, mis: C.red, maxW: 820 });
    headline(c, 'IT SOUNDS', 1410, 760, 110, P(9, 'sounds') - 0.1, { c: C.paperL, mis: C.red, maxW: 820 });
  });

  // ================= CHAPTER 1 =================
  S(10, chap(1), { hard: 1, card: 1, nohud: 1 });
  S(11, (c, lt) => { // you've heard the voice: shouting waveform
    darkbg(c, 'shout', '#2b2f36');
    person(c, 'hitler', 640, H0 + 40, 1.25, { face: 1, talk: 1, stern: 1, arm: { type: 'fist', to: [380, -560 + Math.abs(Math.sin(NOW * 4)) * 90] } });
    podium(c, 640, 1080, 1.0);
    waveform(c, 1050, 480, 780, 520, 1, C.red, { shout: 1, speed: 1.4 });
    headline(c, 'EVERYONE HAS', 1440, 160, 84, P(11, 'everyone'), { c: C.paperL, mis: C.red, maxW: 760 });
  });
  S(12, (c, lt) => { // shouting, fist, crowd roaring
    bg(c, 'rally', C.slateD, 'top', 0.65);
    const tf = P(12, 'fist'), bang = tf + 0.25, hit = NOW > bang && NOW < bang + 0.15;
    person(c, 'hitler', 960, 800, 1.0, { face: 1, talk: 1, stern: 1, arm: { type: 'fist', to: [300, NOW < bang ? -560 : lerp(-260, -560, clamp((NOW - bang - 0.3) / 0.6) * Math.abs(Math.sin(NOW * 3)))] } });
    podium(c, 960, 870, 0.9);
    if (hit) { c.strokeStyle = C.red; c.lineWidth = 10; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; c.beginPath(); c.moveTo(1200 + Math.cos(a) * 60, 580 + Math.sin(a) * 40); c.lineTo(1200 + Math.cos(a) * 130, 580 + Math.sin(a) * 90); c.stroke(); } }
    if (NOW > P(12, 'crowd') - 0.3) crowd(c, 900, 3, NOW * (1 + seg(NOW, P(12, 'roaring'), P(12, 'roaring') + 0.5)));
    tag(c, 'THE STAGE VOICE', 360, 180, 40, PS(12) + 0.1);
  });
  S(13, (c, lt) => { // hundreds of speeches recorded: discs stack + counter
    bg(c, 'disc', C.slate, 'radial', 0.4);
    const n = Math.floor(clamp((NOW - PS(13)) / 2.0) * 120);
    for (let i = 0; i < n; i++) { const r = H.rng(i + 5), x = 200 + (i % 15) * 108 + r.range(-10, 10), y = 900 - Math.floor(i / 15) * 90; c.fillStyle = i % 4 ? '#30343a' : '#5a3a30'; c.beginPath(); c.ellipse(x, y, 50, 18, 0, 0, TAU); c.fill(); c.fillStyle = C.paperL; c.beginPath(); c.ellipse(x, y, 14, 5, 0, 0, TAU); c.fill(); }
    headline(c, 'HUNDREDS', W0 / 2, 170, 150, P(13, 'hundreds'));
    tag(c, 'RECORDED SPEECHES', W0 / 2, 300, 40, P(13, 'recorded'));
  });
  S(14, (c, lt) => { // radio, newsreels, loudspeakers
    bg(c, 'media', C.earth, 'bottom', 0.4);
    const t1 = P(14, 'radio') - 0.1, t2 = P(14, 'newsreels') - 0.1, t3 = P(14, 'loudspeakers') - 0.1;
    withS(c, 360, 560, popS(t1), (c) => radioSet(c, 0, 0, 1.0));
    withS(c, 960, 520, popS(t2), (c) => { filmStrip(c, 0, 0, 520, 300, 580, (c, fw, fh, i) => { person(c, 'hitler', 0, fh / 2, 0.22, { face: 1, talk: 1, sil: '#3b3f46' }); }); });
    withS(c, 1560, 820, popS(t3), (c) => horn(c, 0, 0, 1.2));
    [['RADIO', 360, t1], ['NEWSREELS', 960, t2], ['LOUDSPEAKERS', 1560, t3]].forEach(([s, x, t0]) => headline(c, s, x, 930, 60, t0 + 0.15, { maxW: 520 }));
  });
  S(15, (c, lt) => { // the People's Receiver in every home
    bg(c, 'home', C.earth, 'radial', 0.4);
    // a family listening (silhouettes) around the radio on a table
    poly(c, [[560, 800], [1360, 800], [1360, 840], [560, 840]], C.wood, 980, { lw: 5 }); poly(c, [[620, 840], [660, 840], [660, 1080], [620, 1080]], C.woodD, 981, { lw: 4 }); poly(c, [[1260, 840], [1300, 840], [1300, 1080], [1260, 1080]], C.woodD, 982, { lw: 4 });
    radioSet(c, 960, 560, 1.15);
    person(c, 'finn', 300, H0 + 60, 0.75, { face: 1, sil: C.slateD, nod: 0.3 }); person(c, 'damen', 1640, H0 + 60, 0.8, { face: -1, sil: C.slateD, nod: 0.2 });
    tag(c, 'VOLKSEMPFÄNGER · "PEOPLE’S RECEIVER"', 960, 140, 38, P(15, 'peoples') - 0.2);
    stamp(c, '76 MARKS', 1520, 380, 60, P(15, 'cheap'), { rot: 0.12 });
    tag(c, 'EVERY HOME COULD TUNE IN', 960, 960, 38, P(15, 'every'), { fill: '#e8c9c2' });
  });
  S(16, (c, lt) => { // but that voice was a performance: curtains
    darkbg(c, 'stage', '#2a2724');
    c.save(); const g = c.createRadialGradient(960, 520, 50, 960, 520, 520); g.addColorStop(0, 'rgba(240,220,170,0.45)'); g.addColorStop(1, 'rgba(240,220,170,0)'); c.fillStyle = g; c.fillRect(0, 0, W0, H0); c.restore();
    person(c, 'hitler', 960, 820, 0.85, { face: 1, talk: 1, arm: { type: 'flat', to: [320, -480 + Math.sin(NOW * 2.5) * 40], rot: -0.6 } });
    podium(c, 960, 880, 0.8);
    curtain(c, eio(seg(NOW, PS(16), PS(16) + 0.8)));
    stamp(c, 'PERFORMANCE', 960, 200, 90, P(16, 'performance'), { rot: -0.06 });
  });
  S(17, (c, lt) => { // rehearsed carefully: script pages with marks
    bg(c, 'reh', C.earth, 'radial', 0.4);
    card(c, 760, 560, 900, 800, -0.04, 40, { lines: 1, draw: (c) => {
      txt(c, 'SPEECH · DRAFT 7', -400, -350, 34, { f: F.mono, al: 'left', c: C.red });
      for (let j = 0; j < 9; j++) { c.fillStyle = 'rgba(31,36,45,0.7)'; c.fillRect(-400, -250 + j * 66, 760 - (j % 3) * 120, 16); }
      marker(c, 'under', -400, -200, 520, 0, P(17, 'rehearsed'), { lw: 7 }); marker(c, 'circle', 120, 10, 120, 50, P(17, 'carefully'), { lw: 7 }); marker(c, 'under', -400, 130, 640, 0, P(17, 'carefully') + 0.4, { lw: 7 });
      txt(c, 'pause here!', 200, 260, 44, { f: F.hand, c: C.red, a: fadeIn(P(17, 'carefully') + 0.6), rot: -0.08 });
    } });
    // a metronome ticking
    withS(c, 1500, 820, 1, (c) => { poly(c, [[-110, 0], [110, 0], [50, -420], [-50, -420]], C.wood, 990, { lw: 5 }); c.save(); c.translate(0, -40); c.rotate(Math.sin(NOW * 4.2) * 0.45); c.strokeStyle = C.ink; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -340); c.stroke(); c.fillStyle = C.red; c.fillRect(-24, -260, 48, 36); c.restore(); });
  });
  S(18, (c, lt) => { // photographer's contact sheet of poses
    bg(c, 'poses', C.slateD, 'radial', 0.55);
    const poses = [[300, -400, 'flat', -0.6], [380, -560, 'fist', 0], [200, -640, 'flat', -1.2], [330, -260, 'fist', 0.2], [420, -470, 'point', -0.3], [260, -520, 'flat', -0.9]];
    poses.forEach((ps, i) => {
      const x = 380 + (i % 3) * 580, y = 330 + Math.floor(i / 3) * 430, t0 = P(18, 'pictures') + i * 0.38;
      if (NOW < t0) return;
      const fl = NOW - t0 < 0.12; if (NOW - t0 < 0.05) ev('shutter', t0);
      c.save(); c.translate(x, y); c.rotate((i % 2 ? 0.02 : -0.02));
      c.fillStyle = '#1d2026'; c.fillRect(-250, -190, 500, 380);
      c.fillStyle = fl ? '#fdf8ea' : '#cfc6ad'; c.fillRect(-230, -170, 460, 340);
      c.save(); c.beginPath(); c.rect(-230, -170, 460, 340); c.clip(); person(c, 'hitler', -40, 280, 0.62, { face: 1, talk: 0.6, sil: '#3a3e44', arm: { type: ps[2], to: [ps[0], ps[1]], rot: ps[3] } }); c.restore();
      txt(c, String(i + 1).padStart(2, '0'), -200, 160, 26, { f: F.mono, c: C.paperL });
      c.restore();
    });
    marker(c, 'circle', 380 + 580, 330, 270, 205, P(19, 'powerful') - 0.2, { lw: 10 });
    tag(c, 'WHICH LOOKS POWERFUL?', 1340, 960, 36, P(19, 'which'), { fill: '#e8c9c2' });
  });
  S(20, (c, lt) => { // asked for photos destroyed; they weren't
    bg(c, 'env', C.earth, 'radial', 0.45);
    const tw0 = P(20, 'werent'), slide = eio(seg(NOW, tw0 - 0.1, tw0 + 0.6));
    for (let i = 0; i < 3; i++) withS(c, 900 + i * 40 + slide * (i * 160 - 80), 400 - slide * (160 + i * 30), 1, (c) => { c.save(); c.rotate((i - 1) * 0.12 * slide); c.fillStyle = '#1d2026'; c.fillRect(-170, -130, 340, 260); c.fillStyle = '#cfc6ad'; c.fillRect(-155, -115, 310, 230); c.beginPath(); c.rect(-155, -115, 310, 230); c.clip(); person(c, 'hitler', -20, 200, 0.42, { sil: '#3a3e44', arm: { type: 'flat', to: [260, -480 + i * 60], rot: -0.7 } }); c.restore(); });
    poly(c, [[560, 420], [1360, 420], [1360, 900], [560, 900]], '#c9ad78', 995, { lw: 6, ht: shade(560, 420, 800, 480, '#8a6c44', 'bottom', 0.4, 10) });
    line(c, [[560, 420], [960, 660], [1360, 420]], 5, C.ink, 996);
    stamp(c, 'DESTROY', 960, 760, 80, P(20, 'destroyed') - 0.1, { rot: -0.1 });
    stamp(c, 'SURVIVED', 1520, 260, 70, tw0 + 0.3, { rot: 0.14, c: C.slateD });
  });
  S(21, (c, lt) => { // every public word planned
    bg(c, 'plan', C.slate, 'bottom', 0.45);
    withS(c, 960, 700, 1, (c) => {
      poly(c, [[-420, -40], [420, -40], [460, 260], [-460, 260]], '#2e3136', 997, { lw: 6, ht: shade(-460, -40, 920, 300, '#000', 'bottom', 0.5, 10) });
      poly(c, [[-330, -420], [330, -420], [330, -40], [-330, -40]], C.paperL, 998, { lw: 4 });
      const hop = Math.abs(Math.sin(NOW * 18)) * 6; for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) { c.fillStyle = '#1d2026'; c.beginPath(); c.arc(-330 + i * 60, 40 + r * 60 + (i % 3 === Math.floor(NOW * 9) % 3 ? hop : 0), 20, 0, TAU); c.fill(); }
      typeText(c, '09:00 RADIO ADDRESS', -300, -350, 34, PS(21));
      typeText(c, '11:30 REHEARSAL', -300, -280, 34, PS(21) + 0.6);
      typeText(c, '14:00 RALLY · 40 MIN', -300, -210, 34, P(21, 'planned') - 0.3);
    });
    headline(c, 'EVERY WORD PLANNED', 960, 140, 100, P(21, 'planned') - 0.1);
  });
  S(22, (c, lt) => { // private moments: no recording
    bg(c, 'priv', C.slateD, 'radial', 0.55);
    // a closed door with PRIVATE sign
    poly(c, [[300, 120], [860, 120], [860, 1000], [300, 1000]], C.wood, 1001, { lw: 6, ht: shade(300, 120, 560, 880, C.woodD, 'left', 0.6, 10) });
    poly(c, [[360, 200], [800, 200], [800, 520], [360, 520]], null, 1002, { lw: 4, stroke: C.woodD }); poly(c, [[360, 600], [800, 600], [800, 920], [360, 920]], null, 1003, { lw: 4, stroke: C.woodD });
    c.fillStyle = C.mus; c.beginPath(); c.arc(790, 580, 20, 0, TAU); c.fill();
    tag(c, 'PRIVATE', 580, 360, 54, P(22, 'private') - 0.1, { rot: -0.04 });
    mic(c, 1380, 500, 1.6);
    if (NOW > P(22, 'nobody')) { const p = eo(seg(NOW, P(22, 'nobody'), P(22, 'nobody') + 0.35)); c.save(); c.strokeStyle = C.red; c.lineWidth = 28; c.beginPath(); c.arc(1380, 460, 250, -Math.PI / 2, -Math.PI / 2 + TAU * p); c.stroke(); if (p > 0.6) { c.beginPath(); c.moveTo(1380 - 176, 460 - 176); c.lineTo(1380 - 176 + 352 * clamp((p - 0.6) / 0.4), 460 - 176 + 352 * clamp((p - 0.6) / 0.4)); c.stroke(); } c.restore(); }
    tag(c, 'NO RECORDING ALLOWED', 1380, 900, 40, P(22, 'record'), { fill: '#e8c9c2' });
  });
  S(23, (c, lt) => { // hours of tape, one empty slot
    bg(c, 'slot', C.slate, 'top', 0.45);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) {
      const x = 330 + i * 250, y = 330 + r * 340, empty = r === 1 && i === 4;
      if (empty) { c.save(); c.setLineDash([16, 12]); c.strokeStyle = C.red; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 95, 0, TAU); c.stroke(); c.restore(); txt(c, '?', x, y + 6, 130 + Math.sin(NOW * 4) * 8, { f: F.serif, c: C.red }); continue; }
      c.fillStyle = '#5e646b'; c.beginPath(); c.arc(x, y, 95, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 4; c.stroke();
      waveform(c, x - 60, y, 120, 80, 1, 'rgba(233,224,201,0.85)', { shout: 1, step: 7 });
    }
    tag(c, 'JUST TALKING: NO RECORD', 1330, 930, 40, PS(24), { fill: '#e8c9c2' });
    headline(c, 'HOURS OF SHOUTING', 760, 930, 70, P(23, 'hours'), { maxW: 900 });
  });
  S(25, (c, lt) => { // until a birthday party in Finland: zoom to Finland
    const cam = mapScene(c, lt, 2.6, CAM.eu, CAM.fin, { labels: [[26, 63.5, 'FINLAND', 46], [13, 51.5, 'GERMANY', 40], [36, 58, 'SOVIET UNION', 40]] });
    const [x, y] = proj(cam, CITY.imatra[0], CITY.imatra[1]);
    withS(c, x, y - 70, popS(P(25, 'birthday')) * 0.32, (c) => cake(c, 0, 0, 1));
    tag(c, 'BIRTHDAY PARTY', x - 40, y + 70, 36, P(25, 'party'), { al: 'right' });
  }, { zoom: 0.02 });

  // ================= CHAPTER 2 =================
  S(26, chap(2), { hard: 1, card: 1, nohud: 1 });
  S(27, (c, lt) => { // rewind to November 1939
    bg(c, 'rew', C.slate, 'radial', 0.45);
    const t1 = P(27, 'november'), flips = ['JUN 1942', 'JAN 1942', 'JUN 1941', 'JAN 1941', 'JUN 1940', 'JAN 1940', 'NOV 1939'];
    const k = Math.min(flips.length - 1, Math.floor(clamp((NOW - P(27, 'rewind')) / (t1 - P(27, 'rewind') + 0.3)) * (flips.length - 1)));
    if (NOW > P(27, 'rewind')) { const ph = (NOW * 8) % 1; if (k < flips.length - 1) { calendarPage(c, 960, 560, 1.4, flips[k].slice(0, 3), flips[k].slice(4), 660); withS(c, 960 - ph * 400, 560 - ph * 300, 1.4, (c) => { c.rotate(-ph * 0.8); calendarPage(c, 0, 0, 1, flips[k + 1 < flips.length ? k : k].slice(0, 3), flips[k].slice(4), 661); }); } else calendarPage(c, 960, 560, 1.4, 'NOVEMBER', '1939', 662, { bs: 150 }); }
    else calendarPage(c, 960, 560, 1.4, 'JUNE', '1942', 663);
    txt(c, '◀◀ REWIND', 300, 160, 60, { c: C.red, a: 0.6 + 0.4 * Math.sin(NOW * 6) });
  });
  S(28, (c, lt) => { // the Soviet Union attacks Finland
    const cam = mapScene(c, lt, 3, CAM.fin, CAM.north, { labels: [[25.5, 63.5, 'FINLAND', 44], [36, 61.5, 'SOVIET UNION', 44]] });
    const ta = P(28, 'attacks');
    [[[33, 63], [31, 63.2], [28.8, 63.5]], [[31.5, 66.5], [30.5, 66], [28, 65.6]], [[30.6, 59.6], [29.8, 60.3], [28.7, 60.8]], [[33, 69], [31.5, 68.7], [29.5, 68.4]]].forEach((pts, i) => mapArrow(c, cam, pts, seg(NOW, ta - 0.2 + i * 0.15, ta + 0.9 + i * 0.15), '#b25a48', 26));
    tag(c, '30 NOVEMBER 1939', 1500, 200, 38, PS(28) + 0.2);
  });
  S(29, (c, lt) => { // buffer for Leningrad, ~30 km
    const cam = mapScene(c, lt, 6.3, CAM.karelia, CAM.lenin, { cities: [['leningrad', 'LENINGRAD', 1], ['viipuri', 'VIIPURI', -1]], labels: [[26.9, 61.4, 'FINLAND', 40], [32.2, 60.4, 'USSR', 40]] });
    const tb = P(29, 'thirty'), [x1, y1] = proj(cam, 30.3, 59.94), [x2, y2] = proj(cam, 29.6, 60.2);
    if (NOW > tb - 0.2) { const p = eo(seg(NOW, tb - 0.2, tb + 0.5)); c.save(); c.strokeStyle = C.red; c.lineWidth = 8; c.setLineDash([18, 10]); c.beginPath(); c.moveTo(x1, y1); c.lineTo(lerp(x1, x2, p), lerp(y1, y2, p)); c.stroke(); c.restore(); if (p > 0.9) tag(c, '≈ 30 KM', (x1 + x2) / 2 + 60, (y1 + y2) / 2 + 70, 44, tb + 0.4, { fill: '#e8c9c2' }); }
    card(c, 420, 830, 640, 230, -0.03, 50, { draw: (c) => { txt(c, 'MOSCOW SAYS:', -280, -60, 30, { f: F.mono, al: 'left', c: C.red }); txt(c, '"A BUFFER TO PROTECT', -280, 0, 40, { f: F.serif, al: 'left' }); txt(c, 'LENINGRAD"', -280, 52, 40, { f: F.serif, al: 'left' }); } });
  }, { zoom: 0.02 });
  S(30, (c, lt) => { // under 4 million people, says no
    bg(c, 'pop', C.slate, 'radial', 0.4);
    const tf = P(30, 'four');
    const nF = Math.floor(clamp((NOW - tf + 0.3) / 0.6) * 4);
    for (let i = 0; i < nF; i++) figure(c, 260 + i * 120, 760, 0.8, '#5a6a72');
    txt(c, 'FINLAND', 440, 840, 56); txt(c, 'UNDER 4 MILLION', 440, 900, 34, { f: F.mono, a: fadeIn(tf) });
    // USSR as a dense block of small figures
    if (NOW > tf + 0.2) { const p = seg(NOW, tf + 0.2, tf + 1.2); for (let r = 0; r < 6; r++) for (let i = 0; i < 16; i++) { if ((r * 16 + i) / 96 > p) continue; figure(c, 960 + i * 54, 380 + r * 82, 0.26, '#8a5446'); } txt(c, 'SOVIET UNION', 1370, 900, 56, { a: fadeIn(tf + 0.2) }); txt(c, 'ABOUT 170 MILLION', 1370, 960, 34, { f: F.mono, a: fadeIn(tf + 0.4) }); }
    stamp(c, 'NO.', 440, 400, 150, P(30, 'no'), { rot: -0.12 });
  });
  S(31, (c, lt) => { // the Winter War: skiers in snow
    bg(c, 'snow', C.slateL, 'top', 0.55);
    c.fillStyle = C.snow; c.beginPath(); c.moveTo(0, 760); c.quadraticCurveTo(960, 690, W0, 780); c.lineTo(W0, H0); c.lineTo(0, H0); c.fill();
    for (let i = 0; i < 9; i++) pine(c, 80 + i * 230, 760 + (i % 2) * 20, 1.2 + (i % 3) * 0.2, '#4c5a58', 710 + i);
    for (let i = 0; i < 4; i++) figure(c, ((i * 380 + NOW * 90) % (W0 + 300)) - 150, 900 + (i % 2) * 40, 0.9, '#46525c', { walk: 0.9, seed: i * 0.3, ski: 1, helmet: 1 });
    snow(c, NOW, 220, 1.2);
    headline(c, 'THE WINTER WAR', 960, 200, 130, P(31, 'winter') - 0.2, { c: C.ink });
    const t3 = P(32, 'three'), days = Math.floor(clamp((NOW - t3 + 0.3) / 1.0) * 105);
    if (NOW > t3 - 0.3) tag(c, days + ' DAYS  ·  DOWN TO −40°C', 960, 340, 44, t3 - 0.3, { rate: 0.0001 });
  });
  S(33, (c, lt) => { // lose a tenth of their land
    const cam = mapScene(c, lt, 3.7, CAM.fin, { lon: 28.5, lat: 62, z: 95 }, { over: [{ k: 'ceded', fill: 'rgba(166,58,48,0.35)', hatch: C.red, a: eio(seg(NOW, P(33, 'lose') - 0.2, P(33, 'lose') + 0.5)), edge: C.red }], labels: [[25.5, 63.2, 'FINLAND', 40]] });
    tag(c, '≈ 1/10 OF FINLAND’S LAND LOST', 1250, 880, 44, P(33, 'tenth'), { fill: '#e8c9c2' });
    tag(c, 'PEACE OF MOSCOW · MARCH 1940', 600, 180, 34, P(33, 'peace'));
  });
  S(34, (c, lt) => { // Karelia and Viipuri
    const cam = mapScene(c, lt, 3.4, { lon: 28.5, lat: 62, z: 95 }, CAM.karelia, { over: [{ k: 'ceded', fill: 'rgba(166,58,48,0.35)', hatch: C.red, edge: C.red }], cities: [['viipuri', 'VIIPURI', -1], ['imatra', 'Imatra', 1]], labels: [[30.8, 61.6, 'KARELIA', 50, C.redD]] });
    const [x, y] = proj(cam, CITY.viipuri[0], CITY.viipuri[1]); marker(c, 'circle', x, y, 90, 70, P(34, 'viipuri') - 0.1, { lw: 9 });
  }, { zoom: 0.02 });
  S(35, (c, lt) => { // jump to June 1941
    bg(c, 'j41', C.slate, 'radial', 0.45);
    const tj = P(35, 'june'); const ph = clamp((NOW - P(35, 'jump')) / 0.9);
    if (ph < 1) { calendarPage(c, 960, 560, 1.4, 'MARCH', '1940', 664); withS(c, 960 + eio(ph) * 900, 560 - eio(ph) * 500, 1.4, (c) => { c.rotate(eio(ph) * 1.1); calendarPage(c, 0, 0, 1, 'MARCH', '1940', 665); }); }
    else calendarPage(c, 960, 560, 1.4, 'JUNE', '1941', 666);
    txt(c, 'FAST FORWARD ▶▶', 1560, 160, 54, { c: C.red, a: 0.6 + 0.4 * Math.sin(NOW * 6) });
  });
  S(36, (c, lt) => { // Germany invades the Soviet Union
    const cam = mapScene(c, lt, 3.4, CAM.eu, CAM.east, { labels: [[12, 51, 'GERMANY', 40], [37, 55, 'SOVIET UNION', 46]] });
    const ti = P(36, 'invades');
    [[[21, 54.3], [26, 56], [30, 58.5]], [[22, 52.5], [28, 54], [34, 55]], [[23, 50.5], [28, 50.2], [32, 50]], [[26, 47.8], [30, 47.6], [33, 47]]].forEach((pts, i) => mapArrow(c, cam, pts, seg(NOW, ti - 0.2 + i * 0.12, ti + 1.2 + i * 0.12), C.slate, 28));
    tag(c, '22 JUNE 1941 · OPERATION BARBAROSSA', 760, 960, 36, PS(36) + 0.2);
  });
  S(37, (c, lt) => { // Finland at war with the Soviets again
    const cam = mapScene(c, lt, 4, CAM.north, CAM.fin, { labels: [[25.5, 63.5, 'FINLAND', 44], [35, 63, 'USSR', 44]] });
    const tw0 = P(37, 'war');
    [[[27.5, 61.3], [29, 61.4], [30.8, 61.8]], [[28.5, 63], [30.5, 63.1], [32.5, 63]]].forEach((pts, i) => mapArrow(c, cam, pts, seg(NOW, tw0 - 0.3 + i * 0.2, tw0 + 0.8 + i * 0.2), '#7b8a7a', 26));
    tag(c, 'DAYS LATER · 25 JUNE 1941', 1450, 200, 36, P(37, 'days'));
  });
  S(38, (c, lt) => { // stated aim: win back land
    const cam = mapScene(c, lt, 3.6, { lon: 28.5, lat: 62, z: 95 }, { lon: 29.2, lat: 61.6, z: 120 }, { over: [{ k: 'ceded', fill: 'rgba(166,58,48,0.3)', hatch: C.red, a: 1 - seg(NOW, P(38, 'win'), P(38, 'lost')), edge: C.red }, { k: 'ceded', fill: 'rgba(211,211,196,0.9)', a: seg(NOW, P(38, 'win'), P(38, 'lost')) }], labels: [[26.4, 62.8, 'FINLAND', 42]] });
    card(c, 1400, 840, 760, 220, 0.02, 60, { draw: (c) => { txt(c, 'FINLAND’S STATED AIM:', -330, -50, 30, { f: F.mono, al: 'left', c: C.red }); txt(c, '"WIN BACK WHAT WE LOST"', -330, 20, 46, { f: F.serif, al: 'left', maxW: 660 }); } });
  }, { zoom: 0.02 });
  S(39, (c, lt) => { // not allies, just same enemy
    bg(c, 'side', C.slate, 'bottom', 0.45);
    figure(c, 640 + Math.sin(NOW) * 6, 920, 1.6, '#6b7462', { walk: 0.8, helmet: 1, rifle: 1 }); figure(c, 1300 + Math.sin(NOW) * 6, 920, 1.6, '#4f5560', { walk: 0.8, seed: 0.5, helmet: 1, rifle: 1 });
    c.save(); c.setLineDash([24, 16]); c.strokeStyle = C.red; c.lineWidth = 8; c.beginPath(); c.moveTo(970, 260); c.lineTo(970, 1000); c.stroke(); c.restore();
    txt(c, 'FINLAND', 640, 1010, 50); txt(c, 'GERMANY', 1300, 1010, 50);
    stamp(c, 'NOT ALLIES', 970, 200, 80, P(39, 'not') - 0.1, { rot: -0.06 });
    tag(c, 'SAME ENEMY · SAME TIME', 970, 330, 38, P(39, 'same'));
  });
  S(40, (c, lt) => { // co-belligerents: dictionary card
    bg(c, 'dict', C.earth, 'radial', 0.4);
    card(c, 960, 560, 1300, 560, -0.015, 70, { draw: (c) => {
      txt(c, 'co-bel·lig·er·ent', -560, -160, 96, { f: F.serif, al: 'left' });
      txt(c, '(noun)', -560, -70, 40, { f: F.serifR, al: 'left', c: C.slateD });
      txt(c, 'a country fighting the same enemy,', -560, 40, 48, { f: F.serifR, al: 'left' });
      txt(c, 'but not formally its partner’s ally.', -560, 110, 48, { f: F.serifR, al: 'left' });
      marker(c, 'under', -560, -100, 760, 0, P(40, 'cobelligerents') + 0.3, { lw: 9 });
    } });
    txt(c, 'very diplomatic.', 1450, 900, 60, { f: F.hand, c: C.red, a: fadeIn(P(41, 'diplomatic') - 0.1), rot: -0.06 });
  }, { cutAt: 40 });
  S(42, (c, lt) => { // Moscow saw it differently
    const cam = mapScene(c, lt, 5.1, CAM.east, { lon: 30, lat: 58, z: 36 }, { labels: [[26, 63.5, 'FINLAND', 40], [12, 51, 'GERMANY', 38], [40, 57, 'USSR', 46]] });
    const tp = P(42, 'part');
    [[[28, 63], [31, 62.5], [34, 62]], [[22, 53], [28, 54.5], [34, 55]]].forEach((pts, i) => mapArrow(c, cam, pts, seg(NOW, tp - 0.6 + i * 0.2, tp + 0.4 + i * 0.2), '#7c6a5a', 26));
    card(c, 1420, 860, 760, 220, 0.02, 80, { draw: (c) => { txt(c, 'MOSCOW’S VIEW:', -330, -50, 30, { f: F.mono, al: 'left', c: C.red }); txt(c, '"PART OF THE INVASION"', -330, 20, 46, { f: F.serif, al: 'left', maxW: 660 }); } });
  });
  S(43, (c, lt) => { // Mannerheim introduced
    bg(c, 'mann', C.slate, 'right', 0.5);
    person(c, 'mann', 620, H0 + 40, 1.25, { face: 1, look: 0.2 });
    card(c, 1380, 520, 760, 620, 0.025, 90, { lines: 1, draw: (c) => {
      txt(c, 'PERSONNEL FILE', -330, -260, 30, { f: F.mono, al: 'left', c: C.red });
      typeText(c, 'C. G. E. MANNERHEIM', -330, -180, 48, P(44, 'carl'), { f: F.head, rate: 0.04 });
      typeText(c, 'BORN 1867', -330, -90, 36, P(44, 'mannerheim'));
      typeText(c, 'EX-GENERAL, RUSSIAN', -330, -20, 36, P(45, 'former'));
      typeText(c, 'IMPERIAL ARMY', -330, 40, 36, P(45, 'russian'));
      typeText(c, 'NOW: C-IN-C, FINLAND', -330, 120, 36, P(45, 'now'));
    } });
    stamp(c, 'COMMANDER-IN-CHIEF', 1380, 900, 50, P(45, 'commanderinchief'), { rot: -0.08 });
  });
  S(46, (c, lt) => { // turns 75: cake
    bg(c, 'cake', C.earth, 'radial', 0.4);
    cake(c, 960, 640, 1.3);
    headline(c, '4 JUNE 1942', 960, 160, 90, P(46, 'june') - 0.2);
    const t7 = P(46, 'seventyfive'); if (NOW > t7 - 0.2) { txt(c, '75', 960, 380, 220 * popS(t7 - 0.2), { f: F.serif, mis: true }); }
  });
  S(47, (c, lt) => { // made Marshal
    bg(c, 'marsh', C.slate, 'radial', 0.5);
    person(c, 'mann', 760, H0 + 40, 1.2, { face: 1, arm: { type: 'fist', to: [330, -420 + Math.sin(NOW * 1.5) * 10], rot: 0 } });
    // the baton in his hand
    c.save(); c.translate(760 + 330 * 1.2 * 1.06, H0 + 40 - 420 * 1.2 * 1.06); c.rotate(-0.7); poly(c, [[-14, -150], [14, -150], [14, 120], [-14, 120]], '#3c4b6a', 1100, { lw: 4 }); c.fillStyle = C.mus; c.fillRect(-18, -160, 36, 18); c.fillRect(-18, 110, 36, 18); c.restore();
    stamp(c, 'MARSHAL OF FINLAND', 1420, 520, 64, P(47, 'marshal') - 0.1, { rot: -0.1 });
  });
  S(48, (c, lt) => { // a message arrives
    bg(c, 'tele', C.earth, 'bottom', 0.45);
    card(c, 960, 560, 1250, 520, -0.02, 100, { fill: '#efe3c0', draw: (c) => {
      txt(c, 'TELEGRAM · 3 JUNE 1942 · SECRET', -560, -190, 32, { f: F.mono, al: 'left', c: C.red });
      typeText(c, 'GUEST ARRIVING TOMORROW BY AIR', -560, -60, 50, P(48, 'message') - 0.2, { rate: 0.04 });
      typeText(c, 'FOR THE MARSHAL’S BIRTHDAY STOP', -560, 30, 50, P(49, 'hitler') - 0.4, { rate: 0.04 });
      typeText(c, 'GUEST: ADOLF HITLER STOP', -560, 120, 50, P(49, 'party') - 0.6, { rate: 0.04 });
    } });
  }, { cutAt: 48 });
  S(50, (c, lt) => { // officially happy birthday: gift box
    bg(c, 'gift', C.slate, 'radial', 0.4);
    const wob = Math.sin(NOW * 3) * 0.04;
    withS(c, 700, 640, 1, (c) => { c.rotate(wob); poly(c, [[-220, -180], [220, -180], [220, 200], [-220, 200]], '#b9a07a', 1110, { lw: 6, ht: shade(-220, -180, 440, 380, C.earth, 'left', 0.5, 9) }); c.fillStyle = C.red; c.fillRect(-26, -180, 52, 380); c.fillRect(-220, -10, 440, 40); blob(c, [[0, -180], [-110, -280], [-60, -180]], C.red, 1111, { lw: 4 }); blob(c, [[0, -180], [110, -280], [60, -180]], C.red, 1112, { lw: 4 }); });
    tag(c, 'OFFICIALLY: "HAPPY BIRTHDAY"', 1300, 420, 44, P(50, 'officially'));
  });
  S(51, (c, lt) => { // really: keep Finland in the war
    const cam = mapScene(c, lt, 4, { lon: 20, lat: 58.5, z: 34 }, { lon: 20.5, lat: 58, z: 36 }, { labels: [[26, 63.5, 'FINLAND', 44], [12, 51.5, 'GERMANY', 40]] });
    const [fx, fy] = proj(cam, 26, 62.5), [gx, gy] = proj(cam, 13, 52.5), tk = P(51, 'keep');
    const p = eo(seg(NOW, tk - 0.3, tk + 0.5)), tight = Math.sin(NOW * 3) * 6;
    if (p > 0) { c.save(); c.strokeStyle = C.red; c.lineWidth = 10; c.beginPath(); c.moveTo(gx, gy); c.quadraticCurveTo((gx + fx) / 2, (gy + fy) / 2 + 80 - tight, lerp(gx, fx, p), lerp(gy, fy, p)); c.stroke(); c.restore(); }
    card(c, 1420, 880, 760, 210, 0.02, 110, { draw: (c) => { txt(c, 'HISTORIANS:', -330, -46, 30, { f: F.mono, al: 'left', c: C.red }); txt(c, 'KEEP FINLAND IN THE WAR', -330, 20, 44, { f: F.serif, al: 'left', maxW: 660 }); } });
  });

  // ================= CHAPTER 3 =================
  S(52, chap(3), { hard: 1, card: 1, nohud: 1 });
  S(53, (c, lt) => { // not at his HQ: moved to Imatra
    const cam = mapScene(c, lt, 4.2, CAM.fin, { lon: 28, lat: 61.5, z: 150 }, { cities: [['mikkeli', 'MIKKELI HQ', -1], ['imatra', 'IMATRA', 1]], labels: [[25.5, 62.7, 'FINLAND', 40]] });
    const [mx, my] = proj(cam, CITY.mikkeli[0], CITY.mikkeli[1]), [ix, iy] = proj(cam, CITY.imatra[0], CITY.imatra[1]);
    marker(c, 'cross', mx, my, 50, 50, P(53, 'headquarters') - 0.2, { lw: 14 });
    mapArrow(c, cam, [[27.27, 61.6], [28.2, 61.6], [28.75, 61.25]], seg(NOW, P(54, 'imatra') - 0.9, P(54, 'imatra')), C.red, 20);
  }, { cutAt: 53 });
  S(55, (c, lt) => { // private train parked on a siding
    bg(c, 'train', C.slateL, 'top', 0.4);
    for (let i = 0; i < 12; i++) pine(c, 40 + i * 170, 620 + (i % 3) * 14, 1.3 + (i % 2) * 0.3, '#4f5d5a', 720 + i);
    train(c, 640, 800, 1.0);
    if (!DRY) for (let i = 0; i < 5; i++) { const u = (NOW * 0.3 + i / 5) % 1; c.fillStyle = `rgba(233,224,201,${0.6 * (1 - u)})`; c.beginPath(); c.arc(1400 + u * 200, 520 - u * 300, 40 + u * 90, 0, TAU); c.fill(); }
    tag(c, 'MANNERHEIM’S PRIVATE TRAIN', 600, 180, 40, P(55, 'private') - 0.2);
    tag(c, 'A SIDING NEAR IMATRA', 1440, 960, 36, P(55, 'siding') - 0.3);
  });
  S(56, (c, lt) => { // plane lands at Immola
    bg(c, 'air', C.slateL, 'top', 0.45);
    c.fillStyle = '#9da38f'; c.fillRect(0, 760, W0, 320); c.fillStyle = '#6f7268'; c.fillRect(0, 820, W0, 90); c.fillStyle = C.paperL; for (let x = (NOW * -400) % 200; x < W0; x += 200) c.fillRect(x, 862, 100, 8);
    for (let i = 0; i < 10; i++) pine(c, 100 + i * 200, 760, 0.9, '#55635f', 740 + i);
    const tl = P(56, 'lands'), u = seg(NOW, PS(56) - 0.2, tl + 0.4), px = lerp(-200, 1000, eo(u)), py = lerp(380, 790, eio(clamp(u * 1.15)));
    plane(c, px, py, 1.15, lerp(0.12, 0, eio(u)));
    // windsock
    c.strokeStyle = C.ink; c.lineWidth = 6; c.beginPath(); c.moveTo(1700, 760); c.lineTo(1700, 560); c.stroke(); c.save(); c.translate(1700, 570); c.rotate(Math.sin(NOW * 2) * 0.12); poly(c, [[0, -20], [160, -12], [160, 12], [0, 20]], C.red, 1120, { lw: 4 }); c.restore();
    tag(c, 'IMMOLA AIRFIELD · 4 JUNE 1942', 960, 160, 40, P(56, 'immola') - 0.3);
  });
  S(57, (c, lt) => { // President Ryti
    bg(c, 'ryti', C.slate, 'left', 0.45);
    person(c, 'ryti', 700, H0 + 40, 1.2, { face: 1, look: 0.3 });
    tag(c, 'RISTO RYTI', 1400, 420, 64, P(57, 'risto') - 0.2);
    tag(c, 'PRESIDENT OF FINLAND', 1400, 540, 38, P(57, 'president'));
  });
  S(58, (c, lt) => { // Keitel
    bg(c, 'keit', C.slateD, 'right', 0.45);
    person(c, 'keitel', 1220, H0 + 40, 1.2, { face: -1, stern: 1 });
    tag(c, 'WILHELM KEITEL', 520, 420, 64, P(58, 'wilhelm') - 0.3);
    tag(c, 'FIELD MARSHAL, HITLER’S TOP COMMANDER', 560, 540, 34, P(58, 'top'));
  });
  S(59, (c, lt) => { // the sound engineer
    bg(c, 'damen', C.earth, 'left', 0.5);
    person(c, 'damen', 640, H0 + 40, 1.25, { face: 1, look: 0.5, nod: 0.2 });
    recorder(c, 1420, 860, 0.7, false);
    tag(c, 'SOUND ENGINEER · FINNISH NATIONAL RADIO (YLE)', 1300, 200, 34, P(59, 'sound'));
    if (NOW > PS(60) - 0.2) tag(c, 'THOR DAMEN', 1400, 400, 84, P(60, 'thor') - 0.2, { fill: '#e8c9c2' });
  }, { cutAt: 59 });
  S(61, (c, lt) => { // his job is simple: checklist
    bg(c, 'job', C.slate, 'radial', 0.4);
    clipboard(c, 760, 560, 1.15, [{ s: 'JOB: 4 JUNE', t: P(61, 'job') }, { s: '1. RECORD SPEECHES', t: P(62, 'record') - 0.1, check: P(62, 'radio') }, { s: '2. PACK UP', t: P(62, 'pack') - 0.1, check: 1e9 }]);
    person(c, 'damen', 1500, H0 + 40, 0.95, { face: -1, look: -0.4 });
  }, { cutAt: 61 });
  S(63, (c, lt) => { // mic on the luggage rack
    tableScene(c, null, { mic: false });
    const tp = P(63, 'places'), up = eio(seg(NOW, tp - 0.1, tp + 1.0));
    const mx = 1180, my = lerp(620, 230, up);
    mic(c, mx, my, 0.8);
    if (up < 1) drawArm(c, PEOPLE.damen, { type: 'fist', to: [mx - 40, my + 90], bend: 30 }, null, 1130);
    else line(c, [[mx, 108], [mx, 120]], 5, C.ink, 960);
    if (up >= 1) line(c, [[mx, 110], [1900, 90]], 4, C.ink, 1131);
    tableFront(c);
    marker(c, 'circle', mx, 140, 170, 90, P(63, 'luggage'), { lw: 9 });
    tag(c, 'LUGGAGE RACK', 1500, 300, 40, P(63, 'rack'));
  });
  S(64, (c, lt) => { // speeches: Hitler congratulates, Mannerheim replies
    tableScene(c);
    const tm = P(64, 'mannerheim'); person(c, 'mann', 520, 980, 0.95, { face: 1, talk: NOW > tm ? 1 : 0 });
    person(c, 'hitler', 1400, 980, 0.95, { face: -1, talk: NOW < tm ? 1 : 0, arm: NOW < tm ? { type: 'flat', to: [300, -150], rot: -0.4 } : null });
    tableFront(c); cup(c, 960, 900, 0.7, 622, false);
    if (NOW > PS(65) - 0.1) { tag(c, 'SPEECHES:  DONE', 960, 560, 54, PS(65) - 0.1, { fill: '#e8c9c2' }); marker(c, 'check', 1130, 530, 60, 30, P(65, 'done'), { lw: 10 }); }
  }, { cutAt: 64 });
  S(66, (c, lt) => { // doesn't switch it off
    darkbg(c, 'switch', '#2a2e35');
    recorder(c, 960, 560, 1.7, true);
    // hand hovering at the switch, then pulling away
    const ts = P(66, 'switch'), away = eio(seg(NOW, P(66, 'off'), P(66, 'off') + 0.6));
    c.save(); c.translate(200, H0 + 330); drawArm(c, PEOPLE.damen, { type: 'point', to: [lerp(330, 120, away), lerp(-470, -260, away)], bend: -60, rot: -0.5 }, null, 1140); c.restore();
    headline(c, 'HE LEFT IT ON', 960, 140, 110, P(66, 'off') + 0.1, { c: C.paperL, mis: C.red });
  }, { zoom: 0.07 });
  S(67, (c, lt) => { // strictly forbidden / no permission
    bg(c, 'rule', C.earth, 'radial', 0.4);
    card(c, 860, 560, 1100, 700, -0.025, 120, { lines: 1, draw: (c) => {
      txt(c, 'BROADCAST RULES · 1942', -480, -290, 34, { f: F.mono, al: 'left', c: C.red });
      txt(c, '§ 4.  Private conversation of', -480, -170, 44, { f: F.mono, al: 'left' });
      txt(c, 'state guests must NOT be recorded.', -480, -100, 44, { f: F.mono, al: 'left' });
      marker(c, 'under', -480, -60, 880, 0, P(67, 'strictly'), { lw: 8 });
      txt(c, 'PERMISSION GIVEN:', -480, 120, 44, { f: F.mono, al: 'left', a: fadeIn(P(68, 'permission') - 0.4) });
    } });
    stamp(c, 'FORBIDDEN', 1300, 300, 90, P(67, 'forbidden'), { rot: 0.1 });
    stamp(c, 'NONE', 1160, 680, 80, P(68, 'permission'), { rot: -0.12 });
  }, { cutAt: 67 });
  S(69, (c, lt) => { // lets the tape run: counter
    darkbg(c, 'run', '#2a2e35');
    recorder(c, 700, 560, 1.4, true);
    const sec = Math.max(0, NOW - P(69, 'tape') + 2); txt(c, '00:0' + Math.floor(sec) % 10, 1460, 500, 140, { f: F.mono, c: C.paperL });
    txt(c, 'TAPE COUNTER', 1460, 620, 34, { f: F.mono, c: C.slateL });
  });
  S(70, (c, lt) => { // coffee arrives, guests relax
    tableScene(c);
    person(c, 'ryti', 300, 1000, 0.75, { face: 1 }); person(c, 'mann', 760, 990, 0.85, { face: 1, nod: 0.3 }); person(c, 'keitel', 1620, 1000, 0.75, { face: -1 }); person(c, 'hitler', 1200, 990, 0.85, { face: -1, lean: 0.3 });
    tableFront(c);
    const tc = P(70, 'coffee'); [[520, 0], [980, 0.2], [1420, 0.4]].forEach(([x, d], i) => withS(c, x, 910, popS(tc + d) * 0.65, (c) => cup(c, 0, 0, 1, 623 + i)));
    tag(c, 'COFFEE', 960, 560, 50, tc - 0.1);
  }, { cutAt: 70 });
  S(71, (c, lt) => { // Hitler starts talking
    tableScene(c);
    person(c, 'hitler', 860, 1000, 1.15, { face: 1, talk: NOW > P(71, 'talking') - 0.2 ? 1 : 0, lean: 0.4, arm: { type: 'flat', to: [320, -200 + Math.sin(NOW * 2.2) * 30], rot: -0.3 } });
    tableFront(c); cup(c, 1320, 920, 0.8);
    waveform(c, 1200, 600, 560, 120, 0.5, C.slateD, { speed: 0.6 });
  });

  // ================= CHAPTER 4 =================
  S(72, chap(4), { hard: 1, card: 1, nohud: 1 });
  S(73, (c, lt) => { // monologue: speaking-time bars
    bg(c, 'mono', C.slate, 'radial', 0.4);
    headline(c, 'WHO TALKS?', 960, 140, 100, PS(73));
    const rows = [['HITLER', 1, '#6e6650', PS(73) + 0.4], ['MANNERHEIM', 0.03, '#66737f', P(74, 'mannerheim')], ['RYTI', 0.02, '#363b46', P(74, 'ryti')], ['KEITEL', 0.015, '#6a6f5d', P(74, 'keitel')]];
    rows.forEach(([nm, v, col, t0], i) => { const y = 330 + i * 160; txt(c, nm, 560, y, 50, { al: 'right' }); const p = eo(seg(NOW, t0, t0 + 1.2)); poly(c, [[600, y - 45], [600 + 1100 * v * p + 8, y - 45], [600 + 1100 * v * p + 8, y + 45], [600, y + 45]], col, 1150 + i, { lw: 4 }); });
    txt(c, 'which, honestly, tracks.', 1400, 980, 56, { f: F.hand, c: C.red, a: fadeIn(P(75, 'honestly') - 0.2), rot: -0.05 });
  }, { cutAt: 73 });
  S(76, (c, lt) => { // the voice: shout vs talk
    bg(c, 'cmp', C.slate, 'radial', 0.35);
    txt(c, 'RALLY SPEECH', 120, 260, 44, { al: 'left', f: F.mono, c: C.red }); waveform(c, 120, 400, 1680, 220, 1, C.red, { shout: 1, speed: 1.2 });
    txt(c, 'DINING CAR, 1942', 120, 640, 44, { al: 'left', f: F.mono, c: C.slateD }); waveform(c, 120, 780, 1680, 220, 0.35, C.slateD, { speed: 0.5 });
    [['LOW', P(77, 'low')], ['CALM', P(77, 'calm')], ['A LITTLE HOARSE', P(77, 'hoarse') - 0.3]].forEach(([s, t0], i) => tag(c, s, 600 + i * 420, 960, 48, t0, { fill: '#e8c9c2' }));
  }, { cutAt: 76 });
  S(78, (c, lt) => { // like an older man explaining over coffee
    tableScene(c);
    person(c, 'hitler', 900, 1000, 1.2, { face: 1, talk: 1, arm: { type: 'cup', to: [300, -170 + Math.sin(NOW * 1.2) * 10] } });
    tableFront(c);
    tag(c, 'EXPLAINING, OVER COFFEE', 1450, 400, 40, P(78, 'explaining'));
  });
  S(79, (c, lt) => { // what he admits: transcript highlight
    bg(c, 'adm', C.earth, 'bottom', 0.4);
    card(c, W0 / 2, 560, 1300, 760, 0.015, 130, { lines: 1, draw: (c) => {
      txt(c, 'TRANSCRIPT (TRANSLATED, CONDENSED)', -600, -330, 30, { f: F.mono, al: 'left', c: C.red });
      const L = ['H: They have the most monstrous armament', 'that is humanly conceivable...', 'H: If anyone had told me that a state', 'could line up with 35,000 tanks...'];
      const th = P(80, 'weapons') - 0.4; if (NOW > th) { c.fillStyle = 'rgba(194,154,72,0.45)'; c.fillRect(-610, -258, 1220 * eo(seg(NOW, th, th + 0.8)), 150); }
      L.forEach((s, i) => txt(c, s, -600, -220 + i * 80 + (i > 1 ? 30 : 0), 44, { f: F.mono, al: 'left', maxW: 1200 }));
    } });
    stamp(c, 'ADMITS', 1500, 960, 70, P(79, 'admits'), { rot: -0.08 });
  }, { cutAt: 79 });
  S(81, (c, lt) => { // 35,000 tanks
    bg(c, 'tanks', C.slate, 'radial', 0.3);
    const tt = P(81, 'thirtyfive') - 0.6, p = seg(NOW, tt, tt + 1.6), n = Math.floor(p * 350);
    for (let i = 0; i < n; i++) tank(c, 130 + (i % 25) * 68, 260 + Math.floor(i / 25) * 52, 0.7, i % 7 ? '#5a3f36' : C.ink);
    const v = Math.floor(p * 35000); if (NOW > tt) txt(c, v.toLocaleString('en-US'), 960, 140, 140, { f: F.serif, mis: true });
    if (NOW > PS(82) - 0.1) { card(c, 960, 900, 1000, 200, -0.02, 140, { draw: (c) => txt(c, '"I’D HAVE SAID: YOU’VE GONE MAD!"', 0, 0, 52, { f: F.serif, maxW: 900 }) }); }
  }, { cutAt: 81 });
  S(83, (c, lt) => { // claims 34,000 destroyed
    bg(c, 'claim', C.slateD, 'radial', 0.45);
    for (let i = 0; i < 350; i++) { const x = 130 + (i % 25) * 68, y = 260 + Math.floor(i / 25) * 52, gone = i / 350 < seg(NOW, P(83, 'destroyed') - 0.3, P(83, 'thousand')) * 0.97; if (!gone) tank(c, x, y, 0.7, '#5a3f36'); else { c.strokeStyle = 'rgba(31,36,45,0.45)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 20, y - 14); c.lineTo(x + 20, y + 14); c.stroke(); } }
    tag(c, 'HIS CLAIM: 34,000 DESTROYED', 960, 980, 50, P(83, 'claims'), { fill: '#e8c9c2' });
  });
  S(84, (c, lt) => { // historians: ~23,000, biggest tank force
    bg(c, 'hist', C.earth, 'radial', 0.4);
    txt(c, '35,000', 700, 380, 200, { f: F.serif });
    marker(c, 'strike', 400, 440, 620, 120, P(84, 'historians') + 0.1, { lw: 18 });
    txt(c, '≈ 23,000', 1300, 640, 180, { f: F.hand, c: C.red, a: fadeIn(P(84, 'twentythree') - 0.2), rot: -0.05 });
    tag(c, 'SOVIET TANKS, JUNE 1941 (HISTORIANS’ ESTIMATE)', 960, 860, 34, P(84, 'real'));
    stamp(c, 'STILL THE BIGGEST ON EARTH', 960, 160, 60, P(85, 'biggest'), { rot: -0.04 });
  }, { cutAt: 84 });
  S(86, (c, lt) => { // good-weather army
    bg(c, 'sun', C.mus, 'top', 0.35);
    const sx = 1500, sy = 260; c.fillStyle = '#d9b260'; c.beginPath(); c.arc(sx, sy, 110, 0, TAU); c.fill(); c.strokeStyle = '#c29a48'; c.lineWidth = 10; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + NOW * 0.3; c.beginPath(); c.moveTo(sx + Math.cos(a) * 140, sy + Math.sin(a) * 140); c.lineTo(sx + Math.cos(a) * 190, sy + Math.sin(a) * 190); c.stroke(); }
    for (let i = 0; i < 5; i++) figure(c, 300 + i * 220, 950, 1.1, '#5d6252', { walk: 1, seed: i * 0.2, helmet: 1, rifle: 1 });
    thermometer(c, 1680, 700, 0.75, 25);
    tag(c, '"BUILT FOR GOOD WEATHER"', 760, 260, 54, P(86, 'good') - 0.3, { fill: '#efe3c0' });
  });
  S(87, (c, lt) => { // cannot wage war in winter
    bg(c, 'win', C.slateL, 'top', 0.6);
    c.fillStyle = C.snow; c.fillRect(0, 820, W0, 260);
    for (let i = 0; i < 5; i++) figure(c, 300 + i * 220 + Math.sin(NOW + i) * 4, 950, 1.1, '#5d6252', { walk: 0.25, seed: i * 0.2, helmet: 1 });
    const tv = seg(NOW, PS(87), P(87, 'winter') + 0.6); thermometer(c, 1680, 700, 0.75, lerp(25, -40, eio(tv)));
    snow(c, NOW, 300, 1.6);
    quote(c, '"YOU CANNOT WAGE WAR IN WINTER."', 820, 220, 64, P(87, 'you') - 0.1, { by: 'HITLER, ON THE TAPE', maxW: 1400 });
    if (NOW > PS(88) - 0.1) { tag(c, 'HIS OWN INVASION · NOW IN WINTER', 820, 520, 44, PS(88), { fill: '#e8c9c2' }); }
  }, { cutAt: 87 });
  S(89, (c, lt) => { // Italy: Greece and North Africa
    const cam = mapScene(c, lt, 7.5, CAM.med, CAM.med, { labels: [[12.5, 43, 'ITALY', 44], [22, 39.6, 'GREECE', 36], [20, 29.5, 'NORTH AFRICA', 38], [11, 51.5, 'GERMANY', 38]] });
    const tg = P(90, 'greece'), ta = P(90, 'africa'), tgm = P(90, 'german');
    mapArrow(c, cam, [[18, 41.5], [19.8, 40.6], [21.5, 39.8]], seg(NOW, tg - 0.6, tg + 0.3), '#a39167', 22);
    mapArrow(c, cam, [[14, 37.5], [15, 35], [18, 32]], seg(NOW, ta - 0.6, ta + 0.3), '#a39167', 22);
    if (NOW > tg + 0.3) { const [x, y] = proj(cam, 21.5, 39.8); marker(c, 'cross', x, y, 40, 40, tg + 0.4, { lw: 12 }); }
    if (NOW > ta + 0.3) { const [x, y] = proj(cam, 18, 32); marker(c, 'cross', x, y, 40, 40, ta + 0.4, { lw: 12 }); }
    mapArrow(c, cam, [[13, 50], [18, 46], [22, 41]], seg(NOW, tgm - 0.3, tgm + 0.7), C.slate, 26);
    mapArrow(c, cam, [[10, 48], [11, 40], [14, 33.5]], seg(NOW, tgm, tgm + 1), C.slate, 26);
    tag(c, 'GRUMBLES ABOUT HIS ALLY', 1500, 200, 36, P(89, 'grumbles'));
  }, { cutAt: 89 });
  S(91, (c, lt) => { // no choice, Romanian oil
    const cam = mapScene(c, lt, 9, CAM.rom, { lon: 27.5, lat: 46.5, z: 70 }, { cities: [['ploiesti', 'PLOIEȘTI OIL', -1]], labels: [[25, 45.8, 'ROMANIA', 44], [33, 49, 'USSR', 44]] });
    const [ox, oy] = proj(cam, CITY.ploiesti[0], CITY.ploiesti[1]);
    for (let i = 0; i < 3; i++) derrick(c, ox - 130 + i * 110, oy - 20, 0.35, 760 + i * 3);
    mapArrow(c, cam, [[31, 48.5], [28.5, 46.5], [26.5, 45.3]], seg(NOW, P(92, 'eyes') - 0.5, P(92, 'oil')), '#b25a48', 24, [18, 12]);
    card(c, 520, 860, 820, 230, -0.02, 150, { draw: (c) => { txt(c, 'HIS CLAIM:', -360, -60, 30, { f: F.mono, al: 'left', c: C.red }); txt(c, '"THEY WERE ABOUT TO', -360, 0, 46, { f: F.serif, al: 'left' }); txt(c, 'STRIKE FIRST"', -360, 56, 46, { f: F.serif, al: 'left' }); } });
    if (NOW > PS(93)) tag(c, 'ALSO HIS PUBLIC EXCUSE FOR THE INVASION', 1300, 180, 34, PS(93));
  }, { cutAt: 91 });
  S(94, (c, lt) => { // historians reject it
    bg(c, 'rej', C.earth, 'radial', 0.4);
    card(c, 700, 540, 900, 600, -0.03, 160, { draw: (c) => { txt(c, 'CLAIM:', -380, -220, 34, { f: F.mono, al: 'left', c: C.red }); txt(c, '"Preventive strike:', -380, -120, 58, { f: F.serif, al: 'left' }); txt(c, 'the Soviets would', -380, -40, 58, { f: F.serif, al: 'left' }); txt(c, 'have attacked first."', -380, 40, 58, { f: F.serif, al: 'left' }); } });
    stamp(c, 'REJECTED', 700, 620, 120, P(94, 'reject') - 0.1, { rot: -0.15 });
    calendarPage(c, 1480, 520, 0.9, 'DECEMBER', '1940', 667, { col: C.slateD, bs: 140 });
    tag(c, 'INVASION ORDER SIGNED: 18 DEC 1940', 1480, 860, 32, P(94, 'planned'));
    tag(c, 'A WAR OF CONQUEST', 1480, 960, 40, P(94, 'conquest') - 0.3, { fill: '#e8c9c2' });
  });
  S(95, (c, lt) => { // same story, just quieter: volume knob
    bg(c, 'quiet', C.slate, 'radial', 0.45);
    withS(c, 480, 900, 0.5, (c) => { person(c, 'hitler', 0, 0, 1, { face: 1, talk: 1, arm: { type: 'fist', to: [330, -560 + Math.abs(Math.sin(NOW * 3)) * 60] } }); podium(c, 0, 60, 1); });
    person(c, 'hitler', 1440, H0 + 40, 0.75, { face: -1, talk: 0.6, arm: { type: 'cup', to: [300, -170] } });
    txt(c, '=', 960, 620, 200, { f: F.serif, c: C.red });
    tag(c, 'SAME STORY', 960, 180, 54, P(95, 'same') - 0.2);
    const tq = P(96, 'quieter'); if (NOW > tq - 0.6) { withS(c, 960, 860, popS(tq - 0.6), (c) => { blob(c, ell(0, 0, 90, 90, 20), '#3a3d42', 1160, { lw: 5 }); c.save(); c.rotate(lerp(1.2, -1.2, eio(seg(NOW, tq - 0.3, tq + 0.5)))); c.strokeStyle = C.paperL; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -70); c.stroke(); c.restore(); txt(c, 'VOLUME', 0, 130, 34, { f: F.mono }); }); }
  }, { cutAt: 95 });
  S(97, (c, lt) => { // someone looks up at the luggage rack
    tableScene(c);
    const tl = P(97, 'looks');
    person(c, 'ss', 1560, H0 + 60, 1.0, { face: -1, tilt: lerp(0, -0.25, eio(seg(NOW, tl, tl + 0.5))), look: 0.6, stern: 1 });
    person(c, 'hitler', 640, 1000, 0.9, { face: 1, talk: 1 });
    tableFront(c);
    if (NOW > tl + 0.3) marker(c, 'circle', 1180, 220, 140, 130, tl + 0.4, { lw: 10 });
  }, { zoom: 0.09 });

  // ================= CHAPTER 5 =================
  S(98, chap(5), { hard: 1, card: 1, nohud: 1 });
  S(99, (c, lt) => { // eleven minutes in, guards spot the mic
    darkbg(c, 'spot', '#2a2e35');
    txt(c, '11:00', 520, 300, 220, { f: F.mono, c: C.paperL }); txt(c, 'MINUTES ON TAPE', 520, 440, 40, { f: F.mono, c: C.slateL });
    mic(c, 1380, 440, 1.6);
    if (!DRY && NOW > P(99, 'spot') - 0.2) { const p = seg(NOW, P(99, 'spot') - 0.2, P(99, 'spot') + 0.3); c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(1380, 440, 40, 1380, 440, 420); g.addColorStop(0, `rgba(120,100,60,${0.5 * p})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W0, H0); c.restore(); }
    person(c, 'ss', 1100, H0 + 80, 0.8, { face: 1, look: 0.5, tilt: -0.2, stern: 1 });
    stamp(c, 'SPOTTED', 1380, 820, 80, P(99, 'microphone'), { rot: -0.1 });
  });
  S(100, (c, lt) => { // finger across the throat
    bg(c, 'throat', C.slateD, 'radial', 0.55);
    person(c, 'damen', 480, H0 + 40, 1.0, { face: 1, look: 0.6, brow: 1 });
    const tf = P(100, 'finger'), sw = eio(seg(NOW, tf, P(100, 'throat') + 0.2));
    person(c, 'ss', 1380, H0 + 40, 1.15, { face: -1, stern: 1, frown: 1, look: -0.4, arm: { type: 'point', to: [lerp(-60, 200, sw) * 1, -335], bend: -40, rot: Math.PI } });
    tag(c, 'EYE CONTACT', 760, 200, 38, P(100, 'eye') - 0.2);
  });
  S(101, (c, lt) => { // stop now: switch off, waveform cut
    darkbg(c, 'cut', '#1f2329');
    const ts = P(101, 'stop'), off = NOW > ts + 0.2;
    recorder(c, 520, 600, 1.0, !off);
    const tc = P(102, 'middle');
    waveform(c, 960, 520, 860, 220, 0.5, off ? C.red : C.paperL, { cut: NOW > tc ? 0.55 : 1, speed: 0.5, still: off });
    if (NOW > tc) { c.fillStyle = C.red; c.fillRect(960 + 860 * 0.55, 400, 6, 240); txt(c, '...and then the—', 1400, 760, 50, { f: F.mono, c: C.paperL }); }
    headline(c, 'STOP. NOW.', 960, 170, 140, ts - 0.05, { c: C.paperL, mis: C.red });
    if (NOW > P(102, 'sentence')) tag(c, '[RECORDING ENDS]', 1400, 900, 40, P(102, 'sentence'), { fill: '#e8c9c2' });
  }, { cutAt: 101 });
  S(103, (c, lt) => { // SS want it destroyed
    bg(c, 'ssd2', C.slateD, 'left', 0.6);
    person(c, 'ss', 480, H0 + 40, 1.15, { face: 1, stern: 1, frown: 1, talk: 1, arm: { type: 'point', to: [420, -300] } });
    recorder(c, 1380, 620, 0.9, false);
    stamp(c, 'DESTROY THE TAPE', 1380, 330, 70, P(103, 'destroyed') - 0.1, { rot: -0.12 });
  });
  S(104, (c, lt) => { // the Finns negotiate; bureaucratic
    bg(c, 'neg', C.earth, 'top', 0.45);
    person(c, 'damen', 400, H0 + 40, 0.8, { face: 1, talk: 0.8 }); person(c, 'finn', 660, H0 + 40, 0.75, { face: 1, talk: 0.6 });
    person(c, 'ss', 1500, H0 + 40, 0.85, { face: -1, stern: 1, talk: 0.5 });
    // forms piling up in the middle
    const tb = P(105, 'bureaucratic'), n = Math.floor(clamp((NOW - P(105, 'deal')) / 1.6) * 14);
    for (let i = 0; i < n; i++) { const r = H.rng(i + 40); c.save(); c.translate(1040 + r.range(-20, 20), 820 - i * 26); c.rotate(r.range(-0.06, 0.06)); poly(c, [[-180, -16], [180, -16], [180, 16], [-180, 16]], i % 3 ? C.paperL : '#efe3c0', 1170 + i, { lw: 3 }); c.restore(); }
    stamp(c, 'COMPROMISE', 1040, 300, 70, P(105, 'gloriously'), { rot: -0.08 });
  }, { cutAt: 104 });
  S(106, (c, lt) => { // sealed container, never opened
    bg(c, 'seal2', C.slate, 'radial', 0.45);
    const tsl = P(106, 'sealed'); canister(c, 760, 620, 1.1, { lid: 1 - eio(seg(NOW, PS(106), tsl)), tape: 1, seal: eio(seg(NOW, tsl, tsl + 0.6)) });
    card(c, 1480, 520, 640, 420, 0.04, 170, { lines: 1, draw: (c) => { txt(c, 'AGREEMENT', -270, -150, 30, { f: F.mono, al: 'left', c: C.red }); txt(c, 'This container', -270, -60, 46, { f: F.hand, al: 'left' }); txt(c, 'will NEVER be', -270, 10, 46, { f: F.hand, al: 'left' }); txt(c, 'opened again.', -270, 80, 46, { f: F.hand, al: 'left' }); } });
    stamp(c, 'NEVER TO BE OPENED', 760, 300, 64, P(107, 'never'), { rot: -0.06 });
  }, { cutAt: 106 });
  S(108, (c, lt) => { // handed to Kustaa Vilkuna
    bg(c, 'cens', C.earth, 'right', 0.45);
    person(c, 'vilkuna', 1360, H0 + 40, 1.1, { face: -1, look: -0.3 });
    const th = P(108, 'handed'), u = eio(seg(NOW, th - 0.3, th + 0.8));
    canister(c, lerp(420, 860, u), 720, 0.6, { tape: 0, seal: 1 });
    tag(c, 'KUSTAA VILKUNA', 560, 220, 60, P(108, 'kustaa') - 0.2);
    tag(c, 'HEAD, STATE CENSORSHIP OFFICE', 560, 330, 34, P(108, 'state') - 0.3);
  });
  S(109, (c, lt) => { // we promise we won't listen; into the drawer
    bg(c, 'drw', C.slate, 'radial', 0.45);
    const td = P(109, 'drawer'), open = 1 - eio(seg(NOW, td, td + 0.5));
    cabinet(c, 760, 560, 1.15, open, 740, (c, yy) => { c.save(); c.translate(0, yy + 60); c.scale(0.45, 0.45); canister(c, 0, 0, 1, { seal: 1 }); c.restore(); });
    card(c, 1420, 480, 620, 300, 0.05, 180, { draw: (c) => { txt(c, '"We promise', -250, -40, 54, { f: F.hand, al: 'left' }); txt(c, 'we won’t listen."', -250, 40, 54, { f: F.hand, al: 'left' }); } });
  });
  S(110, (c, lt) => { // war grinds on: 1944 peace, Lapland
    const cam = mapScene(c, lt, 9.8, CAM.fin, CAM.lap, { labels: [[25.5, 63, 'FINLAND', 44], [34, 64, 'USSR', 40], [24, 66.6, 'LAPLAND', 40, C.slateD]], cities: [['rovaniemi', 'Rovaniemi', 1]] });
    if (NOW > P(111, 'peace') - 0.3) tag(c, 'SEPT 1944 · ARMISTICE WITH THE SOVIETS', 960, 180, 38, P(111, 'peace') - 0.3);
    const tl = P(112, 'push');
    [[[26, 66], [24.5, 67.8], [23.5, 69]], [[28, 65.5], [27, 67.5], [26, 69.2]]].forEach((pts, i) => mapArrow(c, cam, pts, seg(NOW, tl - 0.2 + i * 0.2, tl + 1.2 + i * 0.2), '#7b8a7a', 24));
    if (NOW > PS(112)) tag(c, 'GERMAN TROOPS PUSHED OUT (1944–45)', 960, 980, 36, P(112, 'lapland'));
  }, { cutAt: 110 });
  S(113, (c, lt) => { // Germany surrenders May 1945
    bg(c, 'v45', C.slate, 'radial', 0.45);
    calendarPage(c, 620, 560, 1.2, 'MAY', '1945', 668);
    card(c, 1360, 560, 820, 520, 0.02, 190, { fill: '#efe3c0', draw: (c) => { txt(c, 'EVENING EDITION', 0, -190, 30, { f: F.mono, c: C.red }); typeText(c, 'GERMANY', -330, -60, 90, P(113, 'germany'), { f: F.head, rate: 0.05 }); typeText(c, 'SURRENDERS', -330, 60, 90, P(113, 'surrenders') - 0.1, { f: F.head, rate: 0.05 }); } });
  });
  S(114, (c, lt) => { // the box just sits there, for years
    bg(c, 'dust', C.slateD, 'radial', 0.6);
    cabinet(c, 760, 560, 1.15, 0);
    if (!DRY) { const r = H.rng(66); c.fillStyle = 'rgba(233,224,201,0.5)'; for (let i = 0; i < 60; i++) { const x = r() * W0, y = (r() * H0 + NOW * 20) % H0; c.beginPath(); c.arc(x + Math.sin(NOW + i) * 20, y, r.range(1.5, 4), 0, TAU); c.fill(); } }
    line(c, [[560, 360], [620, 300], [700, 330], [560, 360]], 3, 'rgba(233,224,201,0.6)', 1180);
    const y0 = P(114, 'box'), yr = 1946 + Math.floor(clamp((NOW - y0) / 3.6) * 10);
    txt(c, String(yr), 1440, 540, 220, { f: F.serif, c: C.paperL, mis: C.red });
    tag(c, 'STILL SEALED', 1440, 760, 44, P(115, 'years'));
  }, { cutAt: 114 });
  S(116, (c, lt) => { // 1957 back to Finnish radio
    bg(c, 'yle', C.slateL, 'top', 0.45);
    building(c, 1260, 900, 1.0);
    const u = eio(seg(NOW, P(116, 'box') - 0.3, P(116, 'radio')));
    canister(c, lerp(300, 1000, u), 900 - Math.abs(Math.sin(u * Math.PI * 3)) * 40, 0.45, { seal: 1 });
    headline(c, '1957', 520, 220, 180, P(116, '1957') - 0.2);
    tag(c, 'RETURNED TO YLE', 520, 400, 40, P(116, 'back'));
  });
  S(117, (c, lt) => { // the world finally hears it
    bg(c, 'hear', C.slate, 'radial', 0.4);
    radioSet(c, 960, 520, 1.15);
    figure(c, 360, 1040, 1.3, C.slateD); figure(c, 600, 1040, 1.0, C.slate); figure(c, 1360, 1040, 1.15, C.slateD); figure(c, 1600, 1040, 1.35, C.slate);
    tag(c, 'A FEW YEARS LATER: MADE PUBLIC', 960, 140, 40, P(117, 'later'));
  });

  // ================= CHAPTER 6 =================
  S(118, chap(6), { hard: 1, card: 1, nohud: 1 });
  S(119, (c, lt) => { // too soft, too ordinary
    bg(c, 'doubt', C.slate, 'radial', 0.4);
    waveform(c, 260, 560, 1400, 200, 0.35, C.slateD, { speed: 0.5 });
    for (let i = 0; i < 6; i++) { const r = H.rng(i + 70), t0 = PS(119) + i * 0.3; if (NOW < t0) continue; txt(c, '?', r.range(200, 1720), r.range(220, 900), r.range(90, 180) * popS(t0), { f: F.serif, c: C.red, a: 0.8 }); }
    tag(c, 'TOO SOFT?', 560, 240, 54, P(120, 'soft') - 0.2, { fill: '#efe3c0' });
    tag(c, 'TOO ORDINARY?', 1360, 880, 54, P(120, 'ordinary') - 0.2, { fill: '#efe3c0' });
  }, { cutAt: 119 });
  S(121, (c, lt) => { // Rochus Misch doubts
    bg(c, 'misch', C.slateD, 'left', 0.5);
    person(c, 'misch', 600, H0 + 40, 1.15, { face: 1, talk: NOW > P(121, 'said') ? 0.8 : 0 });
    tag(c, 'ROCHUS MISCH · FORMER BODYGUARD', 1340, 220, 38, P(121, 'rochus') - 0.2);
    quote(c, ['"It sounds as if', 'someone is mimicking him."'], 1340, 480, 64, P(121, 'sounded') - 0.2, { maxW: 920 });
  });
  S(122, (c, lt) => { // federal police experts: match
    bg(c, 'lab', C.slate, 'radial', 0.4);
    for (let row = 0; row < 2; row++) { const y0 = 300 + row * 330; txt(c, row ? 'DINING CAR TAPE, 1942' : 'KNOWN SPEECH SAMPLE', 160, y0 - 120, 34, { al: 'left', f: F.mono, c: row ? C.slateD : C.red });
      for (let i = 0; i < 120; i++) { const v = Math.abs(NZ.n2(i * 0.11, row * 0.03 + 3)) + 0.2; c.fillStyle = H.rgba(row ? C.slateD : C.redD, 0.25 + v * 0.6); for (let b = 0; b < 8; b++) { const hh = Math.abs(NZ.n2(i * 0.2, b * 0.9)) * 0.9; if (hh > 0.2) c.fillRect(160 + i * 13, y0 + 80 - b * 22, 10, 18); } } }
    const lx = 300 + ((NOW - PS(122)) * 260) % 1400; c.save(); c.strokeStyle = C.ink; c.lineWidth = 12; c.beginPath(); c.arc(lx, 470, 120, 0, TAU); c.stroke(); c.lineWidth = 22; c.beginPath(); c.moveTo(lx + 85, 555); c.lineTo(lx + 180, 650); c.stroke(); c.restore();
    tag(c, 'GERMAN FEDERAL CRIMINAL POLICE (BKA) VOICE EXPERTS', 960, 960, 32, P(122, 'federal') - 0.4);
    stamp(c, 'MATCH', 1500, 470, 110, P(123, 'verdict'), { rot: -0.12 });
    if (NOW > P(123, 'very') - 0.2) quote(c, '"Very obviously Hitler."', 960, 820, 60, P(123, 'very') - 0.2, {});
  }, { cutAt: 122 });
  S(124, (c, lt) => { // Bruno Ganz studied it for Downfall
    bg(c, 'ganz', C.earth, 'radial', 0.4);
    person(c, 'ganz', 600, H0 + 40, 1.15, { face: 1, closed: Math.sin(NOW * 0.8) > 0.3, nod: 0.15 });
    // headphones on the actor
    c.save(); c.translate(600 + 8 * 1.15, H0 + 40 - 455 * 1.15); c.scale(1.15, 1.15); line(c, [[-72, 0], [-96, -100], [-20, -170], [70, -150]], 12, '#2c2f33', 1190); blob(c, ell(-66, 8, 30, 38, 14), '#2c2f33', 1191, { lw: 4 }); c.restore();
    const tc = P(125, 'downfall') - 0.4; clapper(c, 1400, 560, 1.0, NOW < tc ? 0.5 : Math.max(0, 0.5 - (NOW - tc) * 4), 'DOWNFALL (2004)');
    tag(c, 'BRUNO GANZ · ACTOR', 1400, 200, 40, P(124, 'bruno') - 0.2);
  }, { cutAt: 124 });
  S(126, (c, lt) => { // real voice, not the stage one
    bg(c, 'real', C.slate, 'radial', 0.4);
    txt(c, 'STAGE VOICE', 520, 300, 54, { c: C.red }); waveform(c, 160, 520, 720, 260, 1, C.red, { shout: 1 });
    txt(c, 'REAL VOICE', 1400, 300, 54, { c: C.slateD }); waveform(c, 1040, 520, 720, 260, 0.35, C.slateD, { speed: 0.5 });
    marker(c, 'cross', 520, 520, 300, 160, P(126, 'stage') - 0.2, { lw: 14 });
    marker(c, 'circle', 1400, 520, 420, 200, P(126, 'real'), { lw: 10 });
  });
  S(127, (c, lt) => { // why does this tape matter
    darkbg(c, 'why', '#2a2e35');
    c.save(); const g = c.createRadialGradient(W0 / 2, 600, 30, W0 / 2, 600, 560); g.addColorStop(0, 'rgba(240,220,170,0.45)'); g.addColorStop(1, 'rgba(240,220,170,0)'); c.fillStyle = g; c.fillRect(0, 0, W0, H0); c.restore();
    canister(c, W0 / 2, 700, 1.1, { lid: 0.6, tape: 1 });
    headline(c, 'WHY DOES IT MATTER?', W0 / 2, 200, 110, P(127, 'matter') - 0.3, { c: C.paperL, mis: C.red });
  });
  S(128, (c, lt) => { // the man behind the performance
    darkbg(c, 'behind', '#2a2724');
    const tb = P(128, 'behind'), op = eio(seg(NOW, tb - 0.3, tb + 0.6));
    person(c, 'hitler', 960, H0 + 40, 1.1, { face: 1, talk: 0.4, arm: { type: 'cup', to: [300, -170] } });
    curtain(c, op);
    if (NOW > PS(129) - 0.1) { c.save(); c.globalAlpha = 0.95; withS(c, 1560, 380, 0.4, (c) => { c.fillStyle = '#1d2026'; c.fillRect(-500, -360, 1000, 720); c.fillStyle = '#cfc6ad'; c.fillRect(-470, -330, 940, 660); c.beginPath(); c.rect(-470, -330, 940, 660); c.clip(); person(c, 'hitler', 0, 700, 1.4, { sil: '#3a3e44', talk: 1, arm: { type: 'fist', to: [330, -560 + Math.abs(Math.sin(NOW * 3)) * 60] } }); }); c.restore(); tag(c, 'NOT THE NEWSREEL', 1560, 560, 34, PS(129)); marker(c, 'cross', 1560, 380, 200, 140, P(129, 'shouting'), { lw: 10 }); }
    tag(c, 'THE MAN BEHIND THE PERFORMANCE', 760, 150, 44, P(128, 'man'), { fill: '#e8c9c2' });
  }, { cutAt: 128 });
  S(130, (c, lt) => { // explaining, blaming, never counting the cost
    tableScene(c);
    person(c, 'hitler', 640, 1000, 1.05, { face: 1, talk: 1, arm: { type: 'flat', to: [320, -200 + Math.sin(NOW * 2.2) * 30], rot: -0.3 } });
    tableFront(c);
    card(c, 1360, 520, 820, 560, 0.02, 200, { lines: 1, draw: (c) => {
      typeText(c, 'EXPLAINS HIS WAR', -360, -150, 46, P(130, 'explaining') - 0.2, { f: F.head, rate: 0.03 });
      typeText(c, 'BLAMES EVERYONE ELSE', -360, -40, 46, P(131, 'blaming') - 0.2, { f: F.head, rate: 0.03 });
      typeText(c, 'NEVER COUNTS THE COST', -360, 70, 46, P(132, 'never') - 0.2, { f: F.head, rate: 0.03, c: C.red });
    } });
  }, { cutAt: 130 });
  S(133, (c, lt) => { // he sounds normal
    darkbg(c, 'snorm', '#22262c');
    person(c, 'hitler', 520, H0 + 40, 1.2, { face: 1, talk: 0.45 });
    waveform(c, 960, 700, 820, 140, 0.4, 'rgba(233,224,201,0.8)', { speed: 0.4 });
    headline(c, 'UNSETTLING.', 1370, 300, 110, P(133, 'unsettling') - 0.2, { c: C.paperL, mis: C.red, maxW: 820 });
    headline(c, 'HE SOUNDS NORMAL.', 1370, 480, 90, P(134, 'normal') - 0.3, { c: C.paperL, mis: C.red, maxW: 820 });
  }, { cutAt: 133 });
  S(135, (c, lt) => { // one engineer, one switch left on
    darkbg(c, 'eng', '#2a2e35');
    person(c, 'damen', 560, H0 + 40, 1.15, { face: 1, look: 0.3 });
    recorder(c, 1380, 720, 0.9, true);
    tag(c, 'ONE ENGINEER.', 1380, 260, 54, P(135, 'one') - 0.2);
    tag(c, 'ONE SWITCH LEFT ON.', 1380, 370, 54, P(135, 'switch') - 0.2, { fill: '#e8c9c2' });
  });
  S(136, (c, lt) => { // end card: watch the rise film
    bg(c, 'end', C.slate, 'radial', 0.45);
    const u = popS(PS(136) + 0.2);
    withS(c, 1150, 520, u, (c) => {
      c.fillStyle = 'rgba(31,36,45,0.35)'; c.fillRect(-470, -250, 960, 540);
      c.fillStyle = '#2b2f36'; c.fillRect(-480, -270, 960, 540); c.strokeStyle = C.paperL; c.lineWidth = 8; c.strokeRect(-480, -270, 960, 540);
      c.save(); c.beginPath(); c.rect(-480, -270, 960, 540); c.clip(); person(c, 'hitler', 220, 380, 0.85, { face: -1, sil: '#4a4f57' }); c.restore();
      txt(c, 'HOW HITLER ROSE', -440, -150, 64, { al: 'left', c: C.paperL, mis: C.red }); txt(c, 'TO POWER', -440, -70, 64, { al: 'left', c: C.paperL, mis: C.red }); txt(c, 'IN 14 YEARS', -440, 10, 64, { al: 'left', c: C.paperL, mis: C.red });
      c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(330, 200, 130, 50); txt(c, '8:04', 395, 226, 30, { f: F.mono, c: C.paperL });
    });
    const ta = P(137, 'right'); if (NOW > P(137, 'watch') - 0.2) { const bounce = Math.sin(NOW * 6) * 14; mapArrowFree(c, 320 + bounce, 520, 640 + bounce, 520, C.red); txt(c, 'WATCH NEXT', 360, 400, 60, { c: C.red }); }
  }, { cutAt: 136 });
  S(138, (c, lt) => { // subscribe for the next story
    bg(c, 'sub', C.earth, 'radial', 0.45);
    chapterFolderNext(c);
    const ts = P(138, 'subscribe'); withS(c, 960, 860, popS(ts - 0.2), (c) => { poly(c, [[-260, -64], [260, -64], [260, 64], [-260, 64]], '#b4352b', 1200, { lw: 6 }); txt(c, 'SUBSCRIBE', 0, 4, 64, { c: C.paperL }); });
    if (NOW > ts + 0.6) { const r = Math.sin(NOW * 9) * 0.25 * Math.max(0, 1 - (NOW - ts - 0.6) / 2); withS(c, 1300, 860, 1, (c) => { c.rotate(r); blob(c, [[-40, 30], [-34, -20], [0, -50], [34, -20], [40, 30]], C.mus, 1201, { lw: 5 }); c.fillStyle = C.ink; c.beginPath(); c.arc(0, 40, 12, 0, TAU); c.fill(); }); }
  }, { nohud: 1 });
  function chapterFolderNext(c) {
    c.save(); c.translate(W0 / 2, 440); c.rotate(-0.02);
    poly(c, [[-600, -300], [-220, -300], [-180, -350], [100, -350], [140, -300], [600, -300], [600, 260], [-600, 260]], '#c9ad78', 1210, { lw: 6, ht: shade(-600, -350, 1200, 610, '#8a6c44', 'bottom', 0.5, 12) });
    txt(c, 'NEXT FILE', -60, -322, 34, { f: F.mono });
    typeText(c, 'ANOTHER TRUE STORY', -520, -110, 80, P(138, 'another') - 0.2, { f: F.head, rate: 0.04 });
    typeText(c, 'THAT SOUNDS MADE UP', -520, 0, 80, P(138, 'sounds') - 0.3, { f: F.head, rate: 0.04 });
    c.restore();
    stamp(c, 'CLASSIFIED', W0 / 2 + 420, 560, 54, P(138, 'next'), { rot: -0.12 });
  }
  function mapArrowFree(c, x1, y1, x2, y2, col) {
    c.save(); c.strokeStyle = C.ink; c.lineWidth = 46; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - 40, y2); c.stroke(); c.strokeStyle = col; c.lineWidth = 32; c.stroke();
    c.fillStyle = C.ink; c.beginPath(); c.moveTo(x2 + 50, y2); c.lineTo(x2 - 60, y2 - 75); c.lineTo(x2 - 60, y2 + 75); c.closePath(); c.fill(); c.fillStyle = col; c.beginPath(); c.moveTo(x2 + 32, y2); c.lineTo(x2 - 50, y2 - 58); c.lineTo(x2 - 50, y2 + 58); c.closePath(); c.fill(); c.restore();
  }


  // ---------- frame ----------
  SC.sort((a, b) => a.cut - b.cut);
  const WIPE = 0.38;
  function sceneAt(t) { let i = 0; for (let k = 1; k < SC.length; k++) if (t >= SC[k].cut) i = k; return i; }
  function drawScene(c, i, t) {
    const s = SC[i], d = (i + 1 < SC.length ? SC[i + 1].cut : DURATION) - s.cut, lt = t - s.cut, u = clamp(lt / d);
    const z = 1 + (s.zoom ?? 0.05) * eio(u), dir = i % 2 ? 1 : -1;
    const dx = dir * (s.pan ?? 24) * (u - 0.5) + Math.sin(t * 0.37 + i) * 5, dy = Math.cos(t * 0.29 + i * 1.3) * 4;
    c.save(); c.translate(W0 / 2 + dx, H0 / 2 + dy); c.scale(z, z); c.translate(-W0 / 2, -H0 / 2);
    s.f(c, lt, d); c.restore();
  }
  let META = null;
  function shakeAt(t) {
    if (!META) return [0, 0]; let dx = 0, dy = 0; const r = H.rng(7 + Math.floor(t * 30));
    for (const h of META.stamps) { const u = t - h; if (u >= 0 && u < 0.35) { const a = 12 * Math.pow(1 - u / 0.35, 2); dx += (r() - 0.5) * 2 * a; dy += (r() - 0.5) * 2 * a; } }
    return [dx, dy];
  }
  function chapterAt(t) { let ch = null; for (const c of CH) if (t >= PS(c[0]) + 2.2) ch = c; return ch; }
  function hud(c, t, i) {
    const s = SC[i]; if (s.nohud || s.card) return; const ch = chapterAt(t); if (!ch) return;
    const label = 'FILE 0' + ch[1] + ' · ' + ch[2], w = tw(c, label, 26, F.mono) + 44;
    c.save(); c.translate(56, 40);
    c.fillStyle = 'rgba(31,36,45,0.25)'; c.fillRect(5, 6, w, 46);
    c.fillStyle = '#c9ad78'; c.fillRect(0, 0, w, 46); c.strokeStyle = C.ink; c.lineWidth = 3; c.strokeRect(0, 0, w, 46);
    txt(c, label, 22, 24, 26, { f: F.mono, al: 'left' });
    c.restore();
  }
  function frame(c, t) {
    NOW = t; BF = Math.floor(t * 8);
    const i = sceneAt(t), s = SC[i];
    c.fillStyle = C.paper; c.fillRect(0, 0, W0, H0);
    const [sx, sy] = DRY ? [0, 0] : shakeAt(t);
    c.save(); c.translate(sx, sy);
    if (i > 0 && !s.hard && t - s.cut < WIPE) {
      drawScene(c, i - 1, t);
      const p = eio((t - s.cut) / WIPE), ex = -260 + (W0 + 520) * p;
      c.save(); c.beginPath(); c.moveTo(-50, -50); c.lineTo(ex + 140, -50); c.lineTo(ex - 140, H0 + 50); c.lineTo(-50, H0 + 50); c.closePath(); c.clip(); drawScene(c, i, t); c.restore();
      if (!DRY) { c.save(); c.strokeStyle = 'rgba(31,36,45,0.5)'; c.lineWidth = 16; c.beginPath(); c.moveTo(ex + 140, -50); c.lineTo(ex - 140, H0 + 50); c.stroke(); c.strokeStyle = C.red; c.lineWidth = 5; c.stroke(); c.restore(); }
    } else drawScene(c, i, t);
    c.restore();
    if (DRY) return;
    hud(c, t, i);
    grain(c, t);
    c.save(); c.globalCompositeOperation = 'multiply'; c.drawImage(PAPER(), 0, 0); c.restore();
    if (s.hard && t - s.cut < 0.2) { c.fillStyle = `rgba(250,244,228,${0.55 * (1 - (t - s.cut) / 0.2)})`; c.fillRect(0, 0, W0, H0); }
  }
  function collect() {
    const out = []; EV = out; DRY = true; const cv = H.layer(96, 54), c = cv.getContext('2d');
    try { for (let t = 0; t < DURATION; t += 0.1) { c.setTransform(0.05, 0, 0, 0.05, 0, 0); frame(c, t); } } catch (e) { console.error('collect', e); }
    EV = null; DRY = false;
    const uniq = (type) => { const s = new Set(), r = []; out.filter((e) => e[0] === type).forEach((e) => { const k = Math.round(e[1] * 20); if (!s.has(k)) { s.add(k); r.push(e); } }); return r.sort((a, b) => a[1] - b[1]); };
    return { stamps: uniq('stamp').map((e) => e[1]), types: uniq('type'), pops: uniq('pop').map((e) => e[1]), pens: uniq('pen').map((e) => e[1]), shutters: uniq('shutter').map((e) => e[1]) };
  }
  function explainer(ctx, Wd, Hd, t) {
    if (!META) META = collect();
    ctx.save(); ctx.scale(Wd / W0, Hd / H0); frame(ctx, t); ctx.restore();
  }

  // ---------- sound (voiceover mode; music bed is mixed separately) ----------
  function scoreSound(k) {
    if (!META) META = collect();
    META.stamps.forEach((t0) => { k.play('stamp', t0, { gain: 0.7 }); });
    META.types.forEach(([, t0, dur]) => k.play('typing', t0, { n: Math.max(3, Math.min(30, Math.round(dur / 0.06))), rate: 0.06, gain: 0.32, minor: true }));
    META.pops.forEach((t0) => k.play('pop', t0, { gain: 0.12, f: 420, minor: true }));
    META.pens.forEach((t0) => k.play('stroke', t0, { gain: 0.25, minor: true }));
    META.shutters.forEach((t0) => k.play('shutter', t0, { gain: 0.45 }));
    SC.forEach((s, i) => { if (!i) return; if (s.hard) { k.play('impact', s.cut, { gain: 0.45 }); k.play('typebar', s.cut + 0.3, { gain: 0.4 }); } else { k.play('paper', s.cut, { dur: 0.3, gain: 0.28, minor: true }); k.play('whoosh', s.cut - 0.15, { dur: 0.4, gain: 0.16, minor: true }); } });
    const hiss = (a, b, g = 0.05) => { for (let x = a; x < b; x += 1.0) k.noise(x, { dur: 1.1, filter: 'bandpass', f: 3200, q: 0.7, gain: g, a: 0.3, minor: true }); };
    const reel = (a, b) => { for (let x = a; x < b; x += 0.45) k.play('tick', x, { gain: 0.08, f: 2600, minor: true }); };
    // cold open: tape hiss + reels
    hiss(0, 6.4, 0.05); reel(0.2, 6.3);
    // crowd roar under the rally shot
    k.noise(P(12, 'crowd') - 0.2, { dur: 2.6, color: 'pink', filter: 'bandpass', f: 900, q: 0.5, gain: 0.16, a: 0.6, verb: 0.3 });
    k.play('thud', P(12, 'fist') + 0.25, { gain: 0.6 });
    // radio static
    k.noise(P(14, 'radio') - 0.1, { dur: 0.6, filter: 'bandpass', f: 2400, q: 0.8, gain: 0.09, minor: true });
    // metronome
    for (let x = PS(17); x < PE(17) + 0.5; x += 0.75) k.play('tock', x, { f: 900, gain: 0.14, minor: true });
    // winter wind
    k.noise(PS(31), { dur: 5.5, color: 'pink', filter: 'bandpass', f: [[0, 400], [2.5, 900], [5.5, 500]], q: 0.6, gain: 0.12, a: 1.2, verb: 0.3 });
    k.noise(PS(87), { dur: 7.5, color: 'pink', filter: 'bandpass', f: [[0, 400], [3, 1000], [7.5, 500]], q: 0.6, gain: 0.12, a: 1.5, verb: 0.3 });
    // plane drone + touchdown
    k.tone(PS(56) - 0.2, { f: [[0, 95], [2.8, 80]], type: 'sawtooth', dur: 3.2, gain: 0.05, filter: 'lowpass', f2: 500, a: 0.8 });
    k.play('thud', P(56, 'lands') + 0.3, { gain: 0.35 });
    // train steam
    for (let x = PS(55); x < PE(55); x += 1.4) k.noise(x, { dur: 0.7, filter: 'highpass', f: 1800, gain: 0.07, a: 0.2, minor: true });
    // recording scenes: hiss + reels
    hiss(PS(66), PE(66), 0.06); reel(PS(66), PE(66)); hiss(PS(69), PE(69), 0.06); reel(PS(69), PE(69));
    k.play('click', P(66, 'off') + 0.1, { gain: 0.2 });
    // coffee pour
    k.noise(P(70, 'coffee'), { dur: 1.2, filter: 'bandpass', f: [[0, 700], [1.2, 1300]], q: 1.2, gain: 0.1, a: 0.2, minor: true });
    // the cut: switch, silence
    k.play('click', P(101, 'stop') + 0.2, { gain: 0.5 }); k.play('tape', P(101, 'stop') + 0.22, { dur: 0.35, gain: 0.3 });
    // forms piling up
    for (let i = 0; i < 14; i++) k.play('paper', P(105, 'deal') + i * 0.115, { dur: 0.1, gain: 0.12, minor: true });
    // drawer slam
    k.play('slap', P(109, 'drawer') + 0.45, { gain: 0.4 }); k.play('thud', P(109, 'drawer') + 0.45, { gain: 0.35 });
    // tank counter ticks
    for (let x = P(81, 'thirtyfive') - 0.6; x < P(81, 'thirtyfive') + 1.0; x += 0.08) k.play('count', x, { gain: 0.25, minor: true });
    // clapper
    k.play('slap', P(125, 'downfall') - 0.3, { gain: 0.5 });
    // subscribe ding
    k.play('ding', P(138, 'subscribe') + 0.1, { f: 'E6', gain: 0.25 });
  }
  function thumbnail(ctx, Wd, Hd) {
    NOW = 1.3; BF = 3; if (!META) META = collect();
    ctx.save(); ctx.scale(Wd / W0, Hd / H0);
    darkbg(ctx, 'thumb', '#262a31');
    const g = ctx.createRadialGradient(1300, 560, 60, 1300, 560, 760); g.addColorStop(0, 'rgba(214,180,110,0.45)'); g.addColorStop(1, 'rgba(214,180,110,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W0, H0);
    person(ctx, 'hitler', 1360, H0 + 60, 1.45, { face: -1, talk: 0.0, look: -0.4 });
    mic(ctx, 990, 380, 1.5); line(ctx, [[990, 0], [990, 150]], 8, '#9aa0a5', 3);
    txt(ctx, 'SECRET', 450, 300, 230, { c: C.paperL, mis: C.red, maxW: 820 });
    txt(ctx, 'TAPE', 450, 540, 270, { c: C.paperL, mis: C.red, maxW: 820 });
    NOW = -10; // stamps drawn fully settled
    const save = NOW; NOW = 99; stamp(ctx, 'JUNE 1942', 470, 800, 84, 0, { rot: -0.08 }); NOW = save;
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(PAPER(), 0, 0); ctx.restore();
    ctx.restore();
  }
  const BEATS = PH.map((p, i) => ({ i, s: p.s, e: p.e, text: p.text }));
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail;
  window.__SC = SC;
})();
