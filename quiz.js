const questionPools=[[[ "Which Hall of Fame running back joined Pittsburgh in a 1996 trade from St. Louis?", "Jerome Bettis", "Franco Harris", "James Harrison", "Jack Lambert"],
["Which team did the Steelers beat in Super Bowl XLIII?", "Cardinals", "Seahawks", "Rams", "Vikings"],
["Who wore 43 with the famous flowing hair?", "Troy Polamalu", "Hines Ward", "Joey Porter", "Rod Woodson"],
["Who did the Pens beat in the 2009 Cup Final?", "Detroit", "Nashville", "San Jose", "Chicago"],
["Which Steelers wide receiver won Super Bowl XL MVP and later became the franchise’s all-time receptions and receiving-yards leader?", "Hines Ward", "Jerome Bettis", "Willie Parker", "Joey Porter"],
["Who scored both Pens goals in Game 7 of the 2009 Final?", "Max Talbot", "Sidney Crosby", "Jordan Staal", "Evgeni Malkin"],
["Who caught the winning TD in Super Bowl XLIII?", "Santonio Holmes", "Hines Ward", "Heath Miller", "Nate Washington"],
["Which Penguin won the 2009 Conn Smythe Trophy?", "Evgeni Malkin", "Sidney Crosby", "Marc-André Fleury", "Sergei Gonchar"],
["Which Pirates outfielder won the 2013 NL MVP after finishing in the top five in WAR that season?", "Andrew McCutchen", "Starling Marte", "Neil Walker", "Pedro Alvarez"],
["Which pitcher heard PNC Park chant his name in the 2013 Wild Card Game?", "Johnny Cueto", "Jake Arrieta", "Gerrit Cole", "Madison Bumgarner"],
["Which catcher homered twice in the 2013 Pirates Wild Card win?", "Russell Martin", "Jason Kendall", "Francisco Cervelli", "Ryan Doumit"],
["Which club did Pittsburgh beat in the 2013 Wild Card Game?", "Reds", "Cubs", "Cardinals", "Brewers"],
["Which manager led the Bucs to three straight playoff trips from 2013–15?", "Clint Hurdle", "Jim Leyland", "Lloyd McClendon", "Derek Shelton"],
["Who did the Pirates take first overall in the 2023 draft?", "Paul Skenes", "Dylan Crews", "Gerrit Cole", "Oneil Cruz"],
["Which former Pirate won the 2023 AL Cy Young as a Yankee?", "Gerrit Cole", "Tyler Glasnow", "Jameson Taillon", "Charlie Morton"],
["Which switch-hitting second baseman was the Pittsburgh Kid?", "Neil Walker", "Josh Harrison", "Freddy Sanchez", "Adam Frazier"],
["Who won the NL batting title as a Pirate in 2006?", "Freddy Sanchez", "Jason Bay", "Brian Giles", "Jack Wilson"],
["Which team traded Jerome Bettis to Pittsburgh in 1996?", "Rams", "Bears", "Lions", "Browns"],
["Who succeeded Bill Cowher as Steelers head coach?", "Mike Tomlin", "Chuck Noll", "Dick LeBeau", "Bruce Arians"],
["Which Steeler returned an interception 100 yards in Super Bowl XLIII?", "James Harrison", "Troy Polamalu", "Ike Taylor", "James Farrior"],
["Which MAC school produced the quarterback Pittsburgh selected 11th overall in 2004?", "Miami (Ohio)", "Ohio State", "Miami (Florida)", "Pitt"],
["Who threw the trick-play TD pass to Hines Ward in Super Bowl XL?", "Antwaan Randle El", "Ben Roethlisberger", "Jerome Bettis", "Charlie Batch"],
["Who broke a 75-yard TD run for Pittsburgh in Super Bowl XL?", "Willie Parker", "Jerome Bettis", "Duce Staley", "Verron Haynes"],
["Who did the Steelers beat for their fifth Lombardi Trophy?", "Seahawks", "Cardinals", "Rams", "Vikings"],
["Who beat Pittsburgh in Super Bowl XLV in 2011?", "Packers", "Cowboys", "Giants", "Saints"],
["Which city hosted Jerome Bettis’s final NFL game?", "Detroit", "Pittsburgh", "Miami", "Seattle"],
["Who tied the NFL single-season sack record with 22.5 in 2021?", "T.J. Watt", "Cam Heyward", "Bud Dupree", "Alex Highsmith"],
["Who was the Steelers’ first-round pick out of Pitt in 2022?", "Kenny Pickett", "Mason Rudolph", "Najee Harris", "Pat Freiermuth"],
["Which Steelers receiver wore 84 during the Killer B’s era?", "Antonio Brown", "Mike Wallace", "Hines Ward", "Emmanuel Sanders"],
["Who was the running back in Pittsburgh’s Killer B’s?", "Le’Veon Bell", "James Conner", "Willie Parker", "Rashard Mendenhall"],
["Which team did the Penguins beat for the 2016 Cup?", "Sharks", "Predators", "Red Wings", "Blackhawks"],
["Which city hosted the Pens’ 2017 Cup-clinching win?", "Nashville", "Pittsburgh", "San Jose", "Ottawa"],
["Who coached the Penguins to back-to-back Cups in 2016 and 2017?", "Mike Sullivan", "Dan Bylsma", "Mike Johnston", "Michel Therrien"],
["Who won the Conn Smythe in both 2016 and 2017?", "Sidney Crosby", "Evgeni Malkin", "Matt Murray", "Phil Kessel"],
["Which goalie did the Pens lose to Vegas in the 2017 expansion draft?", "Marc-André Fleury", "Matt Murray", "Tristan Jarry", "Jeff Zatkoff"],
["Which goalie started the deciding game of both the 2016 and 2017 Cup Finals for Pittsburgh?", "Matt Murray", "Marc-André Fleury", "Tomáš Vokoun", "Jeff Zatkoff"],
["Who was the B on the Penguins’ HBK line?", "Nick Bonino", "Beau Bennett", "Brandon Sutter", "Bryan Rust"],
["Which team did the Pens beat in double OT to reach the 2017 Cup Final?", "Senators", "Capitals", "Lightning", "Rangers"],
["Who scored the double-OT goal against Ottawa to send the Pens to the 2017 Final?", "Chris Kunitz", "Sidney Crosby", "Phil Kessel", "Bryan Rust"],
["Which team did Crosby beat in a shootout at the 2008 Winter Classic?", "Sabres", "Flyers", "Bruins", "Capitals"]],
[["Which Penguins icon wore 66 throughout his Hall of Fame playing career?", "Mario Lemieux", "Sidney Crosby", "Evgeni Malkin", "Kris Letang"],
["Which 1972 rookie from Penn State made the catch known as the Immaculate Reception?", "Franco Harris", "Lynn Swann", "John Stallworth", "Jerome Bettis"],
["Which uniform number did the Pirates retire for Hall of Famer Roberto Clemente?", "21", "42", "8", "9"],
["In which year did Pittsburgh win its first Stanley Cup?", "1991", "1967", "1984", "1996"],
["Which coach led Pittsburgh to Super Bowl wins after the 1974, 1975, 1978 and 1979 seasons?", "Chuck Noll", "Bill Cowher", "Mike Tomlin", "Art Rooney"],
["Which Pitt running back won the 1976 Heisman Trophy?", "Tony Dorsett", "Dan Marino", "Larry Fitzgerald", "Mike Ditka"],
["Which Hall of Fame Pirates slugger was nicknamed Pops?", "Willie Stargell", "Roberto Clemente", "Dave Parker", "Ralph Kiner"],
["Who threw the pass that Franco Harris caught for the Immaculate Reception?", "Terry Bradshaw", "Joe Gilliam", "Bobby Layne", "Ben Roethlisberger"],
["Who hit the walk-off home run in Game 7 of the 1960 World Series?", "Bill Mazeroski", "Dick Groat", "Roberto Clemente", "Bill Virdon"],
["Which team did the Pirates face in both the 1971 and 1979 World Series?", "Orioles", "Yankees", "Red Sox", "Athletics"],
["Which Pittsburgh broadcaster created the Terrible Towel?", "Myron Cope", "Bob Prince", "Mike Lange", "Bill Hillgrove"],
["Who was the 1979 World Series MVP for Pittsburgh?", "Willie Stargell", "Dave Parker", "Kent Tekulve", "Bill Madlock"],
["Which team did Pittsburgh beat for its first Super Bowl victory?", "Vikings", "Rams", "Cowboys", "Raiders"],
["Who coached the Penguins to their first Cup in 1991?", "Bob Johnson", "Scotty Bowman", "Dan Bylsma", "Mike Sullivan"],
["Who was named MVP of the 1971 World Series for Pittsburgh?", "Roberto Clemente", "Willie Stargell", "Dock Ellis", "Steve Blass"],
["Which team did Pittsburgh sweep in the 1992 Stanley Cup Final?", "Chicago", "Minnesota", "Calgary", "Vancouver"],
["Which team faced the Steelers in the 1972 divisional playoff featuring the Immaculate Reception?", "Raiders", "Dolphins", "Jets", "Browns"],
["On which Caribbean island was Roberto Clemente born?", "Puerto Rico", "Dominican Republic", "Venezuela", "Cuba"],
["Which team’s Sid Bream scored on a 1992 NLCS slide to beat the Pirates?", "Braves", "Reds", "Phillies", "Dodgers"],
["Which song became an anthem for the 1979 Pirates?", "We Are Family", "Celebration", "Stayin’ Alive", "September"],
["Which Steelers defensive tackle was nicknamed Mean Joe?", "Joe Greene", "Joe Gilliam", "Joe Walton", "Joe Gordon"],
["What nickname belonged to Pittsburgh’s dominant 1970s defense?", "Steel Curtain", "Purple People Eaters", "Doomsday", "Orange Crush"],
["Which team did Mario Lemieux score five goals in five different ways against in 1988?", "Devils", "Flyers", "Rangers", "Islanders"],
["Who wore 68 alongside Mario Lemieux in the early 1990s Penguins?", "Jaromír Jágr", "Ron Francis", "Kevin Stevens", "Paul Coffey"]],
[["Which river runs past PNC Park?", "Allegheny", "Ohio", "Monongahela", "Delaware"],
["What was Acrisure Stadium originally called?", "Heinz Field", "Forbes Field", "Three Rivers Stadium", "PNC Field"],
["What’s the Pirates’ feathered mascot?", "Pirate Parrot", "Iceburgh", "Steely McBeam", "Bucco Owl"],
["Which side of a Steelers helmet has the logo?", "Right", "Left", "Both", "Neither"],
["Which Pipers star won MVP of the inaugural 1967–68 ABA season and led Pittsburgh to the title?", "Connie Hawkins", "Charlie Williams", "Art Heyman", "Doug Moe"],
["Which Pittsburgh Pipers star had previously played for the Harlem Globetrotters before becoming the franchise face?", "Connie Hawkins", "Wilt Chamberlain", "Mel Daniels", "Roger Brown"],
["Which team did the Pittsburgh Pipers defeat to win the first ABA championship?", "New Orleans Buccaneers", "Indiana Pacers", "Kentucky Colonels", "Denver Rockets"],
["Which 1974 Steelers signing went undrafted, became a Hall of Fame safety, and spent his entire career in Pittsburgh?", "Donnie Shell", "Mike Wagner", "Carnell Lake", "Dermontti Dawson"],
["Which Steelers Hall of Fame center was selected in the fifth round of Pittsburgh’s famous 1974 draft?", "Mike Webster", "Marv Kellum", "Jim Clack", "Ray Mansfield"],
["Which Penguins executive built the 1991 Stanley Cup champion roster as general manager?", "Craig Patrick", "Bob Johnson", "Ed Johnston", "Scotty Bowman"],
["Which goaltender started for Pittsburgh when the Penguins won the 1991 and 1992 Stanley Cups?", "Tom Barrasso", "Frank Pietrangelo", "Ken Wregget", "Marc-André Fleury"],
["Which Pirates pitcher was named MVP of the 1971 National League Championship Series?", "Roberto Clemente", "Steve Blass", "Dock Ellis", "Nelson Briles"],
["Who hit the Pirates’ only home run in the decisive Game 7 of the 1979 World Series?", "Willie Stargell", "Dave Parker", "Bill Madlock", "Richie Hebner"],
["Which former Pirates outfielder, known as The Cobra, was NL MVP runner-up to teammate Willie Stargell in 1979?", "Dave Parker", "Al Oliver", "Bill Robinson", "Bobby Bonds"],
["Which Penguin scored the overtime goal in Game 7 of the 1992 Patrick Division semifinal against Washington?", "Jaromír Jágr", "Mario Lemieux", "Ron Francis", "Kevin Stevens"],
["Which Pittsburgh team, renamed from the Pipers, moved to Minnesota for the 1968–69 ABA season?", "Pipers", "Condors", "Spirit", "Ironmen"]]]

