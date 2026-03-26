/*
  PitchIQ · data-questions.js
  ─────────────────────────────────────────────────────────────────
  Football IQ question bank. 50 questions across 5 categories:
  tactics, rules, history, positions, technical.
  ─────────────────────────────────────────────────────────────────
*/

export const QUESTIONS = [
  // ── TACTICS
  { id:'t01', cat:'tactics', q:'What formation uses 4 midfielders and 2 strikers?', opts:['4-4-2','4-2-3-1','3-5-2','4-6-0'], ans:0, xp:10 },
  { id:'t02', cat:'tactics', q:'In a high press, which primary goal does the team aim for?', opts:['Win the ball high up the pitch','Defend deep','Slow the game down','Protect the goalkeeper'], ans:0, xp:10 },
  { id:'t03', cat:'tactics', q:'What is a "false 9"?', opts:['A striker who drops deep to create space','An extra goalkeeper','A defensive midfielder','A winger who cuts inside'], ans:0, xp:15 },
  { id:'t04', cat:'tactics', q:'Which tactical shape gives most width and defensive cover?', opts:['4-3-3','5-3-2','3-4-3','4-4-2 diamond'], ans:1, xp:10 },
  { id:'t05', cat:'tactics', q:'What does "gegenpressing" mean?', opts:['Immediately pressing after losing the ball','Playing long balls','Defensive low block','Possession-based football'], ans:0, xp:15 },
  { id:'t06', cat:'tactics', q:'Which manager popularised the 4-2-3-1 at international level?', opts:['Joachim Löw','José Mourinho','Pep Guardiola','Arrigo Sacchi'], ans:0, xp:15 },
  { id:'t07', cat:'tactics', q:'A "libero" is a defender who is allowed to do what?', opts:['Move forward and join attacks','Play as goalkeeper','Take corners','Sprint past the striker'], ans:0, xp:15 },
  { id:'t08', cat:'tactics', q:'What is the role of an "inverted winger"?', opts:['Cuts inside to shoot or pass centrally','Hugs the touchline and crosses','Presses the opposition full-back','Tracks runs from deep midfield'], ans:0, xp:15 },
  { id:'t09', cat:'tactics', q:'Which formation is most commonly described as "park the bus"?', opts:['5-4-1','4-3-3','3-4-3','4-5-1 with pressing'], ans:0, xp:10 },
  { id:'t10', cat:'tactics', q:'What does "pressing triggers" refer to?', opts:['Cues that tell a team when to press','Referee signals','Pre-match rituals','Ball-out-of-play routines'], ans:0, xp:15 },

  // ── RULES
  { id:'r01', cat:'rules', q:'How many players can a team name on the substitutes bench in most leagues?', opts:['7','5','9','11'], ans:0, xp:5 },
  { id:'r02', cat:'rules', q:'A penalty kick is taken from how many yards/metres from goal?', opts:['12 yards (11m)','10 yards (9m)','18 yards (16m)','8 yards (7m)'], ans:0, xp:5 },
  { id:'r03', cat:'rules', q:'If a goalkeeper parries a shot and it goes in off a team-mate who was in an offside position, what is given?', opts:['Goal — not offside','Offside — free kick','Penalty','Goal kick'], ans:0, xp:15 },
  { id:'r04', cat:'rules', q:'What must happen before a corner kick is taken?', opts:['Ball placed in the arc','Goalkeeper must be on the line','Defenders must be 10 yards away','Goal is checked by VAR'], ans:2, xp:10 },
  { id:'r05', cat:'rules', q:'How long is extra time in a knockout match?', opts:['2×15 minutes','2×10 minutes','1×30 minutes','3×10 minutes'], ans:0, xp:5 },
  { id:'r06', cat:'rules', q:'A direct free kick can be scored directly against whom?', opts:['The opposing team','Only the goalkeeper','Your own team','Nobody — must be touched'], ans:0, xp:5 },
  { id:'r07', cat:'rules', q:'What colour card results in a player being temporarily suspended under some youth rules?', opts:['Blue','Orange','White','Green'], ans:0, xp:10 },
  { id:'r08', cat:'rules', q:'If the ball hits the referee and goes into the net, what is awarded?', opts:['Dropped ball','Goal','Goal kick','Corner'], ans:0, xp:10 },
  { id:'r09', cat:'rules', q:'The offside rule applies at which moment?', opts:['When the ball is played, not when received','When the player receives the ball','When the player shoots','At kick-off'], ans:0, xp:10 },
  { id:'r10', cat:'rules', q:'A handball is automatically penalised if a player scores or creates a goal with the hand — true or false?', opts:['True','False — only deliberate handballs count','Only in the penalty box','Only if VAR spots it'], ans:0, xp:10 },

  // ── HISTORY
  { id:'h01', cat:'history', q:'Which country has won the most FIFA World Cups?', opts:['Brazil','Germany','Italy','Argentina'], ans:0, xp:5 },
  { id:'h02', cat:'history', q:'In what year was the first World Cup held?', opts:['1930','1924','1938','1950'], ans:0, xp:5 },
  { id:'h03', cat:'history', q:'Which player has won the most Ballon d\'Or awards?', opts:['Lionel Messi','Cristiano Ronaldo','Ronaldo Nazário','Michel Platini'], ans:0, xp:10 },
  { id:'h04', cat:'history', q:'Who scored the "Hand of God" goal?', opts:['Diego Maradona','Pelé','Zinedine Zidane','Roberto Baggio'], ans:0, xp:5 },
  { id:'h05', cat:'history', q:'Which club has won the most UEFA Champions League titles?', opts:['Real Madrid','AC Milan','Bayern Munich','Liverpool'], ans:0, xp:5 },
  { id:'h06', cat:'history', q:'The Premier League was founded in which year?', opts:['1992','1988','1996','1985'], ans:0, xp:5 },
  { id:'h07', cat:'history', q:'Who was the top scorer at the 2022 World Cup?', opts:['Kylian Mbappé','Lionel Messi','Olivier Giroud','Richarlison'], ans:0, xp:10 },
  { id:'h08', cat:'history', q:'Which nation hosted the 2002 World Cup jointly?', opts:['Japan & South Korea','China & Japan','USA & Mexico','Australia & Japan'], ans:0, xp:5 },
  { id:'h09', cat:'history', q:'What is the record for most goals scored in a single World Cup by one player?', opts:['13 — Just Fontaine (1958)','12 — Gerd Müller (1970)','10 — Ronaldo (2002)','8 — Pelé (1958)'], ans:0, xp:15 },
  { id:'h10', cat:'history', q:'Which English club was the last to win the European Cup before it became the Champions League?', opts:['Nottingham Forest','Aston Villa','Liverpool','Manchester United'], ans:2, xp:15 },

  // ── POSITIONS
  { id:'p01', cat:'positions', q:'What primary responsibility does a sweeper (libero) have?', opts:['Cover behind the defensive line','Mark the striker','Play as an attacking midfielder','Take set pieces'], ans:0, xp:10 },
  { id:'p02', cat:'positions', q:'A "box-to-box" midfielder is expected to do what?', opts:['Both defend and attack across the full pitch','Stay near the penalty area','Only track the opposition playmaker','Play as a second striker'], ans:0, xp:10 },
  { id:'p03', cat:'positions', q:'In a 4-3-3, what is the role of the two wide forwards?', opts:['Provide width and press from high','Stay central and support the striker','Track back as extra full-backs','Hold up play in the corners'], ans:0, xp:10 },
  { id:'p04', cat:'positions', q:'What does "DM" stand for in football positions?', opts:['Defensive Midfielder','Dynamic Midfielder','Deep Midfielder','Dual Midfielder'], ans:0, xp:5 },
  { id:'p05', cat:'positions', q:'Which position is most responsible for building play from the back?', opts:['Centre-back (ball-playing)','Striker','Winger','Goalkeeper'], ans:0, xp:10 },
  { id:'p06', cat:'positions', q:'An "enganche" is a specific creative role most associated with which country?', opts:['Argentina','Brazil','Spain','Germany'], ans:0, xp:15 },
  { id:'p07', cat:'positions', q:'What is the primary role of a "second striker" (SS)?', opts:['Link play between midfield and the main striker','Score goals from outside the area','Mark the opposition playmaker','Take corner kicks'], ans:0, xp:10 },
  { id:'p08', cat:'positions', q:'In a back three, the wide centre-backs must also be able to do what?', opts:['Carry the ball forward and act like wing-backs','Man-mark wingers','Take free kicks','Play as goalkeepers in emergencies'], ans:0, xp:10 },

  // ── TECHNICAL
  { id:'x01', cat:'technical', q:'What is a "first touch"?', opts:['Controlling the ball when receiving it','The first pass of a match','A dribbling move','A type of throw-in'], ans:0, xp:5 },
  { id:'x02', cat:'technical', q:'What technique is used to swerve the ball using the inside of the foot?', opts:['Inside curl','Trivela','Rabona','Knuckleball'], ans:0, xp:10 },
  { id:'x03', cat:'technical', q:'What is a "trivela" shot?', opts:['Struck with the outside of the foot','Struck with the heel','A volley from a cross','A header from a corner'], ans:0, xp:10 },
  { id:'x04', cat:'technical', q:'Which part of the foot provides the most power in a shot?', opts:['Instep (laces)','Toe','Heel','Outside'], ans:0, xp:5 },
  { id:'x05', cat:'technical', q:'What is "quick combination play" also known as in Spanish football culture?', opts:['Tiki-taka','Gegenpressing','Catenaccio','Total Football'], ans:0, xp:10 },
  { id:'x06', cat:'technical', q:'In heading, where on the forehead should contact be made for accuracy?', opts:['Centre of the forehead','Top of the head','Side of the head','The temple'], ans:0, xp:10 },
  { id:'x07', cat:'technical', q:'What is a "rabona"?', opts:['Kicking the ball with one leg crossed behind the standing leg','A bicycle kick','A nutmeg','A back-heel pass'], ans:0, xp:10 },
  { id:'x08', cat:'technical', q:'What does "pressing high" technically demand of every outfield player?', opts:['Compact shape, high work rate, immediate reactions','Staying close to their zone','Dribbling skills','Long-range shooting ability'], ans:0, xp:15 },
  { id:'x09', cat:'technical', q:'A knuckleball free kick is characterised by?', opts:['Minimal spin, unpredictable movement','Heavy backspin','Side spin that curves sharply','Very slow delivery'], ans:0, xp:15 },
  { id:'x10', cat:'technical', q:'What is the primary benefit of a "one-two" (wall pass)?', opts:['Beats a defender using only two touches','Tires out the opponent','Allows a long-range shot','Creates space on the wing'], ans:0, xp:10 },
];

export function getRandomQuestions(count = 10, category = null) {
  let pool = category ? QUESTIONS.filter(q => q.cat === category) : [...QUESTIONS];
  // Shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

export function getByCategory(cat) {
  return QUESTIONS.filter(q => q.cat === cat);
}