const easyModern=[0,4,8,20]
const questions=[
  [...questionPools[0].filter((_,i)=>!easyModern.includes(i)), ...questionPools[2].slice(0,4)],
  [...questionPools[1], ...easyModern.map(i=>questionPools[0][i])],
  questionPools[2].slice(4)
]
// Shuffled bags are persisted by question number so a restart does not reset the rotation.
const key='threeRivers.cards.v3'
let bags=[[],[],[]],order=[],recent=[[],[],[]]
try{let saved=JSON.parse(localStorage.getItem(key))
if(saved?.length===3&&saved.every((a,k)=>Array.isArray(a)&&a.every(i=>questions[k][i])))bags=saved}catch{}
let difficultyDeck=[]
function plan(l){
if(l===0||!difficultyDeck.length){
  difficultyDeck=shuffle([0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,2,2,2])
  let medium=difficultyDeck.indexOf(0)
  ;[difficultyDeck[0],difficultyDeck[medium]]=[difficultyDeck[medium],difficultyDeck[0]]
}
order=difficultyDeck.slice(l*5,l*5+5)
}
function draw(){
let k=order[count],pool=questions[k]
if(!bags[k].length){let ids=pool.map((_,i)=>i);bags[k]=shuffle(recent[k]).concat(shuffle(ids.filter(i=>!recent[k].includes(i))))}
let i=bags[k].pop();recent[k]=[i,...recent[k]].slice(0,4)
try{localStorage.setItem(key,JSON.stringify(bags))}catch{}
return pool[i]}

