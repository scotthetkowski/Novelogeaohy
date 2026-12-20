const data={"Michael Crichton":[[1966,"Odds On","As John Lange"],[1967,"Scratch One","As John Lange"],[1968,"Easy Go","As John Lange"],[1968,"A Case of Need","As Jeffery Hudson"],[1969,"Zero Cool","As John Lange"],[1969,"The Andromeda Strain"],[1969,"The Venom Business","As John Lange"],[1970,"Drug of Choice","As John Lange"],[1970,"Grave Descend","As John Lange"],[1970,"Dealing","With Douglas Crichton; as Michael Douglas"],[1970,"The Great Train Robbery (not included)",""],[1972,"Binary","As John Lange"],[1972,"The Terminal Man"],[1975,"The Great Train Robbery"],[1976,"Eaters of the Dead"],[1980,"Congo"],[1987,"Sphere"],[1990,"Jurassic Park","Jurassic Park #1"],[1992,"Rising Sun"],[1994,"Disclosure"],[1995,"The Lost World","Jurassic Park #2"],[1996,"Airframe"],[1999,"Timeline"],[2002,"Prey"],[2004,"State of Fear"],[2006,"Next"],[2009,"Pirate Latitudes"],[2011,"Micro","With Richard Preston"],[2017,"Dragon Teeth"],[2024,"Eruption","With James Patterson"]],"Robin Cook":[[1972,"The Year of the Intern"],[1977,"Coma"],[1979,"Sphinx"],[1981,"Brain"],[1982,"Fever"],[1983,"Godplayer"],[1985,"Mindbend"],[1987,"Outbreak"],[1988,"Mortal Fear"],[1989,"Mutation"],[1990,"Harmful Intent"],[1991,"Vital Signs"]],"John Saul":[[1977,"Suffer the Children"],[1978,"Punish the Sinners"],[1979,"Cry for the Strangers"],[1980,"Comes the Blind Fury"],[1981,"When the Wind Blows"],[1982,"The God Project"],[1984,"Brainchild"],[1985,"Hellfire"],[1986,"The Unwanted"],[1989,"Creature"]],"Arthur Herzog III":[[1974,"The Swarm"],[1976,"Heat"],[1977,"Orca"],[1978,"The Craving"],[1979,"IQ 83"]],"Stephen King":[[1974,"Carrie"],[1975,"'Salem's Lot"],[1977,"The Shining"],[1977,"Rage","As Richard Bachman"],[1978,"The Stand"],[1979,"The Long Walk","As Richard Bachman"],[1979,"The Dead Zone"],[1980,"Firestarter"],[1981,"Cujo"],[1982,"The Running Man","As Richard Bachman"],[1982,"The Dark Tower: The Gunslinger","The Dark Tower #1"],[1983,"Christine"],[1983,"Pet Sematary"]]};data['Michael Crichton']=data['Michael Crichton'].filter(b=>!b[1].includes('(not included)'));data['Michael Crichton'].push([1972,"The Carey Treatment (film)","Excluded"]);data['Michael Crichton']=data['Michael Crichton'].filter(b=>b[2]!=="Excluded");data['Michael Crichton'].push([1970,"The Last Tomb","As John Lange"]);data['Michael Crichton']=data['Michael Crichton'].filter(b=>b[1]!=="The Last Tomb");data['Michael Crichton'].push([1970,"The Last Tomb of Alexander the Great","Alternate title of Easy Go"]);data['Michael Crichton']=data['Michael Crichton'].filter(b=>b[1]!=="The Last Tomb of Alexander the Great");

// Bibliography expansion; existing title keys are retained for collection compatibility.
data["John Saul"].find(b=>b[1]==="Brainchild")[0]=1985;
data["John Saul"].find(b=>b[1]==="Hellfire")[0]=1986;
data["John Saul"].find(b=>b[1]==="The Unwanted")[0]=1987;
data["John Saul"].push([1984,"Nathaniel"],[1988,"The Unloved"],[1990,"Second Child"],[1990,"Sleepwalk"],[1991,"Darkness"],[1992,"Shadows"],[1993,"Guardian"],[1994,"The Homing"],[1995,"Black Lightning"],[1997,"The Presence"],[1999,"The Right Hand of Evil"],[2000,"Nightshade"],[2001,"The Manhattan Hunt Club"],[2002,"Midnight Voices"],[2005,"Perfect Nightmare"],[2006,"In the Dark of the Night"],[2007,"The Devil's Labyrinth"],[2008,"Faces of Fear"],[2009,"House of Reckoning"]);
data["Robin Cook"].push([1991,"Blindsight","Jack Stapleton / Laurie Montgomery #1"],[1992,"Terminal"],[1994,"Fatal Cure"],[1995,"Acceptable Risk"],[1995,"Contagion","Jack Stapleton / Laurie Montgomery #2"],[1997,"Chromosome 6","Jack Stapleton / Laurie Montgomery #3"],[1997,"Invasion"],[1998,"Toxin"],[1999,"Vector","Jack Stapleton / Laurie Montgomery #4"],[2000,"Abduction"],[2001,"Shock"],[2003,"Seizure"],[2005,"Marker","Jack Stapleton / Laurie Montgomery #5"],[2006,"Crisis","Jack Stapleton / Laurie Montgomery #6"],[2007,"Critical","Jack Stapleton / Laurie Montgomery #7"],[2008,"Foreign Body","Jack Stapleton / Laurie Montgomery #8"],[2009,"Intervention","Jack Stapleton / Laurie Montgomery #9"],[2010,"Cure","Jack Stapleton / Laurie Montgomery #10"],[2011,"Death Benefit","Pia Grazdani #1"],[2012,"Nano","Pia Grazdani #2"],[2014,"Cell"],[2015,"Host"],[2017,"Charlatans"],[2018,"Pandemic","Jack Stapleton / Laurie Montgomery #11"],[2019,"Genesis","Jack Stapleton / Laurie Montgomery #12"],[2021,"Viral"],[2022,"Night Shift","Jack Stapleton / Laurie Montgomery #13"],[2023,"Manner of Death","Jack Stapleton / Laurie Montgomery #14"],[2024,"Bellevue"],[2025,"Spasm","Jack Stapleton / Laurie Montgomery #15"],[2026,"Bleed","Jack Stapleton / Laurie Montgomery #16"]);
data["Michael Crichton"].find(b=>b[1]==="Easy Go")[2]="As John Lange; also titled The Last Tomb";
data["Michael Crichton"].find(b=>b[1]==="Drug of Choice")[2]="As John Lange; also titled Overkill";
data["Michael Crichton"].push([2026,"A Murder in Hollywood","Written as John Lange; posthumous"]);
data["Stephen King"].push(...[[1981,"Roadwork","As Richard Bachman"],[1983,"Cycle of the Werewolf"],[1984,"The Talisman","With Peter Straub"],[1984,"Thinner","As Richard Bachman"],[1984,"The Eyes of the Dragon"],[1986,"It"],[1987,"The Dark Tower: The Drawing of the Three","The Dark Tower #2"],[1987,"Misery"],[1987,"The Tommyknockers"],[1989,"The Dark Half"],[1991,"The Dark Tower: The Waste Lands","The Dark Tower #3"],[1991,"Needful Things"],[1992,"Gerald's Game"],[1992,"Dolores Claiborne"],[1994,"Insomnia"],[1995,"Rose Madder"],[1996,"The Green Mile","Originally published in six installments"],[1996,"Desperation"],[1996,"The Regulators","As Richard Bachman"],[1997,"The Dark Tower: Wizard and Glass","The Dark Tower #4"],[1998,"Bag of Bones"],[1999,"The Girl Who Loved Tom Gordon"],[2001,"Dreamcatcher"],[2001,"Black House","With Peter Straub"],[2002,"From a Buick 8"],[2003,"The Dark Tower: Wolves of the Calla","The Dark Tower #5"],[2004,"The Dark Tower: Song of Susannah","The Dark Tower #6"],[2004,"The Dark Tower","The Dark Tower #7"],[2005,"The Colorado Kid"],[2006,"Cell"],[2006,"Lisey's Story"],[2007,"Blaze","As Richard Bachman"],[2008,"Duma Key"],[2009,"Under the Dome"],[2011,"11/22/63"],[2012,"The Dark Tower: The Wind Through the Keyhole","The Dark Tower #4.5"],[2013,"Joyland"],[2013,"Doctor Sleep"],[2014,"Mr. Mercedes","Bill Hodges #1"],[2014,"Revival"],[2015,"Finders Keepers","Bill Hodges #2"],[2016,"End of Watch","Bill Hodges #3"],[2017,"Sleeping Beauties","With Owen King"],[2017,"Gwendy's Button Box","With Richard Chizmar; novella"],[2018,"The Outsider"],[2018,"Elevation","Novella"],[2019,"The Institute"],[2021,"Later"],[2021,"Billy Summers"],[2022,"Gwendy's Final Task","With Richard Chizmar"],[2022,"Fairy Tale"],[2023,"Holly"],[2025,"Never Flinch"],[2026,"Other Worlds Than These"]]);
data["Arthur Herzog III"].find(b=>b[1]==="Heat").splice(0,3,1977,"Heat","Revised 1989");
data["Arthur Herzog III"].find(b=>b[1]==="IQ 83")[0]=1978;
data["Arthur Herzog III"].find(b=>b[1]==="The Craving")[0]=1982;
data["Arthur Herzog III"].find(b=>b[1]==="Orca")[2]="1977 Pocket Books edition; 1976 also reported";
data["Arthur Herzog III"].push(...[[1975,"Earthsound"],[1978,"Make Us Happy","America #1"],[1979,"Glad to Be Here","America #2"],[1980,"Aries Rising"],[1984,"L*S*I*T*T","Also titled Takeover; original year disputed"],[2003,"The Village Buyers"],[2004,"Icetopia"],[2004,"Imortalon","Earlier publication date reported; verification pending"],[2008,"Polar Swap"],[2012,"The Village That Moved to Mexico","Posthumous ebook; earlier title/date under review"]]);
for(const [author,books] of Object.entries({"Stephen King":[[1978,"Night Shift","Collection"],[1981,"Danse Macabre","Nonfiction"],[1982,"Different Seasons","Collection"],[1985,"Skeleton Crew","Collection"],[1990,"Four Past Midnight","Collection"],[1993,"Nightmares & Dreamscapes","Collection"],[1999,"Hearts in Atlantis","Collection"],[2000,"On Writing","Nonfiction"],[2002,"Everything's Eventual","Collection"],[2004,"Faithful","Nonfiction; with Stewart O'Nan"],[2008,"Just After Sunset","Collection"],[2009,"UR","Digital novella"],[2010,"Blockade Billy","Novella"],[2010,"Full Dark, No Stars","Collection"],[2013,"Guns","Digital essay"],[2013,"The Dark Man","Illustrated poem"],[2015,"The Bazaar of Bad Dreams","Collection"],[2020,"If It Bleeds","Collection"],[2024,"You Like It Darker","Collection"]],"Michael Crichton":[[1970,"Five Patients","Nonfiction"],[1977,"Jasper Johns","Nonfiction"],[1983,"Electronic Life","Nonfiction"],[1988,"Travels","Memoir"]],"John Saul":[[1996,"The Blackstone Chronicles","Originally serialized in six installments, 1996–1997"],[2004,"Black Creek Crossing"]]}))data[author].push(...books.filter(b=>!data[author].some(x=>x[1]===b[1])));
data["John Saul"].find(b=>b[1]==="The Blackstone Chronicles")[0]=1997;
data["John Saul"].find(b=>b[1]==="The Blackstone Chronicles")[2]="Originally serialized in six installments in 1997";
for(const books of Object.values(data))books.sort((a,b)=>a[0]-b[0]);

const meta={"The Andromeda Strain":{publisher:"Alfred A. Knopf",format:"Hardcover"},"The Terminal Man":{publisher:"Alfred A. Knopf",format:"Hardcover"},"The Great Train Robbery":{publisher:"Alfred A. Knopf",format:"Hardcover"}};
for(const [title,[publisher,format]] of Object.entries({"The Swarm":["Simon and Schuster","Hardcover"],"Earthsound":["Simon and Schuster","Hardcover"],"Heat":["Simon and Schuster","Hardcover"],"Orca":["Pocket Books","Paperback"],"IQ 83":["Simon and Schuster","Hardcover"],"Make Us Happy":["Thomas Y Crowell","Hardcover"],"Glad to Be Here":["Thomas Y Crowell","Hardcover"],"Aries Rising":["Richard Marek Publishers","Hardcover"],"The Craving":["Dell Books","Paperback"],"The Village Buyers":["iUniverse","Paperback"],"Icetopia":["iUniverse","Paperback"],"Imortalon":["iUniverse","Paperback"],"Polar Swap":["iUniverse","Paperback"]}))meta[title]={publisher,format,source:"https://sf-encyclopedia.com/entry/herzog_arthur"};
for(const [title,[publisher,format,date]] of Object.entries({"Carrie":["Doubleday","Hardcover","1974-04-05"],"'Salem's Lot":["Doubleday","Hardcover","1975-10-17"],"The Shining":["Doubleday","Hardcover","1977-01-28"],"Rage":["Signet","Mass market paperback"],"The Long Walk":["Signet","Mass market paperback"],"Roadwork":["Signet","Mass market paperback"],"The Running Man":["Signet","Mass market paperback"],"Thinner":["New American Library","Hardcover"],"The Stand":["Doubleday","Hardcover"],"The Dead Zone":["Viking","Hardcover"],"Firestarter":["Viking","Hardcover"],"Cujo":["Viking","Hardcover"],"Christine":["Viking","Hardcover"],"Pet Sematary":["Doubleday","Hardcover"],"It":["Viking","Hardcover"],"Misery":["Viking","Hardcover"],"Odds On":["Signet","Mass market paperback"],"Scratch One":["Signet","Mass market paperback"],"Easy Go":["Signet","Mass market paperback"],"A Case of Need":["World Publishing Company","Hardcover"],"Jurassic Park":["Alfred A. Knopf","Hardcover"],"Sphere":["Alfred A. Knopf","Hardcover"],"Congo":["Alfred A. Knopf","Hardcover"],"Rising Sun":["Alfred A. Knopf","Hardcover"],"Disclosure":["Alfred A. Knopf","Hardcover"],"The Lost World":["Alfred A. Knopf","Hardcover"],"Airframe":["Alfred A. Knopf","Hardcover"],"Timeline":["Alfred A. Knopf","Hardcover"],"Coma":["Little, Brown","Hardcover"]}))meta[title]={...meta[title],publisher,format,date,provisional:true};
const authorSources={"Stephen King":"https://stephenking.com/bibliography/","Michael Crichton":"https://michaelcrichton.com/works/","Arthur Herzog III":"https://sf-encyclopedia.com/entry/herzog_arthur"};

// Stable work identifiers retain compatibility with existing bookshelf records.
const works=Object.entries(data).flatMap(([author,books])=>books.map(([year,title,note])=>({id:author+'::'+title,author,title,year,note:note||'',verification:'provisional'})));
const editions=works.filter(w=>meta[w.title]).map(w=>({id:w.id+'::original-candidate',workId:w.id,role:'original-candidate',publisher:meta[w.title].publisher||null,format:meta[w.title].format||null,date:meta[w.title].date||null,isbn:null,cover:null,source:meta[w.title].source||authorSources[w.author]||null,verification:'provisional'}));
const editionsFor=workId=>editions.filter(e=>e.workId===workId);

// Source-reviewed early Crichton publications; conflicting dates remain documented.
const crichtonSource='https://sf-encyclopedia.com/entry/crichton_michael';
const crichtonPublisher='https://www.blackstonepublishing.com/blogs/news/blackstone-to-publish-8-michael-crichton-novels';
for(const [title,year,publisher,format] of [
['Odds On',1966,'Signet / New American Library','Mass market paperback'],
['Scratch One',1967,'Signet / New American Library','Mass market paperback'],
['Easy Go',1968,'Signet / New American Library','Mass market paperback'],
['Zero Cool',1969,'Signet / New American Library','Mass market paperback'],
['The Venom Business',1969,'World Publishing Company','Hardcover'],
['Drug of Choice',1970,'Signet / New American Library','Mass market paperback'],
['Grave Descend',1970,'Signet / New American Library','Mass market paperback'],
['Binary',1972,'Alfred A. Knopf','Hardcover'],
['The Andromeda Strain',1969,'Alfred A. Knopf','Hardcover'],
['The Terminal Man',1972,'Alfred A. Knopf','Hardcover'],
['Eaters of the Dead',1976,'Alfred A. Knopf','Hardcover'],
['Jurassic Park',1990,'Alfred A. Knopf','Hardcover'],
['The Lost World',1995,'Alfred A. Knopf','Hardcover']]){
const work=works.find(w=>w.author==='Michael Crichton'&&w.title===title);
if(!work)continue;
const record={id:work.id+'::original-candidate',workId:work.id,role:'original-candidate',publisher,format,date:null,year,isbn:null,cover:null,source:crichtonSource,verification:'provisional'};
const i=editions.findIndex(e=>e.id===record.id);if(i<0)editions.push(record);else editions[i]=record;
work.year=year;work.sources=[crichtonSource,crichtonPublisher];
}
for(const [title,year,publisher,editionTitle] of [['Easy Go',1974,'Bantam Books','The Last Tomb'],['Drug of Choice',1972,'Sphere Books','Overkill']]){
const work=works.find(w=>w.author==='Michael Crichton'&&w.title===title);
editions.push({id:work.id+'::'+year+'::'+editionTitle,workId:work.id,role:'alternate-title',title:editionTitle,year,publisher,format:'Paperback',date:null,isbn:null,cover:null,source:crichtonSource,verification:'provisional'});
}
for(const [title,note] of [['Scratch One','As John Lange; 1967 supported by publisher and SFE; official author site lists 1969.'],['Easy Go','As John Lange; 1968 supported by publisher and SFE; official author site lists 1967. Also titled The Last Tomb.']]){
const b=data['Michael Crichton'].find(b=>b[1]===title);b[2]=note;works.find(w=>w.author==='Michael Crichton'&&w.title===title).note=note;
}

 // Edition-specific identifiers, with source and date confidence kept separate.
for(const [title,year,isbn,pages,source,date] of [
['Congo',1980,'0394513924',348,'https://en.wikipedia.org/wiki/Congo_(novel)','1980-11-12'],
['Sphere',1987,'0394561104',385,'https://openlibrary.org/books/OL2741255M/Sphere','1987-05-12'],
['Jurassic Park',1990,'0394588169',448,'https://www.abebooks.com/book-search/isbn/0394588169/first-edition/','1990-11-20'],
['The Lost World',1995,'0679419462',393,'https://openlibrary.org/books/OL33896389M/The_Lost_World','1995-09-20']]){
const work=works.find(w=>w.author==='Michael Crichton'&&w.title===title);
const e=editions.find(e=>e.workId===work.id&&e.role==='original-candidate');
if(e)Object.assign(e,{year,isbn,pages,source,date,dateVerification:'provisional',verification:'provisional',printingNote:'ISBN identifies the edition, not necessarily the first printing.'});
}

 // US hardcover candidates, with pagination omitted where sources disagree.
for(const [title,year,publisher,isbn,pages,source] of [
['Rising Sun',1992,'Alfred A. Knopf','0394589424',null,'https://www.publishersweekly.com/pw/authorpage/michael-crichton.html'],
['Disclosure',1994,'Alfred A. Knopf','0679419454',597,'https://en.wikipedia.org/wiki/Disclosure_(novel)'],
['Airframe',1996,'Alfred A. Knopf','0679446486',352,'https://en.wikipedia.org/wiki/Airframe_(novel)'],
['Timeline',1999,'Alfred A. Knopf','0679444815',464,'https://www.publishersweekly.com/pw/authorpage/michael-crichton.html'],
['Prey',2002,'HarperCollins','0066214122',367,'https://highschoolbioethics.georgetown.edu/bibliographies/webfictionbooks.pdf'],
['State of Fear',2004,'HarperCollins','9780066214139',null,'https://www.publishersweekly.com/pw/authorpage/michael-crichton.html'],
['Next',2006,'HarperCollins','0060872985',431,'https://highschoolbioethics.georgetown.edu/bibliographies/webfictionbooks.pdf']]){
const work=works.find(w=>w.author==='Michael Crichton'&&w.title===title);if(!work)continue;
const id=work.id+'::original-candidate',record={id,workId:work.id,role:'original-candidate',year,publisher,format:'Hardcover',isbn,pages,date:null,cover:null,source,verification:'provisional',printingNote:'US edition candidate; ISBN does not establish first printing.'};
const i=editions.findIndex(e=>e.id===id);if(i<0)editions.push(record);else editions[i]=record;
}
{
const work=works.find(w=>w.author==='Michael Crichton'&&w.title==='Eaters of the Dead');
if(work)editions.push({id:work.id+'::1999::13th-warrior',workId:work.id,role:'alternate-title',title:'The 13th Warrior',year:1999,publisher:'Ballantine Books',format:'Paperback',isbn:null,source:'https://sf-encyclopedia.com/entry/crichton_michael',verification:'provisional'});
}

for(const [title,isbn,pages,date,source] of [
['The Andromeda Strain','0394415256',295,'1969-05-12','https://www.fedpo.com/BookGuide.php/Last/Crichton/Michael'],
['The Terminal Man','0394447689',247,'1972-04-12','https://en.wikipedia.org/wiki/The_Terminal_Man'],
['The Great Train Robbery','0394494016',266,'1975-05','https://bestsellers.lib.virginia.edu/submissions/184.html'],
['Eaters of the Dead','0394494008',288,'1976-03','https://en.wikipedia.org/wiki/Eaters_of_the_Dead']]){
const w=works.find(w=>w.author==='Michael Crichton'&&w.title===title);if(!w)continue;const id=w.id+'::original-candidate';let e=editions.find(e=>e.id===id);if(!e){e={id,workId:w.id,role:'original-candidate'};editions.push(e)}Object.assign(e,{publisher:'Alfred A. Knopf',format:'Hardcover',isbn,pages,date,source,verification:'provisional',printingNote:title==='The Andromeda Strain'?'First-edition guide records 295 pages; other sources report 350. First edition stated on copyright page.':title==='The Terminal Man'||title==='The Great Train Robbery'?'First edition stated on copyright page (FEDPO collector guide).':'ISBN alone does not identify first printing.'});
}
for(const [title,year,publisher,isbn,editionTitle] of [
['The Andromeda Strain',1969,'Jonathan Cape','0224617907'],['The Andromeda Strain',1970,'Corgi','0552084409'],['The Andromeda Strain',1976,'Corgi','0552100994'],['The Andromeda Strain',1980,'Triad','0586050450'],['The Terminal Man',1972,'Jonathan Cape','0224007777'],['The Terminal Man',1974,'Corgi','0552095443'],['Binary',1972,'Heinemann','0434402559'],['Binary',1974,'Pan Books','0330237446'],['Zero Cool',1972,'Sphere','0722154054'],['Easy Go',1972,'Sphere','0722154070'],['Drug of Choice',1972,'Sphere','0722154062','Overkill'],['The Great Train Robbery',1975,'Jonathan Cape','0224011898'],['Eaters of the Dead',1976,'Jonathan Cape','0224013068'],['Eaters of the Dead',1978,'Triad','0586044981'],['Congo',1981,'Allen Lane','0713914165'],['Congo',1981,'Penguin','014005863X']]){
const w=works.find(w=>w.author==='Michael Crichton'&&w.title===title);if(!w)continue;const e=editions.find(e=>e.workId===w.id&&(e.isbn===isbn||(editionTitle&&e.title===editionTitle&&e.year===year)));const record={id:w.id+'::'+isbn,workId:w.id,role:editionTitle?'alternate-title':'subsequent',title:editionTitle||title,year,publisher,isbn,source:'https://obnb.uk/a00113643-michael-crichton',verification:'provisional'};if(e)Object.assign(e,record);else editions.push(record);
}
{
const w=works.find(w=>w.author==='Michael Crichton'&&w.title==='Jurassic Park');if(w){const e=editions.find(e=>e.workId===w.id&&e.role==='original-candidate');if(e){e.role='subsequent';e.printingNote='First US trade edition, preceded by signed Franklin Library edition.';}editions.push({id:w.id+'::franklin-1990',workId:w.id,role:'original-candidate',year:1990,publisher:'Franklin Library',format:'Signed hardcover',pages:400,source:'https://www.fedpo.com/BookGuide.php/Last/Crichton/Michael',verification:'provisional',printingNote:'Collector guide identifies this as preceding the Knopf trade edition.'});}}

/* Unified chronological author bibliography. Screenplays and estate sequels are explicitly identified. */
for(const [year,title,note] of [[1973,"Westworld","Screenplay"],[1996,"Twister","Screenplay; with Anne-Marie Martin"],[2019,"The Andromeda Evolution","Estate-authorized sequel by Daniel H. Wilson"]]){
 if(!data["Michael Crichton"].some(b=>b[1]===title)){data["Michael Crichton"].push([year,title,note]);works.push({id:"Michael Crichton::"+title,author:"Michael Crichton",title,year,note});}
}
data["Michael Crichton"].find(b=>b[1]==="Dealing")[0]=1971;
data["Michael Crichton"].sort((a,b)=>a[0]-b[0]);

/* Crichton reference bibliography: book publication, not film release dates.
   Keep original title keys so existing bookshelf records continue to work. */
{
 const a="Michael Crichton";
 const source="https://sf-encyclopedia.com/entry/crichton_michael";
 const official="https://michaelcrichton.com/works/";
 const publisher2026="https://www.blackstonepublishing.com/products/book-fxy7";
 const records=[
 ["A Case of Need",1968,"Signet / New American Library","Mass market paperback",source],
 ["Westworld",1974,"Bantam Books","Mass market paperback",source],
 ["Twister",1996,"Ballantine Books","Paperback",source],
 ["Pirate Latitudes",2009,"HarperCollins","Hardcover",source],
 ["Micro",2011,"HarperCollins","Hardcover",source],
 ["Dragon Teeth",2017,"HarperCollins","Hardcover",source],
 ["Eruption",2024,"Little, Brown and Company","Hardcover",source],
 ["A Murder in Hollywood",2026,"Blackstone Publishing","Hardcover",publisher2026,"9798212514309"]
 ];
 for(const [title,year,publisher,format,url,isbn] of records){
  const b=data[a].find(b=>b[1]===title); if(!b)continue;b[0]=year;
  const w=works.find(w=>w.id===a+"::"+title);if(w)w.year=year;
  const id=a+"::"+title+"::original-candidate";
  let e=editions.find(e=>e.id===id);
  if(!e){e={id,workId:a+"::"+title,role:"original-candidate"};editions.push(e)}
  Object.assign(e,{year,publisher,format,source:url,isbn:isbn||null,verification:"source-reviewed"});
 }
 // The SFE lists a Signet paperback; a World hardcover is also reported.
 const ac=editionsFor(a+"::A Case of Need").find(e=>e.role==="original-candidate");
 ac.format="Paperback (first-edition format disputed)";ac.verification="provisional";
 ac.printingNote="SFE lists Signet paperback; World Publishing hardcover is also reported. Priority not established.";
 const notes={"Scratch One":"As John Lange","Easy Go":"As John Lange; also The Last Tomb","Westworld":"Published screenplay / film tie-in","Twister":"Screenplay; with Anne-Marie Martin","The Andromeda Evolution":"Related novel by Daniel H. Wilson; not authored by Crichton","A Murder in Hollywood":"As John Lange; posthumous","Pirate Latitudes":"Posthumous","Dragon Teeth":"Posthumous","Micro":"Posthumous; completed by Richard Preston","Eruption":"Posthumous; completed by James Patterson"};
 for(const [title,note] of Object.entries(notes)){const b=data[a].find(b=>b[1]===title);if(b)b[2]=note;const w=works.find(w=>w.id===a+"::"+title);if(w)w.note=note}
 for(const [title,page] of [["Odds On","Odds_On"],["Scratch One","Scratch_One"],["The Venom Business","The_Venom_Business"]]){
  const e=editionsFor(a+"::"+title).find(e=>e.role==="original-candidate");
  if(e){e.coverArticle=page;e.coverSource="https://en.wikipedia.org/wiki/"+page;}
 }
 // Trade edition is separately identified, not substituted for the signed first.
 const jp=editionsFor(a+"::Jurassic Park").find(e=>e.role==="original-candidate");
 if(jp)jp.printingNote="Signed Franklin Library edition precedes the Knopf trade edition.";
 data[a].sort((x,y)=>x[0]-y[0]);
 for(const b of data[a]){const w=works.find(w=>w.id===a+"::"+b[1]);if(w)w.year=b[0]}
}

/* Source-captioned first-edition artwork. Images are reference thumbnails, not
   authentication of an individual copy. Wikipedia articles explicitly caption
   these lead images as first-edition covers. */
{
 const author="Michael Crichton";
 for(const [title,page,publisher,format,isbn,source,note] of [["Odds On","Odds_On","Signet / New American Library","Mass market paperback",null,"https://www.royalbooks.com/pages/books/159526/michael-crichton-john-lange/odds-on-first-edition","Signet P3068"],["Scratch One","Scratch_One"],["Easy Go","Easy_Go_(novel)"],["A Case of Need","A_Case_of_Need","World Publishing Company","Hardcover",null,"https://www.jwkbooks.com/pages/books/28512/jeffery-hudson-michael-crichton/a-case-of-need","First printing stated; $5.95 jacket price."],["Zero Cool","Zero_Cool"],["The Venom Business","The_Venom_Business"],["Drug of Choice","Drug_of_Choice",null,null,"045104116X"],["Grave Descend","Grave_Descend",null,null,null,"https://www.abebooks.com/first-edition/Grave-Descend-John-Lange-Michael-Crichton/31746269079/bd","Signet T4214; April 1970 first printing."],["Binary","Binary_(novel)",null,null,"0394479874","https://www.jwkbooks.com/pages/books/8241/john-lange-michael-crichton/binary"],["The Andromeda Strain","The_Andromeda_Strain",null,null,null,"https://www.fedpo.com/BookDetail.php/Andromeda-Strain","First edition stated on copyright page; $5.95 jacket price."],["The Terminal Man","The_Terminal_Man"],["The Great Train Robbery","The_Great_Train_Robbery_(novel)"],["Eaters of the Dead","Eaters_of_the_Dead"],["Congo","Congo_(novel)"],["Sphere","Sphere_(novel)"],["Rising Sun","Rising_Sun_(Crichton_novel)"],["Disclosure","Disclosure_(novel)"],["The Lost World","The_Lost_World_(Crichton_novel)"],["Airframe","Airframe_(novel)"],["Timeline","Timeline_(novel)"],["Prey","Prey_(novel)"],["State of Fear","State_of_Fear"],["Next","Next_(Crichton_novel)"],["Pirate Latitudes","Pirate_Latitudes",null,null,"9780061929373"],["Micro","Micro_(novel)",null,null,"9780060873028"],["Dragon Teeth","Dragon_Teeth",null,null,"9780062473356"],["Eruption","Eruption_(novel)",null,null,"0316565075"]]){
   const e=editionsFor(author+"::"+title).find(e=>e.role==="original-candidate");
   if(!e)continue;
   e.coverArticle=page;e.coverSource="https://en.wikipedia.org/wiki/"+encodeURIComponent(page);
   e.coverLabel="First-edition cover (source)";
   if(publisher)e.publisher=publisher;if(format)e.format=format;if(isbn)e.isbn=isbn;
   if(source)e.source=source;if(note)e.printingNote=note;
   e.coverVerification="source-captioned";
 }
 const jp=editionsFor(author+"::Jurassic Park");
 const limited=jp.find(e=>e.role==="original-candidate");
 const trade=jp.find(e=>e.publisher==="Alfred A. Knopf");
 if(limited){limited.source="https://www.fedpo.com/BookGuide.php/Last/Crichton";limited.coverSource="https://www.abebooks.com/signed-first-edition/Jurassic-Park-Crichton-Michael-Franklin-Library/32218221321/bd";limited.printingNote="Signed leatherbound first edition; issued before the trade edition."}
 if(trade){trade.role="first-trade";trade.source="https://www.baumanrarebooks.com/rare-books/crichton-michael/jurassic-park/111872.aspx";trade.coverSource=trade.source;trade.coverLabel="First trade cover (edition candidate)";}
}

/* Complete book-level Crichton checklist, including nonfiction and related works. */
{
 const a="Michael Crichton";
 const get=title=>editionsFor(a+"::"+title).find(e=>e.role==="original-candidate");
 for(const [title,year,publisher,format,isbn,pages,coverArticle,source,date,printingNote] of [["Five Patients",1970,"Alfred A. Knopf","Hardcover","0394425081",231,"Five_Patients","https://en.wikipedia.org/wiki/Five_Patients","1970-06"],["Dealing",1971,"Alfred A. Knopf","Hardcover","039442168X",222,"Dealing:_or_the_Berkeley-to-Boston_Forty-Brick_Lost-Bag_Blues","https://openlibrary.org/books/OL5701382M/Dealing",null,"Serialized beginning December 1970; first book edition 1971."],["Jasper Johns",1977,"Harry N. Abrams","Hardcover","0810911612",248,"Jasper_Johns_(book)","https://en.wikipedia.org/wiki/Jasper_Johns_(book)","1977-01"],["Electronic Life",1983,"Alfred A. Knopf","Hardcover","0394534069",209,"Electronic_Life","https://en.wikipedia.org/wiki/Electronic_Life","1983-08-12"],["Travels",1988,"Alfred A. Knopf","Hardcover","0394562364",377,"Travels_(book)","https://en.wikipedia.org/wiki/Travels_(book)"],["The Andromeda Evolution",2019,"HarperCollins","Hardcover","0062473271",384,"The_Andromeda_Evolution","https://www.rarebookcellar.com/pages/books/165288/michael-crichton-daniel-h-wilson/the-andromeda-evolution","2019-11-12","Related work written by Daniel H. Wilson."]]){
  let e=get(title);
  if(!e){e={id:a+"::"+title+"::original-candidate",workId:a+"::"+title,role:"original-candidate"};editions.push(e)}
  Object.assign(e,{year,publisher,format,isbn,pages,coverArticle,source,date:date||null,printingNote:printingNote||null,coverSource:"https://en.wikipedia.org/wiki/"+encodeURIComponent(coverArticle),coverLabel:"Source-captioned first-edition cover",verification:"source-reviewed"});
 }
 Object.assign(get("Westworld"),{isbn:"0553084410",pages:107,date:"1974-03",source:"https://www.laureatefinebooks.com/pages/books/133/michael-crichton/westworld",coverSource:"https://openlibrary.org/books/OL7817078M/Westworld",cover:"https://covers.openlibrary.org/b/olid/OL7817078M-M.jpg?default=false",coverLabel:"1974 edition image (unverified)",printingNote:"Bantam Q8441; March 1974 book publication, following the 1973 film."});
 Object.assign(get("Twister"),{isbn:"0345409701",source:"https://www.abebooks.com/first-edition/Twister-Michael-Crichton-Anne-Marie-Martin-Ballantine/32430213186/bd",cover:"https://i.etsystatic.com/5976775/r/il/091898/6401263983/il_1080xN.6401263983_a4lv.jpg",coverSource:"https://www.etsy.com/listing/1796308734/twister-by-michael-crichton-anne-marie",coverLabel:"1996 edition seller photo"});
 Object.assign(get("Jurassic Park"),{source:"https://www.fedpo.com/BookDetail.php/Jurassic-Park",cover:"https://pictures.abebooks.com/inventory/31064605998.jpg",coverSource:"https://www.barnebys.com/auctions/lot/jurassic-park-signed-1st-franklin-library-michael-crichton-fiction-and-literature-FKVpIli_oY6",coverLabel:"Signed Franklin edition photo"});
 const jp=editionsFor(a+"::Jurassic Park").find(e=>e.role==="first-trade");
 Object.assign(jp,{coverArticle:"Jurassic_Park_(novel)",coverSource:"https://en.wikipedia.org/wiki/Jurassic_Park_(novel)",coverLabel:"First trade cover",pages:399,source:"https://www.fedpo.com/BookDetail.php/Jurassic-Park",date:null});
 Object.assign(get("A Murder in Hollywood"),{date:"2026-05-05",pages:244,cover:"https://www.blackstonepublishing.com/cdn/shop/files/fxy7-Square-cover.jpg?v=1778778525&width=3000",coverSource:"https://www.blackstonepublishing.com/products/book-fxy7",coverLabel:"Publisher artwork (not hardcover photo)",printingNote:"Written in 1973; first published May 5, 2026."});
 // Distinguish the first US trade jackets from signed/limited issues.
 for(const title of ["Disclosure","The Lost World","Airframe"]){
  const e=get(title);e.coverLabel="First trade cover (source)";e.printingNote="Signed Franklin Library edition also exists; trade jacket shown.";
  const id=a+"::"+title+"::franklin";
  if(!editions.some(x=>x.id===id))editions.push({id,workId:a+"::"+title,role:"signed-limited",publisher:"Franklin Library",format:"Signed hardcover",year:title==="Disclosure"?1993:title==="The Lost World"?1995:1996,source:"https://artunderwraps.com/Michael-Crichton.html",verification:"source-reviewed"});
 }
 // The earlier provisional dispute was superseded by the hardcover record.
 Object.assign(get("A Case of Need"),{publisher:"NAL / World Publishing Company",format:"Hardcover",verification:"source-reviewed"});
}

// Standard retail editions only.
{
 const jp=editionsFor("Michael Crichton::Jurassic Park").find(e=>e.role==="first-trade");
 if(jp){jp.role="original-candidate";jp.coverLabel="First standard hardcover";jp.printingNote=null;}
 for(let i=editions.length-1;i>=0;i--){if(editions[i].role==="signed-limited"||editions[i].publisher==="Franklin Library")editions.splice(i,1);}
 for(const e of editions){if(e.role==="original-candidate"&&e.workId.startsWith("Michael Crichton::")){if((e.printingNote||"").includes("Signed Franklin Library"))e.printingNote=null;if(e.coverLabel==="First trade cover (source)")e.coverLabel="First standard hardcover (source)";}}
}

// Early standard US paperback records; first-edition priority and cover art remain under review.
for(const [title,year,publisher,format,isbn,source] of [
 [
  "A Case of Need",
  1969,
  "Signet",
  "Mass market paperback",
  null,
  "https://books.google.com/books/about/A_Case_of_Need.html?id=cg93WbGEOh8C"
 ],
 [
  "The Andromeda Strain",
  1970,
  "Dell Books",
  "Mass market paperback",
  null,
  "https://websites.umich.edu/johnloyd/books/details/9835.html"
 ],
 [
  "The Venom Business",
  1970,
  "Signet",
  "Mass market paperback",
  "0451042387",
  "https://www.abebooks.com/9780451042385/Venom-Business-Crichton-Michael-Writing-0451042387/plp"
 ],
 [
  "Five Patients",
  1971,
  "Bantam Books",
  "Mass market paperback",
  null,
  "https://www.ebay.com/itm/860230314300"
 ],
 [
  "Dealing",
  1972,
  "Bantam Books",
  "Mass market paperback",
  null,
  "https://www.zvab.com/DEALING-Berkeley-to-Boston-Forty-Brick-Lost-Bag/32201583782/bd"
 ],
 [
  "Binary",
  1973,
  "Bantam Books",
  "Mass market paperback",
  null,
  "https://www.abebooks.com/first-edition/Binary-First-PB-Edition-pseudonym-Michael/31717586766/bd"
 ],
 [
  "The Terminal Man",
  1973,
  "Bantam Books",
  "Mass market paperback",
  null,
  "https://books.google.com/books/about/The_Terminal_Man.html?id=N_npAAAAMAAJ"
 ],
 [
  "The Great Train Robbery",
  1976,
  "Bantam Books",
  "Mass market paperback",
  "0553024248",
  "https://www.bibliotheek.nl/catalogus/titel.750062835.html/the-great-train-robbery/"
 ],
 [
  "Eaters of the Dead",
  1977,
  "Bantam Books",
  "Mass market paperback",
  null,
  "https://search.worldcat.org/title/2907225"
 ],
 [
  "Congo",
  1981,
  "Avon Books",
  "Mass market paperback",
  "038056176X",
  "https://www.abebooks.com/9780380561766/Congo-Crichton-Michael-038056176X/plp"
 ],
 [
  "Electronic Life",
  1984,
  "Ballantine Books",
  "Paperback",
  "0345317394",
  "https://www.goodreads.com/work/editions/332143-electronic-life"
 ],
 [
  "Travels",
  1989,
  "Ballantine Books",
  "Mass market paperback",
  "0345359321",
  "https://www.goodreads.com/work/editions/856508-travels"
 ],
 [
  "Disclosure",
  1994,
  "Ballantine Books",
  "Mass market paperback",
  "0345391055",
  "https://www.abebooks.com/first-edition/Disclosure-Chichton-Michael-Ballantine-BooksA-Division/5560785774/bd"
 ],
 [
  "Timeline",
  2000,
  "Ballantine Books",
  "Mass market paperback",
  "0345417623",
  "https://bestsellers.lib.virginia.edu/submissions/314.html"
 ],
 [
  "Prey",
  2003,
  "HarperTorch",
  "Mass market paperback",
  "0061015725",
  "https://www.publishersweekly.com/pw/print/20031215/33670-paperback-bestsellers.html"
 ],
 [
  "State of Fear",
  2005,
  "Avon",
  "Mass market paperback",
  null,
  "https://www.goodreads.com/work/editions/1749610-state-of-fear?page=1"
 ],
 [
  "Next",
  2007,
  "Harper",
  "Mass market paperback",
  "0060873167",
  "https://www.fireflybookstore.com/next-220189/"
 ],
 [
  "Pirate Latitudes",
  2010,
  "Harper",
  "Mass market paperback",
  "9780061929380",
  "https://theobdb.com/books/um9bRwFYXJ/pirate-latitudes/editions"
 ],
 [
  "Micro",
  2012,
  "Harper",
  "Mass market paperback",
  "0060873175",
  "https://www.thriftbooks.com/w/micro-by-michael-crichton-richard---preston/253123/"
 ],
 [
  "Dragon Teeth",
  2018,
  "Harper Paperbacks",
  "Trade paperback",
  "9780062473387",
  "https://hudsonbooksellers.com/book/9780062473387"
 ],
 [
  "Eruption",
  2025,
  "Little, Brown and Company",
  "Trade paperback",
  "9781538743157",
  "https://www.jamespatterson.com/titles/james-patterson/eruption/9781538743157/"
 ],
 [
  "Sphere",
  1988,
  "Ballantine Books",
  "Mass market paperback",
  null,
  "https://www.booksamillion.com/product/A19036112110?id=9866406243493"
 ],
 [
  "Rising Sun",
  1992,
  "Ballantine Books",
  "Mass market paperback",
  "0345380371",
  "https://www.fictiondb.com/book/rising-sun~michael-crichton~58557.htm"
 ],
 [
  "Jurassic Park",
  1991,
  "Ballantine Books",
  "Mass market paperback",
  "0345370775",
  "https://library.usi.edu/record/168178?ln=en"
 ],
 [
  "The Lost World",
  1996,
  "Ballantine Books",
  "Mass market paperback",
  null,
  "https://postmarkedfromthestars.com/products/the-lost-world-michael-crichton-1996-ballantine-books-paperback"
 ],
 [
  "Airframe",
  1997,
  "Ballantine Books",
  "Mass market paperback",
  null,
  "https://www.ecrater.com/p/29526918/airframe-by-michael-crichton-1997-r22a6"
 ]
]){
 const workId="Michael Crichton::"+title;
 editions.push({id:workId+"::first-paperback",workId,role:"first-paperback",year,publisher,format,isbn,source,verification:"provisional"});
}

// Paperback-era author profiles and selected bibliographies. Existing keys remain unchanged.
const authorProfiles={
  "Ingo Swann": {
    "years": "1933–2013",
    "location": "Telluride, Colorado, USA",
    "bio": "Ingo Douglas Swann was born September 14, 1933, in Telluride, Colorado, and died January 31, 2013, in New York City. After a biology degree and three years in the US Army in the Far East, he settled in New York, worked at the United Nations Secretariat (1958–1969), and became a self-taught painter of \"cosmic art.\" From 1972 he was the star test subject of Stanford Research Institute's CIA-funded remote-viewing research — a term he is credited with coining — including a famous 1973 session describing rings around Jupiter years before Voyager. A 1995 independent review concluded remote viewing had never produced actionable intelligence, and the program was shut down. His one science-fiction novel, Star Fire (1978), draws directly on that world.",
    "collector": "Star Fire is Swann's only SF novel: Dell mass-market paperback, May 1978, John Berkey cover, with a Souvenir Press hardcover and Sphere paperback the same year in the UK. Earlier he published three Olympia Press erotic novels (1971) as Defence Eakens and Hero Haubold. Most of his other books are ESP/remote-viewing nonfiction, several self-published under Ingo Swann Books; the estate (Swann-Ryder Productions) has reissued them since 2018 and published previously unpublished manuscripts, including Psychic Literacy (2018), Preserving the Psychic Child and Resurrecting the Mysterious (2020), the 1976-written novel The Windy Song (2020), and Master of Harmlessness (2021), followed by the illustrated Stardust Highways (2023) and an edited Superpowers of the Human Biomind essay collection (2024). The Natural ESP (1987) and its revised retitling Everybody’s Guide to Natural ESP (1991) are catalogued as one work.",
    "links": [
      [
        "University of West Georgia — archival biography",
        "https://www.uwgperspective.com/around/stories/swann.html"
      ],
      [
        "The Encyclopedia of Science Fiction",
        "https://sf-encyclopedia.com/entry/swann_ingo"
      ],
      [
        "Bibliography and pen names",
        "https://psi-encyclopedia.spr.ac.uk/articles/ingo-swann/"
      ],
      [
        "CIA — history and assessment of remote viewing",
        "https://www.cia.gov/stories/story/ask-molly-did-cia-really-study-psychic-powers/"
      ],
      [
        "University of West Georgia — Ingo Swann papers",
        "https://aspace-uwg.galileo.usg.edu/repositories/2/resources/274"
      ],
      [
        "Ingo Swann estate",
        "https://ingoswann.com/works"
      ],
      [
        "American Visionary Art Museum — artist page",
        "https://www.avam.org/artists/ingo-swann"
      ]
    ]
  },
  "Arthur Herzog III": {
    "years": "1927–2010",
    "location": "New York, USA",
    "bio": "A journalist and novelist whose speculative disaster stories explored ecological catastrophe, earthquakes, climate change and genetic engineering. The Swarm and Orca reached film audiences, while books such as Earthsound and IQ 83 remain appealing finds for vintage thriller collectors.",
    "collector": "His novels are a natural starting point for collectors of science-based disaster fiction. Orca and The Craving are both documented in paperback editions from their original publication era.",
    "links": [
      [
        "The Encyclopedia of Science Fiction",
        "https://sf-encyclopedia.com/entry/herzog_arthur"
      ],
      [
        "New York State Literary Tree — biography",
        "https://nyslittree.org/authors/arthur-herzog-iii/"
      ]
    ]
  }
};
const bookDescriptions={
  "Ingo Swann::Star Fire": "A rock musician develops extraordinary psychic abilities and becomes the target of competing Cold War powers.",
  "Ingo Swann::Purple Fables: Quartet": "Four supernatural and philosophical stories about belief, institutions and human perception.",
  "Ingo Swann::The Windy Song": "A story of reincarnation and memory, written in 1976 and published after Swann’s death."
};
{
 const author="Ingo Swann", bibliography=[
 [
  1971,
  "Bigger than Life",
  "As Defence Eakens; adult fiction",
  "Olympia Press imprint",
  null,
  null
 ],
 [
  1971,
  "Honeymoon Perversion",
  "As Defence Eakens; adult fiction",
  "Olympia Press imprint",
  null,
  null
 ],
 [
  1971,
  "Golden Balls",
  "As Hero Haubold; adult fiction",
  "Olympia Press imprint",
  null,
  null
 ],
 [
  1975,
  "To Kiss Earth Good-Bye",
  "Memoir",
  "Hawthorn Books",
  "Hardcover",
  null
 ],
 [
  1975,
  "Cosmic Art",
  "Nonfiction; editor",
  "Hawthorn Books",
  null,
  null
 ],
 [
  1978,
  "Star Fire",
  "",
  "Dell Books",
  "Mass market paperback",
  "0440182190",
  "https://openlibrary.org/books/OL7518217M/Star_fire",
  "https://covers.openlibrary.org/b/olid/OL7518217M-M.jpg?default=false",
  "https://sf-encyclopedia.com/entry/swann_ingo",
  "Cover credited to John Berkey. A Souvenir Press hardcover was also issued in 1978."
 ],
 [
  1980,
  "What Will Happen to You When the Soviets Take Over",
  "Nonfiction; editor",
  "Starform",
  null,
  null
 ],
 [
  1987,
  "The Natural ESP",
  "Nonfiction; Also titled Everybody’s Guide to Natural ESP (1991)",
  "Bantam",
  null,
  null
 ],
 [
  1993,
  "Your Nostradamus Factor",
  "Nonfiction",
  "Simon & Schuster",
  null,
  null
 ],
 [
  1994,
  "Purple Fables: Quartet",
  "Collection of four fables",
  "Hampton Roads",
  "Paperback",
  null,
  "https://books.google.com/books?id=wHwAAAAACAAJ"
 ],
 [
  1996,
  "The Great Apparitions of Mary",
  "Nonfiction",
  "Crossroad",
  null,
  null
 ],
 [
  1998,
  "Penetration: The Question of Extraterrestrial and Human Telepathy",
  "Nonfiction",
  "Ingo Swann Books",
  null,
  null
 ],
 [
  1999,
  "Psychic Sexuality",
  "Nonfiction",
  "Ingo Swann Books",
  null,
  null
 ],
 [
  2000,
  "Secrets of Power, Volume I",
  "Nonfiction",
  "Ingo Swann Books",
  null,
  null
 ],
 [
  2002,
  "Secrets of Power, Volume II",
  "Nonfiction",
  "Ingo Swann Books",
  null,
  null
 ],
 [
  2003,
  "Reality Boxes and Other Black Holes in Human Consciousness",
  "Nonfiction",
  "Ingo Swann Books",
  null,
  null
 ],
 [
  2003,
  "The Wisdom Category",
  "Nonfiction",
  "Ingo Swann Books",
  null,
  null
 ],
 [
  2018,
  "Psychic Literacy: & the Coming Psychic Renaissance",
  "Nonfiction; Published posthumously",
  "Swann-Ryder Productions, LLC",
  "Trade paperback",
  "9781949214475",
  "https://www.spr.ac.uk/node/15611"
 ],
 [
  2020,
  "Preserving the Psychic Child",
  "Nonfiction; Published posthumously",
  "Swann-Ryder Productions, LLC",
  "Trade paperback",
  "9781949214345",
  "https://www.spr.ac.uk/node/15705"
 ],
 [
  2020,
  "Resurrecting the Mysterious: Ingo Swann's 'Great Lost Work'",
  "Nonfiction; Edited by Nick Cook; Published posthumously",
  "Swann-Ryder Productions, LLC",
  "Trade paperback",
  "9781949214192",
  "https://openlibrary.org/books/OL35291358M/Resurrecting_the_Mysterious"
 ],
 [
  2020,
  "The Windy Song",
  "Written in 1976; published posthumously in 2020",
  "Swann-Ryder Productions",
  "Paperback",
  "9781949214802",
  "https://centerlane-rv.org/books/windy-song",
  null,
  null,
  "Manuscript completed in 1976; the estate published it in 2020. No 1976 published edition is documented."
 ],
 [
  2021,
  "Master of Harmlessness",
  "Novella; Published posthumously",
  "Swann-Ryder Productions, LLC",
  "Trade paperback",
  "9781949214048",
  "https://www.isfdb.org/cgi-bin/title.cgi?2832569"
 ],
 [
  2023,
  "Stardust Highways: Ingo Swann's Art of Entertaining",
  "Nonfiction; Memoir; Edited by Elly Flippen; Published posthumously",
  "Swann-Ryder Productions, LLC",
  "Trade paperback",
  "9781949214703",
  "https://bookshop.org/p/books/stardust-highways-ingo-swann-s-art-of-entertaining-ingo-swann/0b4724d89a6c963b?&ean=9781949214703&next=t"
 ],
 [
  2024,
  "Why Do We Feel There Is More to Us Than We, or Anyone, Knows?",
  "Nonfiction; Collection; Edited by Elly Flippen; Published posthumously",
  "Swann-Ryder Productions, LLC",
  "Trade paperback",
  "9781949214352",
  "https://www.indigo.ca/products/why-do-we-feel-there-is-more-to-us-than-we-or-anyone-knows"
 ]
];
 data[author]=bibliography.map(([year,title,note])=>[year,title,note]);
 for(const [year,title,note,publisher,format,isbn,source,cover,coverSource,printingNote] of bibliography){
 const workId=author+"::"+title;
 const reference=source||"https://psi-encyclopedia.spr.ac.uk/articles/ingo-swann/";
 works.push({id:workId,author,title,year,note,verification:"source-reviewed",sources:[reference]});
 editions.push({id:workId+"::original-candidate",workId,role:"original-candidate",year,publisher,format,isbn,source:reference,cover:cover||null,coverSource:coverSource||null,printingNote:printingNote||null,verification:"source-reviewed",...(title==="Star Fire"?{country:"US",coverLabel:"Dell 1978 edition image (Open Library)"}:{})});
 }
 editions.push({id:author+"::Star Fire::first-hardcover",workId:author+"::Star Fire",role:"first-hardcover",year:1978,publisher:"Souvenir Press",format:"Hardcover",country:"UK",isbn:"028562346X",source:"https://openlibrary.org/books/OL9460338M/Star_Fire",verification:"source-reviewed"});
 editions.push({id:author+"::Star Fire::uk-paperback",workId:author+"::Star Fire",role:"additional-standard",year:1978,publisher:"Sphere",format:"Paperback",country:"UK",isbn:"0722183038",source:"https://obnb.uk/p8776186-star-fire",verification:"source-reviewed"});
}

// Hank Searls: paperback-era aviation, sea stories and crime fiction.
authorProfiles["Hank Searls"]={
  "years": "1922–2017",
  "location": "San Francisco, California, USA",
  "bio": "Henry Hunt Searls Jr. was born August 10, 1922, in San Francisco. He graduated from the U.S. Naval Academy in 1944 and served in the Navy until 1954. While flying reconnaissance missions over Newfoundland, he began writing detective and aviation stories. His experience at sea and in the air informed his later novels about flight, ocean survival and disaster. He also worked in television, writing for The Fugitive, including \"Never Wave Goodbye\" (1963). He died February 17, 2017, in Gig Harbor, Washington.",
  "collector": "Searls wrote space-race thrillers, crime paperbacks under the name Lee Costigan and The Penetrators under Anthony Gray. He wrote the paperback novelizations of Jaws 2 and Jaws: The Revenge; The Crowded Sky and The Pilgrim Project also reached the screen. For collectors of 1960s aerospace fiction, his early paperbacks are particularly interesting.",
  "links": [
    [
      "Williams College — Searchable Sea Literature biography",
      "https://sites.williams.edu/searchablesealit/s/searls-hank/"
    ],
    [
      "The Encyclopedia of Science Fiction",
      "https://sf-encyclopedia.com/entry/searls_hank"
    ],
    [
      "March 1962 Ellery Queen paperback directory",
      "https://electronicsandbooks.com/edt/manual/Old%20Pulp%20Magazines/%21%20new/Ellery%20Queen%27s%20Mystery%20Magazine%20-%20March%201962.pdf#page=103"
    ],
    [
      "British National Bibliography",
      "https://obnb.uk/a00406272-hank-searls"
    ]
  ]
};
{
 const author="Hank Searls", bibliography=[
 [
  1959,
  "Never Kill a Cop",
  "As Lee Costigan",
  "Pocket Books",
  "Mass market paperback",
  null,
  "https://www.iberlibro.com/primera-edicion/Never-Kill-Cop-Costigan-Lee-Pocket/30763863689/bd"
 ],
 [
  1959,
  "The Big X",
  "",
  "Harper & Brothers",
  "Hardcover",
  null,
  "https://sf-encyclopedia.com/entry/searls_hank"
 ],
 [
  1960,
  "The Crowded Sky",
  "",
  "Harper & Brothers",
  "Hardcover",
  null,
  "https://www.kirkusreviews.com/book-reviews/a/hank-searls-2/the-crowded-sky/"
 ],
 [
  1962,
  "The Astronaut",
  "",
  "Pocket Books",
  "Mass market paperback",
  null,
  "https://sf-encyclopedia.com/gallery.php?id=Searls-Astronaut.jpg",
  "https://sf-encyclopedia.com/gal/clute/Searls-Astronaut.jpg",
  "Pocket #6093, 35 cents, 149 pp. Paperback original; SFE/Encyclopedia.com 1960 date is an error (ISFDB: August 1962)."
 ],
 [
  1962,
  "The New Breed",
  "As Lee Costigan",
  "Fawcett Gold Medal",
  "Mass market paperback",
  null,
  "https://electronicsandbooks.com/edt/manual/Old%20Pulp%20Magazines/%21%20new/Ellery%20Queen%27s%20Mystery%20Magazine%20-%20March%201962.pdf#page=103",
  null,
  "The March 1962 Ellery Queen's Mystery Magazine paperback directory identifies this as an original paperback."
 ],
 [
  1964,
  "The Hard Sell",
  "As Lee Costigan",
  "Tower Books",
  "Mass market paperback",
  null,
  "https://oliye.net/opac/index.php?classid=&ctpag=25&forder=&formaction=search&ftitle=%D8%A8%D8%AD%D8%AB+%D8%A8%D8%A7%D9%84%D9%85%D8%A4%D9%84%D9%81&inxlibid=&inxlibname=&ipage=%7Bipage%7D&mtlng=en&mttyp=&q=Lee&qt=300"
 ],
 [
  1964,
  "The Pilgrim Project",
  "",
  "McGraw-Hill",
  "Hardcover",
  null,
  "https://www.isfdb.org/cgi-bin/title.cgi?20221",
  null,
  "First published May 25, 1964 (ISFDB; Kirkus). 1965 dates in some lists are the UK W. H. Allen hardcover and Crest paperback."
 ],
 [
  1965,
  "The Penetrators",
  "As Anthony Gray",
  "G. P. Putnam's Sons",
  "Hardcover",
  null,
  "https://www.isfdb.org/cgi-bin/pl.cgi?601667",
  null,
  "314 pp. First edition hardcover; Dell paperback followed August 1966. No verified Putnam jacket image located."
 ],
 [
  1969,
  "The Hero Ship",
  "",
  "World Publishing Company",
  "Hardcover",
  null,
  "https://sites.williams.edu/searchablesealit/s/searls-hank/"
 ],
 [
  1969,
  "The Lost Prince: Young Joe, the Forgotten Kennedy",
  "Nonfiction",
  "World Publishing Company",
  "Hardcover",
  null,
  "https://sites.williams.edu/searchablesealit/s/searls-hank/"
 ],
 [
  1971,
  "Pentagon",
  "",
  "Bernard Geis Associates",
  "Hardcover",
  null,
  "https://dondammassa.com/ck_sfs.htm"
 ],
 [
  1977,
  "Overboard",
  "",
  "W. W. Norton",
  "Hardcover",
  "0393083640",
  "https://www.bookstellyouwhy.com/pages/books/107056/hank-searls/overboard-1st-edition-1st-printing",
  null,
  "First published March 28, 1977 (Kirkus; Norton 1st edition, ISBN 0393083640). 1978 dates in some lists are the Pocket paperback."
 ],
 [
  1978,
  "Jaws 2",
  "Film novelization",
  "Bantam Books",
  "Mass market paperback",
  "0553117084",
  "https://www.goodreads.com/work/editions/401191-jaws-2"
 ],
 [
  1981,
  "Firewind",
  "",
  "Doubleday",
  "Hardcover",
  "038517084X",
  "https://www.fictiondb.com/book/firewind~hank-searls~189271.htm"
 ],
 [
  1982,
  "Sounding",
  "",
  "Random House",
  "Hardcover",
  "0394524713",
  "https://sf-encyclopedia.com/entry/searls_hank"
 ],
 [
  1984,
  "Blood Song",
  "",
  "Villard Books",
  "Hardcover",
  "0394535863",
  "https://www.fictiondb.com/book/blood-song~hank-searls~170344.htm"
 ],
 [
  1987,
  "Jaws: The Revenge",
  "Film novelization",
  "Berkley Books",
  "Mass market paperback",
  "0425105466",
  "https://sf-encyclopedia.com/entry/searls_hank"
 ],
 [
  1987,
  "Kataki",
  "",
  "McGraw-Hill",
  "Hardcover",
  "9780070560314",
  "https://www.publishersweekly.com/978-0-07-056031-4"
 ],
 [
  1988,
  "The Adventures of Mike Blair",
  "Collection",
  "Mysterious Press",
  "Trade paperback",
  "0892969180",
  "https://openlibrary.org/works/OL4453765W/The_adventures_of_Mike_Blair?edition=key%3A%2Fbooks%2FOL2402908M",
  "https://covers.openlibrary.org/b/olid/OL2402908M-M.jpg?default=false"
 ],
 [
  1991,
  "Altitude Zero",
  "",
  "W. W. Norton",
  "Hardcover",
  "0393029891",
  "https://www.fictiondb.com/book/altitude-zero~hank-searls~170343.htm"
 ],
 [
  2020,
  "The Complete Cases of Mike Blair",
  "Collection; posthumous",
  "Steeger Properties",
  "Trade paperback",
  "9781618275585",
  "https://www.thriftbooks.com/w/the-complete-cases-of-mike-blair_hank-searls/27411195/"
 ]
];
 data[author]=bibliography.map(([year,title,note])=>[year,title,note]);
 for(const [year,title,note,publisher,format,isbn,source,cover,printingNote] of bibliography){const workId=author+"::"+title,verification="source-reviewed";works.push({id:workId,author,title,year,note,verification,sources:[source]});editions.push({id:workId+"::original-candidate",workId,role:"original-candidate",year,publisher,format,isbn,source,cover:cover||null,coverSource:cover?source:null,coverLabel:cover?"Source-reported edition image":null,printingNote:printingNote||null,verification});}
 for(const [title,year,publisher,format,isbn,source,cover] of [
 [
  "The Big X",
  1960,
  "Dell Books",
  "Mass market paperback",
  null,
  "https://www.ebay.com/itm/257805355919"
 ],
 [
  "The Crowded Sky",
  1960,
  "Dell Books",
  "Mass market paperback",
  null,
  "https://openlibrary.org/books/OL47767239M/The_Crowded_Sky"
 ],
 [
  "The Pilgrim Project",
  1965,
  "Fawcett Crest",
  "Mass market paperback",
  null,
  "https://books.google.com/books/about/The_Pilgrim_Project.html?id=iHZk0QEACAAJ"
 ],
 [
  "The Hero Ship",
  1970,
  "Signet",
  "Mass market paperback",
  null,
  "https://www.alibris.com/The-Hero-Ship-Hank-Searls/book/2881607"
 ],
 [
  "The Lost Prince: Young Joe, the Forgotten Kennedy",
  1971,
  "Signet Books",
  "Mass market paperback",
  null,
  "https://www.abebooks.com/LOST-PRINCE-Young-Joe-Forgotten-Kennedy/13914431323/bd"
 ],
 [
  "Pentagon",
  1972,
  "Warner Paperback Library",
  "Mass market paperback",
  null,
  "https://postmarkedfromthestars.com/products/pentagon-hank-searls-1972-warner-paperback-library"
 ],
 [
  "Overboard",
  1978,
  "Pocket Books",
  "Mass market paperback",
  null,
  "https://www.ebay.com/itm/168928295953"
 ],
 [
  "Firewind",
  1982,
  "Berkley",
  "Mass market paperback",
  "0425053989",
  "https://www.fictiondb.com/book/firewind~hank-searls~189271.htm"
 ],
 [
  "Sounding",
  1982,
  "Ballantine Books",
  "Paperback",
  "0345298667",
  "https://thebookendaz.com/sounding/"
 ],
 [
  "Blood Song",
  1985,
  "Ballantine Books",
  "Paperback",
  "0345306635",
  "https://www.fictiondb.com/book/blood-song~hank-searls~170344.htm"
 ],
 [
  "Kataki",
  1988,
  "Berkley",
  "Mass market paperback",
  "0425112527",
  "https://www.fictiondb.com/book/kataki~hank-searls~83033.htm"
 ],
 [
  "The Penetrators",
  1966,
  "Dell Books",
  "Mass market paperback",
  null,
  "https://www.isfdb.org/cgi-bin/pl.cgi?365040"
 ],
 [
  "Altitude Zero",
  1993,
  "Jove",
  "Mass market paperback",
  "0515112704",
  "https://www.fictiondb.com/book/altitude-zero~hank-searls~170343.htm"
 ]
]){const workId=author+"::"+title;editions.push({id:workId+"::first-paperback",workId,role:"first-paperback",year,publisher,format,isbn,source,cover:cover||(isbn?"https://covers.openlibrary.org/b/isbn/"+isbn+"-M.jpg?default=false":null),coverLabel:"Edition image candidate",verification:"provisional"});}
 for(const [title,description] of Object.entries({"The Big X":"A test pilot confronts the risks of an experimental high-speed rocket aircraft.","The Crowded Sky":"Two aircraft on converging flights form the basis of an aviation disaster novel.","The Astronaut":"A comic novel about an unlikely man sent into the space program.","The Pilgrim Project":"A Cold War race to land a man on the Moon, adapted into the film Countdown.","The Penetrators":"A Cold War aviation technothriller published under the name Anthony Gray.","The Hero Ship":"A wartime naval adventure inspired by the author's service in the Pacific.","Overboard":"A married couple's sea voyage becomes a story of survival and strained relationships.","Firewind":"A devastating wildfire threatens a Southern California community.","Sounding":"A novel that explores human cruelty and survival through the perspective of an aging sperm whale.","Blood Song":"A historical thriller that links family ties to the California Gold Rush.","Kataki":"A historical thriller inspired by George H. W. Bush's wartime aviation experiences.","Altitude Zero":"A co-pilot faces a desperate crisis when a man takes control of her passenger plane."}))bookDescriptions[author+"::"+title]=description;
 for(const [title,description] of Object.entries({"Never Kill a Cop":"A Lee Costigan crime paperback original from Pocket Books.","The New Breed":"A Lee Costigan original novel tied to the ABC television series.","The Lost Prince: Young Joe, the Forgotten Kennedy":"A biography of Joseph P. Kennedy Jr., the eldest Kennedy brother, killed in the Second World War.","Pentagon":"A thriller set inside the Pentagon.","Jaws 2":"Novelization of the 1978 film; a great white shark returns to Amity.","Jaws: The Revenge":"Novelization of the 1987 film, the fourth Jaws picture.","The Adventures of Mike Blair":"Collected Mike Blair detective stories from the pulp magazines.","The Complete Cases of Mike Blair":"Posthumous complete collection of the Mike Blair cases, issued by Steeger Books in trade paperback and hardcover with Norman Saunders cover art."}))bookDescriptions[author+"::"+title]=description;
 editions.push({id:author+"::Jaws 2::first-hardcover",workId:author+"::Jaws 2",role:"first-hardcover",year:1978,publisher:"Nelson Doubleday",format:"Hardcover",isbn:null,source:"https://www.isfdb.org/cgi-bin/pl.cgi?282710",cover:null,coverSource:null,coverLabel:null,printingNote:"Book club edition only; no trade hardcover was published.",verification:"source-reviewed"});
}

authorProfiles["Thomas Page"]={
  "years": "Born 1942",
  "location": "Washington, D.C., USA",
  "bio": "Thomas Walker Page IV was born July 16, 1942. A publisher biography describes him as raised in North Carolina, educated at Elon College and the University of North Carolina, and a graduate of Columbia University's film program. His varied early employment included radio, advertising, fossil preparation and script work.",
  "collector": "Four genre novels from 1973 to 1981 are documented here. Page combined disaster fiction, creature horror and speculative science. His first novel was adapted as the 1975 film Bug, while The Spirit later resurfaced in the Paperbacks from Hell reissue series. The original editions were hardcovers; vintage mass market editions are recorded separately.",
  "links": [
    [
      "The Encyclopedia of Science Fiction",
      "https://sf-encyclopedia.com/entry/page_thomas"
    ],
    [
      "Publisher biography and hardcover record",
      "https://www.abebooks.com/9780399111846/Hephaestus-plague-Page-Thomas-0399111840/plp"
    ],
    [
      "1980 Charter Books advertisement",
      "https://fanac.org/fanzines/Algol/starship_38_v17n2_porter_1980-sp.pdf#page=39"
    ],
    [
      "Valancourt Books — The Man Who Would Not Die",
      "https://www.valancourtbooks.com/the-man-who-would-not-die-1981.html"
    ]
  ]
};
{
 const author="Thomas Page", bibliography=[
  [
    1973,
    "The Hephaestus Plague",
    "",
    "G. P. Putnam's Sons",
    "0399111840",
    "https://www.abebooks.com/9780399111846/Hephaestus-plague-Page-Thomas-0399111840/plp",
    "Fire-producing subterranean insects emerge after an earthquake, and a scientist becomes obsessed with their strange abilities."
  ],
  [
    1977,
    "The Spirit",
    "",
    "Rawson Associates",
    "9780892560325",
    "https://bookscouter.com/author/page-thomas",
    "An encounter with a mysterious creature in the Canadian wilderness leads to a terrifying pursuit of Bigfoot."
  ],
  [
    1978,
    "Sigmet Active",
    "",
    "Times Books",
    "9780812907742",
    "https://bookscouter.com/author/page-thomas",
    "An experiment unleashes a violent, seemingly purposeful storm in this weather-disaster thriller."
  ],
  [
    1981,
    "The Man Who Would Not Die",
    "",
    "Seaview Books",
    "9780872237162",
    "https://bookscouter.com/author/page-thomas",
    "A computerized life-support machine repeatedly revives a plane-crash victim, with disturbing supernatural consequences."
  ]
];
 data[author]=bibliography.map(([year,title,note])=>[year,title,note]);
 for(const [year,title,note,publisher,isbn,source,description] of bibliography){
  const workId=author+"::"+title;
  works.push({id:workId,author,title,year,note,verification:"source-reviewed",sources:["https://sf-encyclopedia.com/entry/page_thomas",source]});
  editions.push({id:workId+"::original-candidate",workId,role:"original-candidate",year,publisher,format:"Hardcover",isbn,source,cover:"https://covers.openlibrary.org/b/isbn/"+isbn+"-M.jpg?default=false",coverSource:source,coverLabel:"Edition image candidate",verification:"source-reviewed"});
  bookDescriptions[workId]=description;
 }
 for(const [title,year,publisher,isbn,source,cover,printingNote] of [
  [
    "The Hephaestus Plague",
    1975,
    "Bantam Books",
    null,
    "https://postmarkedfromthestars.com/products/the-hephaestus-plague-thomas-page-1975-bantam-books-paperback",
    null,
    "Bantam Q4943; first printing not confirmed."
  ],
  [
    "The Spirit",
    1978,
    "Ballantine Books",
    "0345276396",
    "https://openlibrary.org/books/OL9523013M/The_Spirit",
    "https://covers.openlibrary.org/b/olid/OL9523013M-M.jpg?default=false",
    null
  ],
  [
    "Sigmet Active",
    1980,
    "Charter Books",
    null,
    "https://fanac.org/fanzines/Algol/starship_38_v17n2_porter_1980-sp.pdf#page=39",
    null,
    "A contemporary publisher advertisement announces March 1980; some modern listings repeat the 1978 hardcover date."
  ],
  [
    "The Man Who Would Not Die",
    1982,
    "Signet",
    "9780451117632",
    "https://bookscouter.com/author/page-thomas",
    null,
    null
  ]
]){
  const workId=author+"::"+title;
  editions.push({id:workId+"::first-paperback",workId,role:"first-paperback",year,publisher,format:"Mass market paperback",isbn,source,cover:cover||(isbn?"https://covers.openlibrary.org/b/isbn/"+isbn+"-M.jpg?default=false":null),coverLabel:"Edition image candidate",printingNote,verification:"provisional"});
 }
}

// Edition-specific vintage cover references for Thomas Page.
for(const [title,role,cover,coverSource,coverLabel] of [
  [
    "The Hephaestus Plague",
    "original-candidate",
    "https://pictures.abebooks.com/inventory/32384154379._SL300_.jpg",
    "https://www.abebooks.com/first-edition/Hephaestus-Plague-Thomas-Page-First-Edition/32384154379/bd",
    "Seller-reported 1973 hardcover photo"
  ],
  [
    "The Hephaestus Plague",
    "first-paperback",
    "https://pictures.abebooks.com/inventory/32302250121._SL300_.jpg",
    "https://www.abebooks.com/servlet/BookDetailsPL?bi=32302250121",
    "Seller-reported 1975 Bantam cover"
  ],
  [
    "The Spirit",
    "original-candidate",
    "https://i.ebayimg.com/images/g/a88AAOSwpyBmrXOU/s-l1200.jpg",
    "https://www.ebay.com/itm/235680046006",
    "Seller-reported 1977 hardcover photo"
  ],
  [
    "The Spirit",
    "first-paperback",
    "https://pictures.abebooks.com/isbn/9780345276391-es.jpg",
    "https://www.iberlibro.com/9780345276391/Spirit-Page-Thomas-0345276396/plp",
    "ISBN-matched 1978 Ballantine cover candidate"
  ],
  [
    "Sigmet Active",
    "original-candidate",
    "https://covers.openlibrary.org/b/id/8289001-L.jpg",
    "https://openlibrary.org/books/OL4741601M",
    "1978 library catalog cover candidate"
  ],
  [
    "Sigmet Active",
    "first-paperback",
    "https://i.ebayimg.com/images/g/L2QAAOSwjPlmpWae/s-l1600.webp",
    "https://www.ebay.co.uk/itm/186596535971",
    "Seller-reported Charter paperback cover; date from contemporary publisher advertisement"
  ],
  [
    "The Man Who Would Not Die",
    "original-candidate",
    "https://covers.openlibrary.org/b/id/12845816-L.jpg",
    "https://openlibrary.org/books/OL3786352M",
    "1981 library catalog cover candidate"
  ],
  [
    "The Man Who Would Not Die",
    "first-paperback",
    "https://images.pangobooks.com/images/d6312f97-05f9-4d77-9e34-92f8e935acc4?crop=1%3A1&quality=85&width=800",
    "https://pangobooks.com/titles/the-man-who-would-not-die",
    "Seller-reported 1982 Signet paperback cover"
  ]
]){
 const e=editions.find(e=>e.workId==="Thomas Page::"+title&&e.role===role);
 if(e)Object.assign(e,{cover,coverSource,coverLabel});
}

// Early US paperback edition candidates for Arthur Herzog III; first printings remain provisional.
for(const [title,year,publisher,isbn,source] of [
  ["The Swarm",1975,"Signet","0451063511","https://www.abebooks.com/first-edition/SWARM-Herzog-Arthur-Signet-New-York/32255881846/bd"],
  ["Earthsound",1976,"Signet","0451072553","https://www.abebooks.com/9780451072559/Earthsound-Herzog-Arthur-0451072553/plp"],
  ["Heat",1978,"Signet","0451081153","https://www.abebooks.com/9780451081155/Heat-Arthur-Herzog-0451081153/plp"],
  ["IQ 83",1980,"Berkley","0425044335","https://www.abebooks.com/9780425044339/IQ-83-Arthur-Herzog-0425044335/plp"]
]){
  const workId="Arthur Herzog III::"+title;
  if(!editions.some(e=>e.workId===workId&&e.role==="first-paperback"))editions.push({id:workId+"::first-paperback",workId,role:"first-paperback",year,publisher,format:"Mass market paperback",isbn,source,country:"US",verification:"provisional",cover:"https://covers.openlibrary.org/b/isbn/"+isbn+"-M.jpg?default=false",coverLabel:"ISBN-matched edition image candidate"});
}
{
 const e=editions.find(e=>e.workId==="Arthur Herzog III::Orca"&&e.role==="original-candidate");
 if(e)Object.assign(e,{year:1977,format:"Mass market paperback",isbn:"067181138X",source:"https://www.abebooks.com/9780671811389/Orca-Arthur-Herzog-067181138X/plp",cover:"https://covers.openlibrary.org/b/isbn/067181138X-M.jpg?default=false",coverLabel:"ISBN-matched 1977 edition image candidate",verification:"provisional"});
}


// First trade edition research pass. Publisher-only records intentionally retain an unknown format.
for(const row of [{"a":"Stephen King","t":"Carrie","role":"original-candidate","year":1974,"publisher":"Doubleday","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"'Salem's Lot","role":"original-candidate","year":1975,"publisher":"Doubleday","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Shining","role":"original-candidate","year":1977,"publisher":"Doubleday","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Stand","role":"original-candidate","year":1978,"publisher":"Doubleday","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Night Shift","role":"original-candidate","year":1978,"publisher":"Doubleday","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Pet Sematary","role":"original-candidate","year":1983,"publisher":"Doubleday","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Dead Zone","role":"original-candidate","year":1979,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Firestarter","role":"original-candidate","year":1980,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Cujo","role":"original-candidate","year":1981,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Different Seasons","role":"original-candidate","year":1982,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Christine","role":"original-candidate","year":1983,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Talisman","role":"original-candidate","year":1984,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"It","role":"original-candidate","year":1986,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Misery","role":"original-candidate","year":1987,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Dark Half","role":"original-candidate","year":1989,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Four Past Midnight","role":"original-candidate","year":1990,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Needful Things","role":"original-candidate","year":1991,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Gerald's Game","role":"original-candidate","year":1992,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Dolores Claiborne","role":"original-candidate","year":1992,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Nightmares & Dreamscapes","role":"original-candidate","year":1993,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Insomnia","role":"original-candidate","year":1994,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Rose Madder","role":"original-candidate","year":1995,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Desperation","role":"original-candidate","year":1996,"publisher":"Viking","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Skeleton Crew","role":"original-candidate","year":1985,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Tommyknockers","role":"original-candidate","year":1987,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Danse Macabre","role":"original-candidate","year":1981,"publisher":"Everest House","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Dark Tower: The Gunslinger","role":"original-candidate","year":1982,"publisher":"Donald M. Grant","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Dark Tower: The Drawing of the Three","role":"original-candidate","year":1987,"publisher":"Donald M. Grant","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Dark Tower: The Waste Lands","role":"original-candidate","year":1991,"publisher":"Donald M. Grant","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Dark Tower: Wizard and Glass","role":"original-candidate","year":1997,"publisher":"Donald M. Grant","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Dark Tower: Wolves of the Calla","role":"original-candidate","year":2003,"publisher":"Donald M. Grant / Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Dark Tower: Song of Susannah","role":"original-candidate","year":2004,"publisher":"Donald M. Grant / Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Dark Tower","role":"original-candidate","year":2004,"publisher":"Donald M. Grant / Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Thinner","role":"original-candidate","year":1984,"publisher":"New American Library","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Regulators","role":"original-candidate","year":1996,"publisher":"Dutton","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Black House","role":"original-candidate","year":2001,"publisher":"Random House","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Blockade Billy","role":"original-candidate","year":2010,"publisher":"Cemetery Dance","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Gwendy's Button Box","role":"original-candidate","year":2017,"publisher":"Cemetery Dance","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Gwendy's Final Task","role":"original-candidate","year":2022,"publisher":"Cemetery Dance","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Bag of Bones","role":"original-candidate","year":1998,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Girl Who Loved Tom Gordon","role":"original-candidate","year":1999,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Hearts in Atlantis","role":"original-candidate","year":1999,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"On Writing","role":"original-candidate","year":2000,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Dreamcatcher","role":"original-candidate","year":2001,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"From a Buick 8","role":"original-candidate","year":2002,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Everything's Eventual","role":"original-candidate","year":2002,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Faithful","role":"original-candidate","year":2004,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Cell","role":"original-candidate","year":2006,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Lisey's Story","role":"original-candidate","year":2006,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Blaze","role":"original-candidate","year":2007,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Duma Key","role":"original-candidate","year":2008,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Just After Sunset","role":"original-candidate","year":2008,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Under the Dome","role":"original-candidate","year":2009,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Full Dark, No Stars","role":"original-candidate","year":2010,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"11/22/63","role":"original-candidate","year":2011,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Dark Tower: The Wind Through the Keyhole","role":"original-candidate","year":2012,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Doctor Sleep","role":"original-candidate","year":2013,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Mr. Mercedes","role":"original-candidate","year":2014,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Revival","role":"original-candidate","year":2014,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Finders Keepers","role":"original-candidate","year":2015,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Bazaar of Bad Dreams","role":"original-candidate","year":2015,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"End of Watch","role":"original-candidate","year":2016,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Sleeping Beauties","role":"original-candidate","year":2017,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Outsider","role":"original-candidate","year":2018,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Elevation","role":"original-candidate","year":2018,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Institute","role":"original-candidate","year":2019,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"If It Bleeds","role":"original-candidate","year":2020,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Billy Summers","role":"original-candidate","year":2021,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Fairy Tale","role":"original-candidate","year":2022,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Holly","role":"original-candidate","year":2023,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"You Like It Darker","role":"original-candidate","year":2024,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Rage","role":"original-candidate","year":1977,"publisher":"Signet","format":"Mass market paperback","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":"0451076451"},{"a":"Stephen King","t":"The Long Walk","role":"original-candidate","year":1979,"publisher":"Signet","format":"Mass market paperback","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":"0451087542"},{"a":"Stephen King","t":"Roadwork","role":"original-candidate","year":1981,"publisher":"Signet","format":"Mass market paperback","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":"0451096681"},{"a":"Stephen King","t":"The Running Man","role":"original-candidate","year":1982,"publisher":"Signet","format":"Mass market paperback","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Green Mile","role":"original-candidate","year":1996,"publisher":"Signet","format":"Mass market paperback","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"The Colorado Kid","role":"original-candidate","year":2005,"publisher":"Hard Case Crime","format":"Mass market paperback","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Joyland","role":"original-candidate","year":2013,"publisher":"Hard Case Crime","format":"Trade paperback","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Later","role":"original-candidate","year":2021,"publisher":"Hard Case Crime","format":"Trade paperback","source":"https://stephenking.com/other/identifying_first_editions.pdf","isbn":null},{"a":"Stephen King","t":"Other Worlds Than These","role":"original-candidate","year":2026,"publisher":"Scribner","format":"Hardcover","source":"https://stephenking.com/works/novel/other-worlds-than-these.html","isbn":"9781668233092"},{"a":"Stephen King","t":"Carrie","role":"first-paperback","year":1975,"publisher":"Signet","format":"Mass market paperback","source":"https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-","isbn":"0451157443"},{"a":"Stephen King","t":"'Salem's Lot","role":"first-paperback","year":1976,"publisher":"Signet","format":"Mass market paperback","source":"https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-","isbn":"0451125452"},{"a":"Stephen King","t":"The Shining","role":"first-paperback","year":1978,"publisher":"Signet","format":"Mass market paperback","source":"https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-","isbn":"0451078721"},{"a":"Stephen King","t":"Night Shift","role":"first-paperback","year":1979,"publisher":"Signet","format":"Mass market paperback","source":"https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-","isbn":"0451126564"},{"a":"Stephen King","t":"The Stand","role":"first-paperback","year":1980,"publisher":"Signet","format":"Mass market paperback","source":"https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-","isbn":"0451090136"},{"a":"Stephen King","t":"The Dead Zone","role":"first-paperback","year":1980,"publisher":"Signet","format":"Mass market paperback","source":"https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-","isbn":"0451127927"},{"a":"Stephen King","t":"Firestarter","role":"first-paperback","year":1981,"publisher":"Signet","format":"Mass market paperback","source":"https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-","isbn":"0451167805"},{"a":"Stephen King","t":"Cujo","role":"first-paperback","year":1982,"publisher":"Signet","format":"Mass market paperback","source":"https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-","isbn":"0451161351"},{"a":"Stephen King","t":"Different Seasons","role":"first-paperback","year":1983,"publisher":"Signet","format":"Mass market paperback","source":"https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-","isbn":"0451124340"},{"a":"John Saul","t":"Suffer the Children","role":"original-candidate","year":1977,"publisher":"Dell","format":"Mass market paperback","source":"https://johnsaul.com/","isbn":null},{"a":"John Saul","t":"Punish the Sinners","role":"original-candidate","year":1978,"publisher":"Dell","format":"Mass market paperback","source":"https://www.thriftbooks.com/w/punish-the-sinners_john-saul/607744/","isbn":"0440170842"},{"a":"John Saul","t":"Cry for the Strangers","role":"original-candidate","year":1979,"publisher":"Dell","format":null,"source":"https://obnb.uk/p9432890-cry-for-the-strangers","isbn":null},{"a":"John Saul","t":"Comes the Blind Fury","role":"original-candidate","year":1980,"publisher":"Dell","format":"Mass market paperback","source":"https://www.goodreads.com/work/editions/9821-comes-the-blind-fury","isbn":"0440114284"},{"a":"John Saul","t":"When the Wind Blows","role":"original-candidate","year":1981,"publisher":"Dell","format":"Mass market paperback","source":"https://www.abebooks.com/When-Wind-Blows-Saul-John/31627154590/bd","isbn":"0440198577"},{"a":"John Saul","t":"The God Project","role":"original-candidate","year":1982,"publisher":"Bantam","format":"Hardcover","source":"https://www.abebooks.com/first-edition/God-Project-Saul-John-Bantam-NY/31108793353/bd","isbn":"0553050214"},{"a":"John Saul","t":"Nathaniel","role":"original-candidate","year":1984,"publisher":"Bantam","format":"Mass market paperback","source":"https://balis.bibalex.org/en/OPAC/RecordDetails/RecordDetails?bibid=829625","isbn":"0553241729"},{"a":"John Saul","t":"Brainchild","role":"original-candidate","year":1985,"publisher":"Bantam","format":"Mass market paperback","source":"https://www.penguinrandomhouse.com/books/160924/brain-child-by-john-saul/","isbn":"9780553265521"},{"a":"John Saul","t":"Hellfire","role":"original-candidate","year":1986,"publisher":"Bantam","format":"Paperback","source":"https://slpl.edu.lc/cgi-bin/koha/opac-MARCdetail.pl?biblionumber=5564","isbn":"0553258648"},{"a":"John Saul","t":"The Unwanted","role":"original-candidate","year":1987,"publisher":"Bantam","format":"Mass market paperback","source":"https://www.penguinrandomhouse.com/books/160960/the-unwanted-by-john-saul/","isbn":"9780553266573"},{"a":"John Saul","t":"The Unloved","role":"original-candidate","year":1988,"publisher":"Bantam","format":"Mass market paperback","source":"https://www.penguinrandomhouse.com/books/160959/the-unloved-by-john-saul/","isbn":"9780553272611"},{"a":"John Saul","t":"Creature","role":"original-candidate","year":1989,"publisher":"Bantam","format":"Hardcover","source":"https://www.publishersweekly.com/9780553053548","isbn":"9780553053548"},{"a":"John Saul","t":"Faces of Fear","role":"original-candidate","year":2008,"publisher":"Ballantine Books","format":"Hardcover","source":"https://balis.bibalex.org/en/OPAC/RecordDetails/RecordDetails?bibid=660007","isbn":"9780345487056"},{"a":"John Saul","t":"Second Child","role":"original-candidate","year":1990,"publisher":"Bantam","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"Sleepwalk","role":"original-candidate","year":1990,"publisher":"Bantam","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"Darkness","role":"original-candidate","year":1991,"publisher":"Bantam","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"Shadows","role":"original-candidate","year":1992,"publisher":"Bantam","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"Guardian","role":"original-candidate","year":1993,"publisher":"Bantam","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"The Homing","role":"original-candidate","year":1994,"publisher":"Fawcett Columbine","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"Black Lightning","role":"original-candidate","year":1995,"publisher":"Fawcett Columbine","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"The Presence","role":"original-candidate","year":1997,"publisher":"Fawcett Columbine","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"The Blackstone Chronicles","role":"original-candidate","year":1997,"publisher":"Fawcett","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"The Right Hand of Evil","role":"original-candidate","year":1999,"publisher":"Ballantine Books","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"Nightshade","role":"original-candidate","year":2000,"publisher":"Ballantine Books","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"The Manhattan Hunt Club","role":"original-candidate","year":2001,"publisher":"Ballantine Books","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"Midnight Voices","role":"original-candidate","year":2002,"publisher":"Ballantine Books","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"Black Creek Crossing","role":"original-candidate","year":2004,"publisher":"Ballantine Books","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"Perfect Nightmare","role":"original-candidate","year":2005,"publisher":"Ballantine Books","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"In the Dark of the Night","role":"original-candidate","year":2006,"publisher":"Ballantine Books","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"The Devil's Labyrinth","role":"original-candidate","year":2007,"publisher":"Ballantine Books","format":null,"source":"https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii","isbn":null},{"a":"John Saul","t":"House of Reckoning","role":"original-candidate","year":2009,"publisher":"Ballantine Books","format":null,"source":"https://www.penguinrandomhouse.com/books/160936/house-of-reckoning-by-john-saul/","isbn":null},{"a":"John Saul","t":"Creature","role":"first-paperback","year":1990,"publisher":"Bantam","format":"Mass market paperback","source":"https://catalog.freelibrary.org/Record/202015","isbn":"0553284118"},{"a":"John Saul","t":"The God Project","role":"first-paperback","year":1983,"publisher":"Bantam","format":"Mass market paperback","source":"https://www.penguinrandomhouse.com/books/160954/the-god-project-by-john-saul/9780553262582/","isbn":"9780553262582"},{"a":"John Saul","t":"Faces of Fear","role":"first-paperback","year":2009,"publisher":"Ballantine Books","format":"Mass market paperback","source":"https://www.penguinrandomhouse.com/books/160932/faces-of-fear-by-john-saul/9780345487063/","isbn":"9780345487063"},{"a":"John Saul","t":"House of Reckoning","role":"first-paperback","year":2010,"publisher":"Ballantine Books","format":"Mass market paperback","source":"https://www.penguinrandomhouse.com/books/160936/house-of-reckoning-by-john-saul/","isbn":"9780345514257"},{"a":"Robin Cook","t":"The Year of the Intern","role":"original-candidate","year":1972,"publisher":"Harcourt Brace Jovanovich","format":"Hardcover","source":"https://en.wikipedia.org/wiki/Year_of_the_Intern","isbn":"0151997403"},{"a":"Robin Cook","t":"Coma","role":"original-candidate","year":1977,"publisher":"Little, Brown","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Sphinx","role":"original-candidate","year":1979,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Brain","role":"original-candidate","year":1981,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Fever","role":"original-candidate","year":1982,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Godplayer","role":"original-candidate","year":1983,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Mindbend","role":"original-candidate","year":1985,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Outbreak","role":"original-candidate","year":1987,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Mortal Fear","role":"original-candidate","year":1988,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Mutation","role":"original-candidate","year":1989,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Harmful Intent","role":"original-candidate","year":1990,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Vital Signs","role":"original-candidate","year":1991,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Blindsight","role":"original-candidate","year":1991,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Terminal","role":"original-candidate","year":1992,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Fatal Cure","role":"original-candidate","year":1994,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Acceptable Risk","role":"original-candidate","year":1995,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Contagion","role":"original-candidate","year":1995,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Chromosome 6","role":"original-candidate","year":1997,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Toxin","role":"original-candidate","year":1998,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Vector","role":"original-candidate","year":1999,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Shock","role":"original-candidate","year":2001,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Seizure","role":"original-candidate","year":2003,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Marker","role":"original-candidate","year":2005,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Crisis","role":"original-candidate","year":2006,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Critical","role":"original-candidate","year":2007,"publisher":"G. P. Putnam's Sons","format":"Hardcover","source":"https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940","isbn":null},{"a":"Robin Cook","t":"Invasion","role":"original-candidate","year":1997,"publisher":"Berkley","format":"Paperback","source":"https://robincook.com/product/invasion","isbn":null},{"a":"Robin Cook","t":"Abduction","role":"original-candidate","year":2000,"publisher":"Berkley","format":"Mass market paperback","source":"https://robincook.com/product/abduction","isbn":"9780425177365"},{"a":"Robin Cook","t":"Foreign Body","role":"original-candidate","year":2008,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Intervention","role":"original-candidate","year":2009,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Cure","role":"original-candidate","year":2010,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Death Benefit","role":"original-candidate","year":2011,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Nano","role":"original-candidate","year":2013,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Cell","role":"original-candidate","year":2014,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Host","role":"original-candidate","year":2015,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Charlatans","role":"original-candidate","year":2017,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Pandemic","role":"original-candidate","year":2018,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Genesis","role":"original-candidate","year":2019,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Viral","role":"original-candidate","year":2021,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Night Shift","role":"original-candidate","year":2022,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Manner of Death","role":"original-candidate","year":2023,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Bellevue","role":"original-candidate","year":2024,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Spasm","role":"original-candidate","year":2025,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"Bleed","role":"original-candidate","year":2026,"publisher":"G. P. Putnam's Sons","format":null,"source":"https://robincook.com/books","isbn":null},{"a":"Robin Cook","t":"The Year of the Intern","role":"first-paperback","year":1973,"publisher":"Signet","format":"Mass market paperback","source":"https://www.penguinrandomhouseretail.com/book/?isbn=9780451165558","isbn":null},{"a":"Robin Cook","t":"Brain","role":"first-paperback","year":1982,"publisher":"Signet","format":"Mass market paperback","source":"https://www.penguinrandomhouse.com/books/301821/brain-by-robin-cook/","isbn":null},{"a":"Robin Cook","t":"Mutation","role":"first-paperback","year":1990,"publisher":"Berkley","format":"Mass market paperback","source":"https://penguinrandomhousehighereducation.com/book/?isbn=9781101203804","isbn":"9780425119655"},{"a":"Robin Cook","t":"Harmful Intent","role":"first-paperback","year":1991,"publisher":"Berkley","format":"Mass market paperback","source":"https://penguinrandomhousehighereducation.com/book/?isbn=9781101203804","isbn":"9780425125465"},{"a":"Robin Cook","t":"Acceptable Risk","role":"first-paperback","year":1996,"publisher":"Berkley","format":"Mass market paperback","source":"https://penguinrandomhousehighereducation.com/book/?isbn=9781101203804","isbn":"9780425151860"}]){
 const {a,t,role,year,publisher,format,source,isbn}=row,workId=a+"::"+t;
 const old=editions.find(e=>e.workId===workId&&e.role===role);
 const patch={year,publisher,format,source,verification:"provisional"};
 if(isbn)Object.assign(patch,{isbn,cover:"https://covers.openlibrary.org/b/isbn/"+isbn+"-M.jpg?default=false",coverLabel:"ISBN-matched edition image candidate; artwork may be from a later printing"});
 if(old){for(const [k,v] of Object.entries(patch))if(v!==null&&(k!=="cover"||!old.cover)&&(k!=="coverLabel"||!old.coverLabel))old[k]=v}
 else editions.push({id:workId+"::"+role,workId,role,...patch});
}
Object.assign(authorProfiles,{
 "John Saul":{years:"Born 1942",location:"United States",bio:"American horror novelist known for stories involving secluded towns, unsettled families, and threats that combine the uncanny with scientific fears.",collector:"His early Dell and Bantam paperbacks are particularly relevant to the paperback-original catalog. Later books also appeared in hardcover.",links:[["Official bibliography","https://johnsaul.com/books2/"],["Author biography","https://johnsaul.com/"]]},
 "Robin Cook":{years:"Born 1940",location:"New York, USA",bio:"Physician and novelist who built his career around medical suspense, scientific ethics, and the risks of new technology.",collector:"Early Signet and Berkley paperbacks are a useful collecting trail alongside the original trade hardcovers.",links:[["Official bibliography","https://robincook.com/books"],["Author biography and bibliography","https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940"]]},
 "Stephen King":{years:"Born 1947",location:"Maine, USA",bio:"American author of horror, dark fantasy, suspense, and speculative fiction. His Richard Bachman pseudonym produced several paperback originals.",collector:"The Signet Bachman originals and original-era paperback editions offer a distinct collecting route from the hardcover first editions.",links:[["Official first trade edition guide","https://stephenking.com/other/identifying_first_editions.pdf"],["Official bibliography","https://stephenking.com/bibliography/"]]},
 "Michael Crichton":{years:"1942–2008",location:"United States",bio:"Novelist, physician by training, and filmmaker whose fiction frequently explores scientific and technological risks.",collector:"His early John Lange books include paperback originals, making them especially relevant to vintage collectors.",links:[["Official author site","https://www.michaelcrichton.com/"]]}
});
const additionalGenreTags={
 "John Saul::Suffer the Children":{"Horror":["Small-Town Horror","Supernatural"]},
 "John Saul::Punish the Sinners":{"Horror":["Small-Town Horror","Occult"]},
 "John Saul::Comes the Blind Fury":{"Horror":["Supernatural","Ghosts"]},
 "John Saul::When the Wind Blows":{"Horror":["Supernatural","Ghosts"]},
 "John Saul::The God Project":{"Horror":["Small-Town Horror"],"Science Thriller":["Medical","Biological"]},
 "John Saul::Nathaniel":{"Horror":["Small-Town Horror","Supernatural"]},
 "John Saul::Brainchild":{"Horror":["Small-Town Horror"],"Science Thriller":["Medical"]},
 "John Saul::Hellfire":{"Horror":["Supernatural"]},
 "John Saul::The Unwanted":{"Horror":["Small-Town Horror","Supernatural"]},
 "John Saul::The Unloved":{"Horror":["Gothic","Isolation"]},
 "John Saul::Faces of Fear":{"Horror":[],"Science Thriller":["Medical"]},
 "John Saul::House of Reckoning":{"Horror":["Supernatural","Haunted Houses"]},
 "Robin Cook::Sphinx":{"Adventure":["Archaeological"],"Thriller":[]},
 "Robin Cook::The Year of the Intern":{"Medical Fiction":[]},
 "Robin Cook::Brain":{"Science Thriller":["Medical","Technological"]},
 "Robin Cook::Fever":{"Science Thriller":["Medical","Ecological"]},
 "Robin Cook::Godplayer":{"Science Thriller":["Medical"]},
 "Robin Cook::Mindbend":{"Science Thriller":["Medical","Pharmaceutical"]},
 "Robin Cook::Mortal Fear":{"Science Thriller":["Medical"]},
 "Robin Cook::Chromosome 6":{"Science Thriller":["Medical","Genetic Engineering"]},
 "Robin Cook::Contagion":{"Science Thriller":["Medical","Biological"],"Disaster Thriller":["Biological"]},
 "Robin Cook::Shock":{"Science Thriller":["Medical","Genetic Engineering"]},
 "Robin Cook::Pandemic":{"Science Thriller":["Medical","Biological"]},
 "Stephen King::Carrie":{"Horror":["Supernatural","Small-Town Horror"]},
 "Stephen King::'Salem's Lot":{"Horror":["Vampires","Small-Town Horror"]},
 "Stephen King::The Dead Zone":{"Horror":["Supernatural"],"Thriller":[]},
 "Stephen King::The Long Walk":{"Science Fiction":["Dystopian"],"Thriller":[]},
 "Stephen King::The Running Man":{"Science Fiction":["Dystopian"],"Thriller":[]},
 "Stephen King::Roadwork":{"Thriller":["Psychological"]},
 "Stephen King::Rage":{"Thriller":["Psychological"]},
 "Stephen King::Firestarter":{"Science Fiction":["Biological"],"Horror":[]},
 "Stephen King::Christine":{"Horror":["Supernatural"]},
 "Stephen King::Pet Sematary":{"Horror":["Supernatural","Small-Town Horror"]},
 "Stephen King::Cycle of the Werewolf":{"Horror":["Werewolves","Small-Town Horror"]},
 "Stephen King::Thinner":{"Horror":["Supernatural"]},
 "Stephen King::Misery":{"Thriller":["Psychological","Isolation"],"Horror":[]},
 "Stephen King::The Tommyknockers":{"Science Fiction":["Alien Contact"],"Horror":["Small-Town Horror"]},
 "Stephen King::The Dark Half":{"Horror":["Supernatural"]},
 "Stephen King::The Colorado Kid":{"Mystery":[]},
 "Stephen King::Joyland":{"Mystery":[],"Horror":["Supernatural"]},
 "Stephen King::Later":{"Mystery":[],"Horror":["Supernatural"]}
};
for(const b of data["John Saul"])if(!additionalGenreTags["John Saul::"+b[1]])additionalGenreTags["John Saul::"+b[1]]={"Horror":[]};

// Edition research pass: source-linked ISBNs and vintage cover candidates. An ISBN match is not proof of a first-printing jacket.
{
const researchedEditions=[
  {
    "author": "Arthur Herzog III",
    "title": "The Swarm",
    "isbn": "0671217097",
    "source": "https://en.wikipedia.org/wiki/Arthur_Herzog"
  },
  {
    "author": "Arthur Herzog III",
    "title": "Earthsound",
    "isbn": "0671219936",
    "source": "https://en.wikipedia.org/wiki/Arthur_Herzog"
  },
  {
    "author": "Arthur Herzog III",
    "title": "Heat",
    "isbn": "0671225324",
    "source": "https://en.wikipedia.org/wiki/Arthur_Herzog"
  },
  {
    "author": "Arthur Herzog III",
    "title": "IQ 83",
    "isbn": "0671229060",
    "source": "https://en.wikipedia.org/wiki/Arthur_Herzog"
  },
  {
    "author": "Arthur Herzog III",
    "title": "Glad to Be Here",
    "isbn": "0690018185",
    "source": "https://en.wikipedia.org/wiki/Arthur_Herzog"
  },
  {
    "author": "Arthur Herzog III",
    "title": "Make Us Happy",
    "isbn": "0690014600",
    "source": "https://www.lwcurrey.com/pages/books/175250/arthur-herzog/make-us-happy",
    "cover": "https://lwcurrey.cdn.bibliopolis.com/pictures/175250.jpg?auto=webp&fit=bounds&height=1000&v=1725808612&width=768"
  },
  {
    "author": "Arthur Herzog III",
    "title": "Aries Rising",
    "isbn": "0399900888",
    "source": "https://www.bookstellyouwhy.com/pages/books/31003/arthur-herzog/aries-rising-1st-edition-1st-printing"
  },
  {
    "author": "Arthur Herzog III",
    "title": "The Craving",
    "isbn": "0440110149",
    "source": "https://www.abebooks.com/9780440110149/Craving-Herzog-Arthur-III-0440110149/plp"
  },
  {
    "author": "Stephen King",
    "title": "Carrie",
    "isbn": "0385086954",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "'Salem's Lot",
    "isbn": "9780385007511",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-",
    "art": "'Salem's_Lot"
  },
  {
    "author": "Stephen King",
    "title": "The Shining",
    "isbn": "9780385121675",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-",
    "art": "The_Shining_(novel)"
  },
  {
    "author": "Stephen King",
    "title": "The Stand",
    "isbn": "0385121687",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "Night Shift",
    "isbn": "0385129912",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "The Dead Zone",
    "isbn": "0670260770",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "Firestarter",
    "isbn": "0670315419",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "Cujo",
    "isbn": "0670451932",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "Different Seasons",
    "isbn": "9780670272662",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-",
    "art": "Different_Seasons"
  },
  {
    "author": "Stephen King",
    "title": "Christine",
    "isbn": "9780670220267",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-",
    "art": "Christine_(King_novel)"
  },
  {
    "author": "Stephen King",
    "title": "Pet Sematary",
    "isbn": "9780385182447",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-",
    "art": "Pet_Sematary"
  },
  {
    "author": "Stephen King",
    "title": "The Talisman",
    "isbn": "9780670691999",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "Thinner",
    "isbn": "9780453004688",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-",
    "art": "Thinner_(novel)"
  },
  {
    "author": "Stephen King",
    "title": "Skeleton Crew",
    "isbn": "9780399130397",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-",
    "art": "Skeleton_Crew_(short_story_collection)"
  },
  {
    "author": "Stephen King",
    "title": "Misery",
    "isbn": "9780670813643",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-",
    "art": "Misery_(novel)"
  },
  {
    "author": "Stephen King",
    "title": "The Tommyknockers",
    "isbn": "9780399133145",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "The Dark Half",
    "isbn": "9780670829828",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "Needful Things",
    "isbn": "9780670839537",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "Nightmares & Dreamscapes",
    "isbn": "9780670851089",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "Insomnia",
    "isbn": "0670855030",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "Rose Madder",
    "isbn": "0670858692",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "Desperation",
    "isbn": "9780670868360",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "The Regulators",
    "isbn": "9780525941903",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-",
    "art": "The_Regulators_(novel)"
  },
  {
    "author": "Stephen King",
    "title": "Bag of Bones",
    "isbn": "0684853507",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "Hearts in Atlantis",
    "isbn": "0684853515",
    "source": "https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"
  },
  {
    "author": "Stephen King",
    "title": "It",
    "isbn": "0670813028",
    "source": "https://stephenkingtruevalue.com/books/it/us-first-edition"
  },
  {
    "author": "Stephen King",
    "title": "Gerald's Game",
    "isbn": "9780670846504",
    "source": "https://bestsellers.lib.virginia.edu/submissions/387.html"
  },
  {
    "author": "Stephen King",
    "title": "Dolores Claiborne",
    "isbn": "9780670844524",
    "source": "https://ctlgs.org/c/books/edition/660958/dolores-claiborne/"
  },
  {
    "author": "Stephen King",
    "title": "The Girl Who Loved Tom Gordon",
    "isbn": "9780684867625",
    "source": "https://bestsellers.lib.virginia.edu/submissions/379.html"
  },
  {
    "author": "Robin Cook",
    "title": "Coma",
    "isbn": "0316155101",
    "source": "https://en.wikipedia.org/wiki/Coma_%28novel%29",
    "art": "Coma_(novel)"
  },
  {
    "author": "Robin Cook",
    "title": "Sphinx",
    "isbn": "0399123288",
    "source": "https://www.abebooks.com/9780399123283/SPHINX-Cook-Robin-0399123288/plp",
    "art": "Sphinx_(novel)"
  },
  {
    "author": "Robin Cook",
    "title": "Brain",
    "isbn": "0399125639",
    "source": "https://books.google.com/books/about/Brain.html?id=-xeZ0QEACAAJ"
  },
  {
    "author": "Robin Cook",
    "title": "Fever",
    "isbn": null,
    "source": "https://en.wikipedia.org/wiki/Fever_%28Cook_novel%29",
    "art": "Fever_(Cook_novel)"
  },
  {
    "author": "Robin Cook",
    "title": "Godplayer",
    "isbn": "039912764X",
    "source": "https://www.rarebookcellar.com/pages/books/115484/robin-cook/godplayer"
  },
  {
    "author": "Robin Cook",
    "title": "Mindbend",
    "isbn": "0399129669",
    "source": "https://www.abaa.org/book/257046023"
  },
  {
    "author": "Robin Cook",
    "title": "Outbreak",
    "isbn": "0399131876",
    "source": "https://catalog.library.tamu.edu/Record/in00000432292/Description"
  },
  {
    "author": "Robin Cook",
    "title": "Mortal Fear",
    "isbn": "0399133186",
    "source": "https://www.bookstores.com/books/mortal-fear-robin-cook/9780399133183"
  },
  {
    "author": "Robin Cook",
    "title": "Mutation",
    "isbn": "9780399134029",
    "source": "https://www.publishersweekly.com/9780399134029"
  },
  {
    "author": "Robin Cook",
    "title": "Vital Signs",
    "isbn": "9780399135750",
    "source": "https://www.publishersweekly.com/9780399135750"
  },
  {
    "author": "Robin Cook",
    "title": "Terminal",
    "isbn": "0399137718",
    "source": "https://www.bookstellyouwhy.com/pages/books/30353/robin-cook/terminal-1st-edition-1st-printing"
  },
  {
    "author": "Robin Cook",
    "title": "Fatal Cure",
    "isbn": "9780399138799",
    "source": "https://www.publishersweekly.com/978-0-399-13879-9"
  },
  {
    "author": "John Saul",
    "title": "Suffer the Children",
    "isbn": null,
    "source": "https://www.ebay.com/itm/136406859249",
    "cover": "https://i.ebayimg.com/images/g/zGAAAeSwy0Vot3ps/s-l1600.webp"
  },
  {
    "author": "John Saul",
    "title": "Cry for the Strangers",
    "isbn": "0440118697",
    "source": "https://www.abebooks.com/9780440118695/Cry-Strangers-John-Saul-0440118697/plp",
    "format": "Mass market paperback",
    "publisher": "Dell"
  },
  {
    "author": "John Saul",
    "title": "Sleepwalk",
    "isbn": "9780553288346",
    "source": "https://www.penguinrandomhouse.com/books/160950/sleepwalk-by-john-saul/",
    "format": "Mass market paperback",
    "publisher": "Bantam"
  },
  {
    "author": "John Saul",
    "title": "Shadows",
    "isbn": "9780553074741",
    "source": "https://www.publishersweekly.com/9780553074741",
    "format": "Hardcover",
    "publisher": "Bantam Books"
  },
  {
    "author": "John Saul",
    "title": "Guardian",
    "isbn": "9780449908624",
    "source": "https://www.publishersweekly.com/9780449908624",
    "format": "Hardcover",
    "publisher": "Fawcett Books"
  },
  {
    "author": "John Saul",
    "title": "The Homing",
    "isbn": "9780449908631",
    "source": "https://www.publishersweekly.com/9780449223796",
    "format": "Hardcover",
    "publisher": "Fawcett Books"
  },
  {
    "author": "John Saul",
    "title": "Black Lightning",
    "isbn": "9780449908648",
    "source": "https://www.goodreads.com/work/editions/1832524-black-lightning",
    "format": "Hardcover",
    "publisher": "Fawcett Books"
  },
  {
    "author": "John Saul",
    "title": "The Presence",
    "isbn": "0449910555",
    "source": "https://www.bookstellyouwhy.com/pages/books/31224/john-saul/the-presence-1st-edition-1st-printing",
    "format": "Hardcover",
    "publisher": "Fawcett Columbine"
  },
  {
    "author": "John Saul",
    "title": "The Right Hand of Evil",
    "isbn": "9780345433169",
    "source": "https://www.publishersweekly.com/9780345433169",
    "format": "Hardcover",
    "publisher": "Ballantine Books"
  },
  {
    "author": "Robin Cook",
    "title": "Brain",
    "isbn": "9780451157973",
    "source": "https://www.penguinrandomhouse.com/books/301821/brain-by-robin-cook/",
    "role": "first-paperback",
    "format": "Mass market paperback",
    "year": 1982,
    "publisher": "Signet"
  },
  {
    "author": "Robin Cook",
    "title": "Fever",
    "isbn": "0451119932",
    "source": "https://www.kaliber38.de/autoren/robin_cook/robin_cook_fever.htm",
    "role": "first-paperback",
    "format": "Mass market paperback",
    "year": 1983,
    "publisher": "Signet"
  },
  {
    "author": "Robin Cook",
    "title": "Godplayer",
    "isbn": "0451157281",
    "source": "https://cir.nii.ac.jp/crid/1970586434818129055",
    "role": "first-paperback",
    "format": "Mass market paperback",
    "year": 1984,
    "publisher": "Signet"
  },
  {
    "author": "Robin Cook",
    "title": "Mindbend",
    "isbn": "0451141083",
    "source": "https://catalog.library.tamu.edu/Record/in00000396567/Description",
    "role": "first-paperback",
    "format": "Mass market paperback",
    "year": 1986,
    "publisher": "Signet"
  },
  {
    "author": "Robin Cook",
    "title": "Outbreak",
    "isbn": "9780425106877",
    "source": "https://www.penguinrandomhouse.com/books/334619/outbreak-by-robin-cook/",
    "role": "first-paperback",
    "format": "Mass market paperback",
    "year": 1988,
    "publisher": "Berkley"
  },
  {
    "author": "Robin Cook",
    "title": "Mortal Fear",
    "isbn": "9780425113882",
    "source": "https://www.goodreads.com/work/editions/517490-mortal-fear?expanded=true",
    "role": "first-paperback",
    "format": "Mass market paperback",
    "year": 1989,
    "publisher": "Berkley"
  },
  {
    "author": "Robin Cook",
    "title": "Blindsight",
    "isbn": "9780425136195",
    "source": "https://www.penguinrandomhouse.com/books/334975/blindsight-by-robin-cook/paperback/",
    "role": "first-paperback",
    "format": "Mass market paperback",
    "year": 1993,
    "publisher": "Berkley"
  },
  {
    "author": "John Saul",
    "title": "Second Child",
    "isbn": "0553287303",
    "source": "https://catalog.freelibrary.org/Record/203889",
    "role": "first-paperback",
    "format": "Mass market paperback",
    "year": 1991,
    "publisher": "Bantam"
  },
  {
    "author": "John Saul",
    "title": "The Homing",
    "isbn": "9780449223796",
    "source": "https://www.publishersweekly.com/9780449223796",
    "role": "first-paperback",
    "format": "Mass market paperback",
    "year": 1995,
    "publisher": "Fawcett"
  },
  {
    "author": "John Saul",
    "title": "Black Lightning",
    "isbn": "9780449225042",
    "source": "https://www.goodreads.com/work/editions/1832524-black-lightning",
    "role": "first-paperback",
    "format": "Mass market paperback",
    "year": 1996,
    "publisher": "Fawcett"
  },
  {
    "author": "Stephen King",
    "title": "Christine",
    "isbn": "0451128370",
    "source": "https://www.abebooks.com/9780451128379/Christine-Stephen-King-0451128370/plp",
    "year": 1983,
    "publisher": "Signet",
    "format": "Mass market paperback",
    "role": "first-paperback"
  },
  {
    "author": "Stephen King",
    "title": "Pet Sematary",
    "isbn": "0451162072",
    "source": "https://books.google.com/books/about/Pet_Sematary.html?id=xmSDPwAACAAJ",
    "year": 1984,
    "publisher": "Signet",
    "format": "Mass market paperback",
    "role": "first-paperback"
  },
  {
    "author": "Stephen King",
    "title": "It",
    "isbn": "0451169514",
    "source": "https://books.google.com/books/about/It.html?hl=en&id=6OdGIvGys90C&output=html_text",
    "year": 1987,
    "publisher": "Signet",
    "format": "Mass market paperback",
    "role": "first-paperback"
  },
  {
    "author": "Stephen King",
    "title": "Misery",
    "isbn": "0451169522",
    "source": "https://books.google.com/books/about/Misery.html?id=0ovrrHwi2JMC",
    "year": 1988,
    "publisher": "Signet",
    "format": "Mass market paperback",
    "role": "first-paperback"
  },
  {
    "author": "Stephen King",
    "title": "Skeleton Crew",
    "isbn": "0451142934",
    "source": "https://www.goodreads.com/work/editions/1814-skeleton-crew?page=1",
    "year": 1986,
    "publisher": "Signet",
    "format": "Mass market paperback",
    "role": "first-paperback"
  },
  {
    "author": "Stephen King",
    "title": "The Tommyknockers",
    "isbn": "0451156609",
    "source": "https://www.goodreads.com/work/editions/150226-the-tommyknockers?page=1",
    "year": 1988,
    "publisher": "Signet",
    "format": "Mass market paperback",
    "role": "first-paperback"
  },
  {
    "author": "Stephen King",
    "title": "The Dark Half",
    "isbn": "0451167317",
    "source": "https://www.goodreads.com/work/editions/1316297-the-dark-half?page=2",
    "year": 1990,
    "publisher": "Signet",
    "format": "Mass market paperback",
    "role": "first-paperback"
  },
  {
    "author": "Stephen King",
    "title": "Needful Things",
    "isbn": "0451172817",
    "source": "https://iucat.iu.edu/iuc/2880499",
    "year": 1992,
    "publisher": "Signet",
    "format": "Mass market paperback",
    "role": "first-paperback"
  },
  {
    "author": "Stephen King",
    "title": "Gerald's Game",
    "isbn": "0451176464",
    "source": "https://books.google.com/books/about/Gerald_s_Game.html?id=vs1hRbgdnMwC",
    "year": 1993,
    "publisher": "Signet",
    "format": "Mass market paperback",
    "role": "first-paperback"
  },
  {
    "author": "Stephen King",
    "title": "Dolores Claiborne",
    "isbn": "0451177096",
    "source": "https://www.abebooks.com/products/isbn/9780451177094?cm_sp=bdp-_-ISBN13-_-PLP",
    "year": 1993,
    "publisher": "Berkley",
    "format": "Mass market paperback",
    "role": "first-paperback"
  },
  {
    "author": "Stephen King",
    "title": "Danse Macabre",
    "isbn": "0425053458",
    "source": "https://www.abebooks.com/first-edition/Danse-Macabre-Stephen-King-Berkley-Publishing/32391278211/bd",
    "year": 1982,
    "publisher": "Berkley",
    "format": "Paperback",
    "role": "first-paperback"
  },
  {
    "author": "Stephen King",
    "title": "The Running Man",
    "isbn": "9780451115089",
    "source": "https://en.wikipedia.org/wiki/The_Running_Man_%28novel%29",
    "art": "The_Running_Man_(novel)"
  },
  {
    "author": "Stephen King",
    "title": "Danse Macabre",
    "isbn": "0896960765",
    "source": "https://stephen-king-collection.weebly.com/danse-macabre.html"
  },
  {
    "author": "Robin Cook",
    "title": "Harmful Intent",
    "isbn": "0399134816",
    "source": "https://catalog.library.tamu.edu/Record/in00000891455/Description",
    "art": "Harmful_Intent"
  },
  {
    "author": "Robin Cook",
    "title": "Blindsight",
    "isbn": "9780399136450",
    "source": "https://www.publishersweekly.com/978-0-399-13645-0"
  },
  {
    "author": "Robin Cook",
    "title": "Acceptable Risk",
    "isbn": null,
    "source": "https://en.wikipedia.org/wiki/Acceptable_Risk_%28novel%29",
    "art": "Acceptable_Risk_(novel)"
  },
  {
    "author": "Robin Cook",
    "title": "Chromosome 6",
    "isbn": "039914207X",
    "source": "https://books.google.com/books?id=3idy8mHn9jsC"
  },
  {
    "author": "Robin Cook",
    "title": "Chromosome 6",
    "isbn": "9780425161241",
    "source": "https://www.penguinrandomhouseretail.com/book/?isbn=9780425161241",
    "role": "first-paperback",
    "year": 1998,
    "publisher": "Berkley",
    "format": "Mass market paperback"
  },
  {
    "author": "Robin Cook",
    "title": "Toxin",
    "isbn": "0399143165",
    "source": "https://www.rarebookcellar.com/pages/books/130590/robin-cook/toxin"
  },
  {
    "author": "John Saul",
    "title": "Second Child",
    "isbn": "9780553058772",
    "source": "https://www.allbookstores.com/Second-Child-John-Saul/9780553058772",
    "format": "Hardcover",
    "publisher": "Bantam"
  },
  {
    "author": "John Saul",
    "title": "Darkness",
    "isbn": "9780553073737",
    "source": "https://www.publishersweekly.com/9780553073737",
    "format": "Hardcover",
    "publisher": "Bantam Books"
  }
];
for(const row of researchedEditions){
 const workId=row.author+"::"+row.title, role=row.role||"original-candidate";
 const work=data[row.author]?.find(b=>b[1]===row.title); if(!work)continue;
 let e=editions.find(e=>e.workId===workId&&e.role===role);
 if(!e){if(!row.year||!row.format||!row.publisher)continue;e={id:workId+"::"+role,workId,role,year:row.year,format:row.format,publisher:row.publisher,isbn:null,cover:null,verification:"provisional"};editions.push(e);}
 if(!e.year)e.year=row.year||work[0];
 if(row.isbn)e.isbn=row.isbn;
 if(row.format)e.format=row.format;
 if(row.publisher)e.publisher=row.publisher;
 if(!e.source||role==="first-paperback"||row.format)e.source=row.source;
 e.editionSource=row.source;
 if(!e.cover&&!e.coverArticle){
  if(row.cover){e.cover=row.cover;e.coverSource=row.source;e.coverLabel="Seller-documented first edition cover";e.coverVerification="seller-reported";}
  else if(row.art){e.coverArticle=row.art;e.coverSource="https://en.wikipedia.org/wiki/"+encodeURIComponent(row.art);e.coverLabel="Source-captioned first-edition cover";e.coverVerification="source-captioned";}
  else if(row.isbn){e.cover="https://covers.openlibrary.org/b/isbn/"+row.isbn+"-M.jpg?default=false";e.coverSource=row.source;e.coverLabel="ISBN-matched edition image candidate; printing artwork not confirmed";e.coverVerification="candidate";}
 }
}
for(const e of editions){
 if(e.isbn&&/^([0-9]{9}[0-9X]|[0-9]{13})$/.test(e.isbn)&&!e.cover&&!e.coverArticle){
  e.cover="https://covers.openlibrary.org/b/isbn/"+e.isbn+"-M.jpg?default=false";e.coverSource=e.source;e.coverLabel="ISBN-matched edition image candidate; printing artwork not confirmed";e.coverVerification="candidate";
 }
}
}

// Visual cover audit: reject interior scans and bare boards; use edition-specific jacket or paperback images.
for(const [id,cover,coverSource,coverLabel,coverVerification] of [
  [
    "Arthur Herzog III::Earthsound::original-candidate",
    "https://pictures.abebooks.com/isbn/9780671219932-us.jpg",
    "https://www.abebooks.com/9780671219932/Earthsound-Arthur-Herzog-0671219936/plp",
    "Visually checked dust jacket; ISBN-matched 1975 edition, printing unconfirmed",
    "visual-checked"
  ],
  [
    "Arthur Herzog III::Heat::original-candidate",
    "https://pictures.abebooks.com/inventory/31242192019._SL300_.jpg",
    "https://www.abebooks.com/first-edition/Heat-Arthur-Herzog-Simon-Schuster/31242192019/bd",
    "Visually checked dust jacket; seller documents first printing",
    "seller-reported"
  ],
  [
    "Arthur Herzog III::Orca::original-candidate",
    "https://i.ebayimg.com/images/g/EAIAAeSwFytrIb-M/s-l500.webp",
    "https://www.ebay.com/itm/377736512085",
    "Visually checked Pocket Books cover; seller documents 1977 edition",
    "seller-reported"
  ],
  [
    "Arthur Herzog III::The Swarm::first-paperback",
    "https://pictures.abebooks.com/isbn/9780451063519-us.jpg",
    "https://www.abebooks.com/9780451063519/Swarm-Herzog-Arthur-0451063511/plp",
    "Visually checked Signet 1975 edition artwork; first printing unconfirmed",
    "visual-checked"
  ],
  [
    "John Saul::The God Project::original-candidate",
    null,
    "https://www.goodreads.com/work/editions/893232-the-god-project",
    "Prior image showed bare boards, not dust jacket; replacement pending",
    "rejected"
  ]
]){
 const e=editions.find(item=>item.id===id);if(!e)continue;
 Object.assign(e,{cover,coverSource,coverLabel,coverVerification});delete e.coverArticle;
 if(!cover)e.coverRejected=true;
}

// Original limited editions and subsequent trade editions, kept distinct.
for(const [title,role,year,publisher,format,isbn,source] of [
["Cycle of the Werewolf","original-candidate",1983,"The Land of Enchantment","Hardcover","0960382828","https://stephenking.com/works/limited/cycle-of-the-werewolf.html"],
["Cycle of the Werewolf","first-paperback",1985,"Signet / New American Library","Trade paperback","0451821114","https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-"],
["The Eyes of the Dragon","original-candidate",1984,"Philtrum Press","Limited hardcover",null,"https://en.wikipedia.org/wiki/The_Eyes_of_the_Dragon"],
["The Eyes of the Dragon","first-trade",1987,"Viking","Hardcover","9780670814589","https://stephenking.com/other/identifying_first_editions.pdf"]
]){
 const workId="Stephen King::"+title;
 if(!editions.some(e=>e.workId===workId&&e.role===role)) editions.push({id:workId+"::"+role,workId,role,year,publisher,format,isbn,source,date:null,cover:null,verification:"provisional"});
}

// Original digital releases and publisher-documented print editions.
for(const [title,year,publisher,format,isbn,date,source,pages] of [
["UR",2009,"Amazon","Kindle ebook",null,"2009-02-12","https://stephenking.com/works/novel/",null],
["Guns",2013,"Amazon","Kindle Single",null,null,"https://stephenking.com/bibliography/",null],
["The Dark Man",2013,"Cemetery Dance Publications","Limited edition",null,null,"https://stephenking.com/bibliography/",null],
["Never Flinch",2025,"Scribner","Hardcover","9781668089330","2025-05-27","https://www.simonandschuster.com/books/Never-Flinch/Stephen-King/9781668089330",448]
]){
 const workId="Stephen King::"+title;
 if(!editions.some(e=>e.workId===workId&&e.role==="original-candidate")) editions.push({id:workId+"::original-candidate",workId,role:"original-candidate",year,publisher,format,isbn,date,source,pages,cover:null,verification:"provisional"});
}

// Herzog publication chronology; preserve legacy bookshelf identifiers.
{
 const author="Arthur Herzog III";
 const town=works.find(w=>w.id===author+"::The Village That Moved to Mexico");
 const t=data[author].find(b=>b[1]==="The Village That Moved to Mexico");
 town.title=t[1]="The Town That Moved to Mexico";town.year=t[0]=2004;
 town.note=t[2]="2012 ebook also cataloged as The Village That Moved to Mexico.";
 editions.push({id:author+"::The Town That Moved to Mexico::original-candidate",workId:author+"::The Town That Moved to Mexico",role:"original-candidate",year:2004,date:"2004-04-18",publisher:"iUniverse",format:"Trade paperback",isbn:"9780595309542",cover:null,source:"https://www.fictiondb.com/book/the-town-that-moved-to-mexico~arthur-herzog~142095.htm",verification:"provisional"});
 editions.push({id:author+"::The Town That Moved to Mexico::2012-ebook",workId:author+"::The Town That Moved to Mexico",role:"reprint",year:2012,publisher:"Leslie Mandel Enterprises",format:"Ebook",isbn:null,cover:null,source:"https://sf-encyclopedia.com/entry/herzog_arthur",verification:"provisional"});
 const ls=works.find(w=>w.id===author+"::L*S*I*T*T");
 const b=data[author].find(b=>b[1]===ls.title);ls.year=b[0]=1983;ls.note=b[2]="Arbor House hardcover, 1983. Also reported as Takeover.";
 editions.push({id:ls.id+"::original-candidate",workId:ls.id,role:"original-candidate",year:1983,publisher:"Arbor House",format:"Hardcover",isbn:"9780877954705",cover:null,source:"https://www.abebooks.com/9780877954705/LSITT-Herzog-Arthur-9780877959/plp",verification:"provisional"});
 // Edition records matching the first-edition covers added 2026-12-19, so every
 // Herzog cover has a record with the same year and format (Bester standard).
 for(const [title,year,date,isbn,source] of [
  ["The Village Buyers",2003,"2003-12-07","9780595295012","https://openlibrary.org/isbn/9780595295012"],
  ["Icetopia",2004,"2004-04-15","9780595309535","https://www.iuniverse.com/en/bookstore/bookdetails/125682-icetopia"],
  ["Imortalon",2004,"2004-01-04","9780595297627","https://www.iuniverse.com/en/bookstore/bookdetails/125680-imortalon"],
  ["Polar Swap",2008,null,"9781440108280","https://openlibrary.org/isbn/9781440108280"]
 ]){
  const e=editions.find(item=>item.workId===author+"::"+title&&item.role==="original-candidate");
  if(e)Object.assign(e,{year,date,publisher:"iUniverse",format:"Trade paperback",isbn,source});
 }
 data[author].sort((a,b)=>a[0]-b[0]);
}

// Edition-specific image candidate, not visually certified.
{
 const e=editions.find(e=>e.id==="Michael Crichton::The Andromeda Strain::first-paperback");
 Object.assign(e,{isbn:"0440101999",pages:291,date:"1970-06",editionSource:"https://openlibrary.org/books/OL24200180M/The_Andromeda_Strain",cover:"https://covers.openlibrary.org/b/olid/OL24200180M-M.jpg?default=false",coverSource:"https://openlibrary.org/books/OL24200180M/The_Andromeda_Strain",coverLabel:"1970 Dell edition image candidate; artwork not visually verified",coverVerification:"candidate"});
}

// Wishlist expansion: researched book-length fiction and original edition candidates.
// Titles and source links are retained even when binding or cover still needs verification.
{
 const additions=[
  {
    "author": "Thomas N. Scortia",
    "source": "https://sf-encyclopedia.com/entry/scortia_thomas_n",
    "profile": {
      "years": "1926–1986",
      "location": "Alton, Illinois, USA",
      "bio": "A chemist who worked in aerospace propulsion before turning to writing full-time. His technical background informed both his speculative fiction and the disaster novels he wrote with Frank M. Robinson.",
      "collector": "Start with The Glass Inferno or The Prometheus Crisis. The former was one of the two novels adapted into The Towering Inferno. The five Robinson collaborations are cataloged here once under Scortia, rather than as separate titles.",
      "links": [
        [
          "The Encyclopedia of Science Fiction",
          "https://sf-encyclopedia.com/entry/scortia_thomas_n"
        ],
        [
          "Open Library bibliography",
          "https://openlibrary.org/authors/OL1194313A/Thomas_N._Scortia"
        ]
      ]
    },
    "books": [
      [
        1961,
        "What Mad Oracle?",
        "Full title: What Mad Oracle?: A Novel of the World as It Is.",
        "Regency Books",
        "Paperback",
        {
          "Science Fiction": [
            "Speculative Technology"
          ]
        }
      ],
      [
        1972,
        "Artery of Fire",
        "Magazine version appeared in 1960; SFE checklist gives 1962, but its text and contemporary 1972 publisher newsletter support the 1972 book edition.",
        "Doubleday",
        "Hardcover",
        {
          "Science Fiction": [
            "Climate",
            "Hard Science Fiction"
          ]
        },
        "https://openlibrary.org/authors/OL1194313A/Thomas_N._Scortia"
      ],
      [
        1974,
        "Earthwreck!",
        "",
        "Fawcett Gold Medal",
        "Mass market paperback",
        {
          "Science Fiction": [
            "Spaceflight",
            "Post-Apocalyptic"
          ]
        }
      ],
      [
        1974,
        "The Glass Inferno",
        "With Frank M. Robinson",
        "Doubleday",
        "Hardcover",
        {
          "Disaster Thriller": [
            "Technological"
          ],
          "Thriller": [
            "Technological"
          ]
        },
        "https://openlibrary.org/books/OL5424657M/The_glass_inferno",
        "0385051476",
        "Fire breaks out in a high-rise building, testing its safety systems and the people trapped inside."
      ],
      [
        1975,
        "The Prometheus Crisis",
        "With Frank M. Robinson",
        "Doubleday",
        "Hardcover",
        {
          "Disaster Thriller": [
            "Technological"
          ],
          "Thriller": [
            "Technological"
          ]
        },
        null,
        null,
        "A large nuclear power facility faces a potentially catastrophic failure."
      ],
      [
        1975,
        "Caution! Inflammable!",
        "Collection of short fiction",
        "Doubleday",
        "Hardcover",
        {
          "Science Fiction": []
        }
      ],
      [
        1978,
        "The Nightmare Factor",
        "With Frank M. Robinson",
        "Doubleday",
        "Hardcover",
        {
          "Science Thriller": [
            "Biological",
            "Medical"
          ],
          "Disaster Thriller": [
            "Biological"
          ]
        },
        null,
        null,
        "A public-health crisis pushes a physician into a dangerous investigation."
      ],
      [
        1980,
        "The Gold Crew",
        "With Frank M. Robinson",
        "Warner Books",
        "Hardcover",
        {
          "Thriller": [
            "Technological",
            "Maritime"
          ]
        }
      ],
      [
        1981,
        "The Best of Thomas N. Scortia",
        "Collection; edited by George Zebrowski",
        "Doubleday",
        "Hardcover",
        {
          "Science Fiction": []
        }
      ],
      [
        1987,
        "Blow Out!",
        "With Frank M. Robinson; completed after Scortia's death.",
        "Franklin Watts",
        "Hardcover",
        {
          "Disaster Thriller": [
            "Technological"
          ],
          "Thriller": [
            "Technological"
          ]
        }
      ]
    ]
  },
  {
    "author": "Arthur Hailey",
    "source": "https://www.encyclopedia.com/education/news-wires-white-papers-and-books/hailey-arthur",
    "profile": {
      "years": "1920–2004",
      "location": "Luton, England, UK",
      "bio": "A former RAF flight lieutenant and television dramatist, Hailey built a career around meticulously researched novels about institutions and industries, from hospitals and airports to banks and power utilities.",
      "collector": "Airport and Overload are especially good entry points for disaster-thriller readers. Flight into Danger and The Final Diagnosis have appeared under other English titles, so check those aliases when buying.",
      "links": [
        [
          "Publisher biography",
          "https://www.penguinrandomhouse.com/authors/11516/arthur-hailey/"
        ],
        [
          "Bibliography",
          "https://www.encyclopedia.com/education/news-wires-white-papers-and-books/hailey-arthur"
        ],
        [
          "British National Bibliography",
          "https://obnb.uk/a00095942-arthur-hailey"
        ]
      ]
    },
    "books": [
      [
        1958,
        "Flight into Danger",
        "With John Castle; also titled Runway Zero Eight (Runway Zero-Eight).",
        "Souvenir Press",
        "Hardcover",
        {
          "Disaster Thriller": [
            "Aviation"
          ],
          "Thriller": [
            "Aviation"
          ]
        },
        "https://www.abebooks.com/first-edition/Flight-Danger-Castle-John-Hailey-Arthur/30989461888/bd",
        null,
        "A passenger must take responsibility for an airliner when its pilots are incapacitated."
      ],
      [
        1959,
        "The Final Diagnosis",
        "Also titled The Young Doctors",
        "Doubleday",
        "Hardcover",
        {
          "Medical Fiction": []
        },
        "https://www.abebooks.com/servlet/SearchResults?an=Arthur+Hailey&ds=30&dym=off&fe=on&pics=on&rollup=off&sortby=1",
        null,
        "The pressures and conflicts of a hospital pathology department come into focus."
      ],
      [
        1962,
        "In High Places",
        "",
        "Doubleday",
        null,
        {
          "General Fiction": [],
          "Thriller": [
            "Political"
          ]
        }
      ],
      [
        1965,
        "Hotel",
        "",
        "Doubleday",
        null,
        {
          "General Fiction": []
        }
      ],
      [
        1968,
        "Airport",
        "",
        "Doubleday",
        "Hardcover",
        {
          "Disaster Thriller": [
            "Aviation"
          ],
          "Thriller": [
            "Aviation"
          ]
        },
        "https://bestsellers.lib.virginia.edu/submissions/292.html",
        null,
        "An airport staff battles severe weather and a mounting aviation emergency."
      ],
      [
        1971,
        "Wheels",
        "",
        "Doubleday",
        "Hardcover",
        {
          "General Fiction": []
        },
        "https://www.abebooks.com/servlet/SearchResults?an=Arthur+Hailey&bi=0&bx=off&cm_sp=pan-_-srp-_-ptms&ds=30&pics=on&pt=book%2Cms&recentlyadded=all&sortby=1"
      ],
      [
        1975,
        "The Moneychangers",
        "",
        "Doubleday",
        "Hardcover",
        {
          "Thriller": [
            "Financial"
          ]
        },
        "https://www.abebooks.com/servlet/SearchResults?an=Arthur+Hailey&bsi=30&ds=30&dym=off&pics=on&pt=book&rollup=off&sortby=1"
      ],
      [
        1979,
        "Overload",
        "1979 book publication; copyright also lists 1978.",
        "Doubleday",
        "Hardcover",
        {
          "Disaster Thriller": [
            "Technological"
          ],
          "Thriller": [
            "Technological"
          ]
        },
        "https://openlibrary.org/books/OL4548624M/Overload?show_page_status=1",
        "0385021046",
        "A California utility struggles with mounting electricity demand, threatened blackouts and corporate pressures."
      ],
      [
        1984,
        "Strong Medicine",
        "",
        "Doubleday",
        null,
        {
          "Medical Fiction": [],
          "Thriller": [
            "Pharmaceutical"
          ]
        }
      ],
      [
        1990,
        "The Evening News",
        "",
        "Doubleday",
        "Hardcover",
        {
          "Thriller": []
        },
        "https://www.abebooks.com/servlet/SearchResults?an=Arthur+Hailey&bsi=30&ds=30&dym=off&pics=on&pt=book&rollup=off&sortby=1",
        "0385237081"
      ],
      [
        1997,
        "Detective",
        "",
        "Crown",
        null,
        {
          "Mystery": [],
          "Thriller": []
        }
      ]
    ]
  },
  {
    "author": "Robert Byrne",
    "source": "https://www.byrne.org/novels/",
    "profile": {
      "years": "1930–2016",
      "location": "Dubuque, Iowa, USA",
      "bio": "Trained as a civil engineer, Byrne spent years editing a construction-industry journal. Alongside his seven novels he wrote extensively about billiards, earning a place in the Billiard Congress of America Hall of Fame.",
      "collector": "The Tunnel, The Dam, Skyscraper and Thrill are natural fits for engineering-disaster fans. Mannequin was also issued under the title Death Train.",
      "links": [
        [
          "Author's novel bibliography",
          "https://www.byrne.org/novels/"
        ],
        [
          "Author biography",
          "https://www.byrne.org/bio.html"
        ],
        [
          "Publisher biography",
          "https://www.simonandschuster.com/authors/Robert-Byrne/18246722"
        ]
      ]
    },
    "books": [
      [
        1970,
        "Memories of a Non-Jewish Childhood",
        "Also titled Once a Catholic",
        "Lyle Stuart",
        "Hardcover",
        {
          "General Fiction": []
        }
      ],
      [
        1977,
        "The Tunnel",
        "",
        "Harcourt Brace Jovanovich",
        null,
        {
          "Disaster Thriller": [
            "Technological"
          ],
          "Thriller": [
            "Technological"
          ]
        },
        "https://www.byrne.org/works.html",
        null,
        "A disaster in an undersea railway tunnel turns an engineering achievement into a survival ordeal."
      ],
      [
        1981,
        "The Dam",
        "",
        "Atheneum",
        null,
        {
          "Disaster Thriller": [
            "Technological"
          ],
          "Thriller": [
            "Technological"
          ]
        },
        null,
        null,
        "A massive dam in California comes under threat after seismic disturbances."
      ],
      [
        1981,
        "Always a Catholic",
        "",
        "Pinnacle Books",
        null,
        {
          "General Fiction": []
        }
      ],
      [
        1984,
        "Skyscraper",
        "",
        "Atheneum",
        "Hardcover",
        {
          "Disaster Thriller": [
            "Technological"
          ],
          "Thriller": [
            "Technological"
          ]
        },
        "https://www.abebooks.com/first-edition/SKYSCRAPER-Byrne-Robert-New-York-Atheneum/30904684221/bd",
        null,
        "An engineer investigates structural problems at a Manhattan high-rise."
      ],
      [
        1988,
        "Mannequin",
        "Also titled Death Train",
        "Atheneum",
        "Hardcover",
        {
          "Disaster Thriller": [
            "Technological"
          ],
          "Thriller": []
        },
        "https://www.abaa.org/book/866288311",
        null,
        "A runaway freight train carrying dangerous cargo threatens communities in its path."
      ],
      [
        1995,
        "Thrill",
        "",
        "Carroll & Graf",
        "Hardcover",
        {
          "Disaster Thriller": [
            "Technological"
          ],
          "Thriller": [
            "Technological"
          ]
        },
        "https://www.betterworldbooks.com/product/detail/thrill-9780786701995",
        "0786701994",
        "An amusement ride becomes the focus of a deadly emergency."
      ]
    ]
  },
  {
    "author": "Alfred Bester",
    "source": "https://sf-encyclopedia.com/entry/bester_alfred",
    "profile": {
      "years": "1913–1987",
      "location": "New York, USA",
      "bio": "A science-fiction writer who also worked in comics and radio. Bester became known for his inventive use of typography, telepathy and unconventional narrative structure.",
      "collector": "The Stars My Destination first appeared in book form in Britain as Tiger! Tiger! in 1956. The American Signet version followed in 1957 with textual revisions. Look also for The Rat Race and Extro, which are alternate titles of earlier novels.",
      "links": [
        [
          "The Encyclopedia of Science Fiction",
          "https://sf-encyclopedia.com/entry/bester_alfred"
        ]
      ]
    },
    "books": [
      [
        1953,
        "The Demolished Man",
        "Serialized in Galaxy in 1952.",
        "Shasta Publishers",
        "Hardcover",
        {
          "Science Fiction": [
            "Telepathy"
          ],
          "Mystery": []
        },
        null,
        null,
        "A detective who can read minds investigates a murder in a telepathic society."
      ],
      [
        1953,
        "Who He?",
        "Also titled The Rat Race",
        "The Dial Press",
        "Hardcover",
        {
          "General Fiction": []
        }
      ],
      [
        1956,
        "Tiger! Tiger!",
        "Also titled The Stars My Destination (revised American edition, 1957).",
        "Sidgwick & Jackson",
        "Hardcover",
        {
          "Science Fiction": [
            "Spaceflight",
            "Adventure"
          ]
        },
        null,
        null,
        "An abandoned man pursues revenge in a future transformed by teleportation."
      ],
      [
        1958,
        "Starburst",
        "Collection of short fiction",
        "New American Library / Signet",
        "Mass market paperback",
        {
          "Science Fiction": []
        }
      ],
      [
        1964,
        "The Dark Side of the Earth",
        "Collection of short fiction",
        "New American Library / Signet",
        "Mass market paperback",
        {
          "Science Fiction": []
        }
      ],
      [
        1975,
        "The Computer Connection",
        "Also titled Extro; serialized as The Indian Giver.",
        "Berkley Publishing",
        "Hardcover",
        {
          "Science Fiction": []
        }
      ],
      [
        1976,
        "The Light Fantastic: The Great Short Fiction of Alfred Bester, Volume I",
        "Collection of short fiction",
        "Berkley Publishing",
        "Hardcover",
        {
          "Science Fiction": []
        }
      ],
      [
        1976,
        "Star Light, Star Bright: The Great Short Fiction of Alfred Bester, Volume II",
        "Collection of short fiction",
        "Berkley Publishing",
        "Hardcover",
        {
          "Science Fiction": []
        }
      ],
      [
        1980,
        "Golem100",
        "Title also styled Golem¹⁰⁰",
        "Simon & Schuster",
        "Hardcover",
        {
          "Science Fiction": []
        }
      ],
      [
        1981,
        "The Deceivers",
        "Trade paperback original",
        "Simon & Schuster",
        "Paperback",
        {
          "Science Fiction": []
        }
      ],
      [
        1991,
        "Tender Loving Rage",
        "Published posthumously",
        "Tafford Publishing",
        "Hardcover",
        {
          "General Fiction": []
        }
      ],
      [
        1997,
        "Virtual Unrealities: The Short Fiction of Alfred Bester",
        "Collection of short fiction",
        "Vintage Books",
        "Paperback",
        {
          "Science Fiction": []
        }
      ],
      [
        1998,
        "Psychoshop",
        "With Roger Zelazny; published posthumously",
        "Vintage Books",
        "Paperback",
        {
          "Science Fiction": []
        }
      ]
    ]
  }
];
 for(const {author,source,profile,books} of additions){
   if(data[author])throw new Error("Author already exists: "+author);
   authorProfiles[author]=profile;
   authorSources[author]=source;
   data[author]=books.map(([year,title,note])=>[year,title,note]);
   for(const [year,title,note,publisher,format,genres,editionSource,isbn,description] of books){
     const id=author+"::"+title, reference=editionSource||source;
     works.push({id,author,title,year,note,verification:"source-reviewed",sources:[...new Set([source,reference])]});
     editions.push({id:id+"::original-candidate",workId:id,role:"original-candidate",year,publisher,format:format||null,isbn:isbn||null,cover:null,source:reference,verification:"provisional"});
     additionalGenreTags[id]=genres;
     if(description)bookDescriptions[id]=description;
   }
 }
 const saul=data["John Saul"].find(b=>b[1]==="The God Project"), saulWork=works.find(w=>w.id==="John Saul::The God Project");
 saul[2]=[saul[2],"Also titled All Fall Down"].filter(Boolean).join("; ");
 saulWork.note=saul[2];
 for(const [author,workTitle,title,year,publisher,format,isbn,source,country] of [
  [
    "John Saul",
    "The God Project",
    "All Fall Down",
    1983,
    "Corgi",
    "Paperback",
    "055212298X",
    "https://obnb.uk/p9422484-all-fall-down",
    "UK"
  ],
  [
    "Arthur Hailey",
    "Flight into Danger",
    "Runway Zero Eight",
    1959,
    "Doubleday",
    null,
    null,
    "https://www.encyclopedia.com/education/news-wires-white-papers-and-books/hailey-arthur",
    "US"
  ],
  [
    "Arthur Hailey",
    "The Final Diagnosis",
    "The Young Doctors",
    1962,
    "Corgi / Transworld",
    "Paperback",
    null,
    "https://www.encyclopedia.com/education/news-wires-white-papers-and-books/hailey-arthur",
    "UK"
  ],
  [
    "Robert Byrne",
    "Memories of a Non-Jewish Childhood",
    "Once a Catholic",
    1981,
    null,
    "Paperback",
    null,
    "https://www.byrne.org/novels/",
    "US"
  ],
  [
    "Robert Byrne",
    "Mannequin",
    "Death Train",
    1990,
    "Ulverscroft",
    "Large print",
    null,
    "https://www.byrne.org/novels/",
    "UK"
  ],
  [
    "Alfred Bester",
    "The Computer Connection",
    "Extro",
    1975,
    "Eyre Methuen",
    "Hardcover",
    null,
    "https://sf-encyclopedia.com/entry/bester_alfred",
    "UK"
  ]
]){
   const workId=author+"::"+workTitle;
   editions.push({id:workId+"::alternate-title::"+title,workId,role:"alternate-title",title,year,publisher,format,isbn,source,country,cover:null,verification:"source-reviewed"});
 }
 for(const [author,workTitle,year,publisher,format,isbn,source,title] of [
  [
    "Thomas N. Scortia",
    "The Glass Inferno",
    1974,
    "Pocket Books",
    "Paperback",
    null,
    "https://en.wikipedia.org/wiki/The_Glass_Inferno",
    null
  ],
  [
    "Thomas N. Scortia",
    "The Prometheus Crisis",
    1976,
    "Bantam",
    "Mass market paperback",
    "0553027700",
    "https://www.abebooks.com/9780553027709/Prometheus-Crisis-Scortia-Thomas-Robinson-0553027700/plp",
    null
  ],
  [
    "Thomas N. Scortia",
    "The Nightmare Factor",
    1979,
    "Bantam",
    "Paperback",
    null,
    "https://www.ziesings.com/pages/books/60171/thomas-n-scortia-frank-m-robinson/the-nightmare-factor",
    null
  ],
  [
    "Thomas N. Scortia",
    "The Gold Crew",
    1981,
    "Warner Books",
    "Mass market paperback",
    "0446835226",
    "https://www.abebooks.com/first-edition/GOLD-CREW-Scortia-Thomas-Frank-Robinson/31296839886/bd",
    null
  ],
  [
    "Arthur Hailey",
    "Overload",
    1979,
    "Bantam",
    "Paperback",
    "0553130285",
    "https://openlibrary.org/books/OL24934763M/Overload",
    null
  ],
  [
    "Robert Byrne",
    "Memories of a Non-Jewish Childhood",
    1972,
    "New American Library",
    "Paperback",
    null,
    "https://www.byrne.org/novels/",
    null
  ],
  [
    "Alfred Bester",
    "Tiger! Tiger!",
    1957,
    "New American Library / Signet",
    "Mass market paperback",
    null,
    "https://sf-encyclopedia.com/entry/bester_alfred",
    "The Stars My Destination"
  ],
  [
    "Alfred Bester",
    "Who He?",
    1956,
    "Berkley Books",
    "Paperback",
    null,
    "https://sf-encyclopedia.com/entry/bester_alfred",
    "The Rat Race"
  ]
]){
   const workId=author+"::"+workTitle;
   editions.push({id:workId+"::first-paperback",workId,role:"first-paperback",year,publisher,format,isbn,source,title:title||undefined,country:"US",cover:null,verification:"provisional"});
 }
}

// Frank Herbert: book-length fiction and collections, one entry per work.
{
 const author="Frank Herbert", source="https://sf-encyclopedia.com/entry/herbert_frank", rows=[
  [
    1956,
    "The Dragon in the Sea",
    "Also titled 21st Century Sub and Under Pressure; originally serialized as Under Pressure.",
    "Doubleday",
    "Hardcover",
    {
      "Science Fiction": [
        "Near Future"
      ],
      "Thriller": [
        "Technological"
      ]
    },
    "A submarine crew faces a dangerous mission and psychological strain.",
    "https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/"
  ],
  [
    1965,
    "Dune",
    "Dune #1; originally serialized as Dune World and The Prophet of Dune.",
    "Chilton Books",
    "Hardcover",
    {
      "Science Fiction": [
        "Space Opera"
      ]
    }
  ],
  [
    1966,
    "Destination: Void",
    "Pandora #1; expanded from Do I Wake or Dream?; revised in 1978.",
    "Berkley",
    "Mass market paperback",
    {
      "Science Fiction": [
        "Artificial Intelligence",
        "Spaceflight"
      ]
    }
  ],
  [
    1966,
    "The Eyes of Heisenberg",
    "Originally serialized as Heisenberg's Eyes.",
    "Berkley Medallion",
    "Mass market paperback",
    {
      "Science Fiction": [
        "Genetic Engineering"
      ]
    }
  ],
  [
    1966,
    "The Green Brain",
    "Expanded from Greenslaves.",
    "Ace Books",
    "Mass market paperback",
    {
      "Science Fiction": [
        "Ecological"
      ],
      "Thriller": [
        "Biological"
      ]
    },
    "An insect-control campaign in Brazil encounters a new form of collective intelligence."
  ],
  [
    1968,
    "The Heaven Makers",
    "Revised in 1977.",
    "Avon Books",
    "Mass market paperback",
    {
      "Science Fiction": []
    }
  ],
  [
    1968,
    "The Santaroga Barrier",
    "Paperback original.",
    "Berkley",
    "Mass market paperback",
    {
      "Science Fiction": [],
      "Thriller": [
        "Psychological"
      ]
    },
    "An isolated community conceals an unusual source of its collective behavior."
  ],
  [
    1969,
    "Dune Messiah",
    "Dune #2.",
    "G. P. Putnam's Sons",
    "Hardcover",
    {
      "Science Fiction": [
        "Space Opera"
      ]
    }
  ],
  [
    1970,
    "The Worlds of Frank Herbert",
    "Collection of short fiction; expanded US edition in 1971.",
    "New English Library",
    "Mass market paperback",
    {
      "Science Fiction": []
    }
  ],
  [
    1970,
    "Whipping Star",
    "ConSentiency #1; revised in 1977.",
    "G. P. Putnam's Sons",
    "Hardcover",
    {
      "Science Fiction": []
    }
  ],
  [
    1972,
    "The God Makers",
    "Also styled The Godmakers; revised and expanded from earlier stories.",
    "G. P. Putnam's Sons",
    "Hardcover",
    {
      "Science Fiction": []
    }
  ],
  [
    1972,
    "Soul Catcher",
    "Standalone novel.",
    "G. P. Putnam's Sons",
    "Hardcover",
    {
      "General Fiction": [],
      "Thriller": [
        "Psychological"
      ]
    }
  ],
  [
    1973,
    "The Book of Frank Herbert",
    "Collection of short fiction; expanded in 1981.",
    "DAW Books",
    "Mass market paperback",
    {
      "Science Fiction": []
    }
  ],
  [
    1973,
    "Hellstrom's Hive",
    "Serialized as Project 40; original hardcover issued by the Science Fiction Book Club.",
    "Nelson Doubleday",
    "Hardcover",
    {
      "Science Fiction": [
        "Genetic Engineering"
      ],
      "Thriller": [
        "Biological"
      ]
    },
    "An investigation uncovers a secret human colony organized on insect-hive principles."
  ],
  [
    1975,
    "The Best of Frank Herbert",
    "Collection of short fiction and excerpts, edited by Angus Wells; split into two paperback volumes in 1977.",
    "Sidgwick & Jackson",
    "Hardcover",
    {
      "Science Fiction": []
    }
  ],
  [
    1976,
    "Children of Dune",
    "Dune #3.",
    "G. P. Putnam's Sons",
    "Hardcover",
    {
      "Science Fiction": [
        "Space Opera"
      ]
    }
  ],
  [
    1977,
    "The Dosadi Experiment",
    "ConSentiency #2.",
    "G. P. Putnam's Sons",
    "Hardcover",
    {
      "Science Fiction": []
    }
  ],
  [
    1979,
    "The Jesus Incident",
    "Pandora #2; with Bill Ransom.",
    "Berkley/Putnam",
    "Hardcover",
    {
      "Science Fiction": []
    }
  ],
  [
    1980,
    "Direct Descent",
    "Illustrated novella; based in part on Pack Rat Planet.",
    "Ace Books",
    "Paperback",
    {
      "Science Fiction": []
    }
  ],
  [
    1980,
    "The Priests of Psi",
    "Collection of short fiction.",
    "Victor Gollancz",
    "Hardcover",
    {
      "Science Fiction": []
    }
  ],
  [
    1981,
    "God Emperor of Dune",
    "Dune #4.",
    "G. P. Putnam's Sons",
    "Hardcover",
    {
      "Science Fiction": [
        "Space Opera"
      ]
    }
  ],
  [
    1982,
    "The White Plague",
    "Standalone novel.",
    "G. P. Putnam's Sons",
    "Hardcover",
    {
      "Science Fiction": [],
      "Disaster Thriller": [
        "Biological"
      ],
      "Thriller": [
        "Medical"
      ]
    },
    "A deliberately unleashed disease precipitates a global catastrophe."
  ],
  [
    1983,
    "The Lazarus Effect",
    "Pandora #3; with Bill Ransom.",
    "G. P. Putnam's Sons",
    "Hardcover",
    {
      "Science Fiction": []
    }
  ],
  [
    1984,
    "Heretics of Dune",
    "Dune #5.",
    "Victor Gollancz",
    "Hardcover",
    {
      "Science Fiction": [
        "Space Opera"
      ]
    }
  ],
  [
    1985,
    "Chapterhouse: Dune",
    "Dune #6; UK title Chapter House Dune.",
    "Victor Gollancz",
    "Hardcover",
    {
      "Science Fiction": [
        "Space Opera"
      ]
    }
  ],
  [
    1985,
    "Eye",
    "Collection of short fiction.",
    "Berkley",
    "Paperback",
    {
      "Science Fiction": []
    }
  ],
  [
    1986,
    "Man of Two Worlds",
    "With Brian Herbert.",
    "G. P. Putnam's Sons",
    "Hardcover",
    {
      "Science Fiction": []
    }
  ],
  [
    1988,
    "The Ascension Factor",
    "Pandora #4; with Bill Ransom; published posthumously.",
    "Ace/Putnam",
    "Hardcover",
    {
      "Science Fiction": []
    }
  ],
  [
    2012,
    "High-Opp",
    "Published posthumously; written circa 1960.",
    "WordFire Press",
    "Paperback",
    {
      "Science Fiction": [
        "Dystopian"
      ]
    }
  ],
  [
    2013,
    "A Game of Authors",
    "Published posthumously; written circa 1960.",
    "WordFire Press",
    "Paperback",
    {
      "General Fiction": []
    }
  ],
  [
    2013,
    "Angel's Fall",
    "Published posthumously; written circa 1960.",
    "WordFire Press",
    "Paperback",
    {
      "General Fiction": []
    }
  ],
  [
    2014,
    "A Thorn in the Bush",
    "Published posthumously; written circa 1960.",
    "WordFire Press",
    "Paperback",
    {
      "General Fiction": []
    }
  ],
  [
    2014,
    "The Collected Stories of Frank Herbert",
    "Posthumous collection of short fiction.",
    "Tor",
    "Hardcover",
    {
      "Science Fiction": []
    }
  ],
  [
    2016,
    "Unpublished Stories",
    "Posthumous collection of short fiction.",
    "WordFire Press",
    "Paperback",
    {
      "Science Fiction": []
    }
  ]
], paperbackEditions=[
  [
    "The Dragon in the Sea",
    "first-paperback",
    1956,
    "Avon Books",
    "Mass market paperback",
    "21st Century Sub",
    "https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/",
    "US",
    "Avon T-146"
  ],
  [
    "The Dragon in the Sea",
    "alternate-title",
    1974,
    "Ballantine Books",
    "Mass market paperback",
    "Under Pressure",
    "https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/",
    "US",
    "Ballantine 23835"
  ],
  [
    "Dune",
    "first-paperback",
    1967,
    "Ace Books",
    "Mass market paperback",
    null,
    "https://isfdb.stoecker.eu/cgi-bin/pl.cgi?11582=",
    "US",
    "Ace N-3"
  ],
  [
    "Dune",
    "additional-standard",
    1968,
    "New English Library",
    "Mass market paperback",
    null,
    "https://ddcomics.org/2025/09/27/write-up-on-frank-herbert-dune-analog-magazine-revision-2/",
    "UK"
  ],
  [
    "Dune",
    "additional-standard",
    1977,
    "Berkley",
    "Mass market paperback",
    null,
    "https://www.oreilly.com/tim/herbert/biblio.html",
    "US"
  ],
  [
    "Dune",
    "additional-standard",
    1978,
    "Berkley",
    "Paperback",
    "The Illustrated Dune",
    "https://sf-encyclopedia.com/entry/herbert_frank",
    "US"
  ],
  [
    "Destination: Void",
    "additional-standard",
    1978,
    "Berkley",
    "Mass market paperback",
    null,
    "https://sf-encyclopedia.com/entry/herbert_frank",
    "US"
  ],
  [
    "The Eyes of Heisenberg",
    "first-hardcover",
    1975,
    "New English Library",
    "Hardcover",
    null,
    "https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/",
    "UK"
  ],
  [
    "The Heaven Makers",
    "additional-standard",
    1977,
    "Ballantine Books",
    "Mass market paperback",
    null,
    "https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/",
    "US",
    "Ballantine 25304"
  ],
  [
    "The Santaroga Barrier",
    "first-hardcover",
    1970,
    "Rapp & Whiting",
    "Hardcover",
    null,
    "https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/",
    "UK"
  ],
  [
    "Dune Messiah",
    "first-paperback",
    1970,
    "Berkley Medallion",
    "Mass market paperback",
    null,
    "https://ddcomics.org/2025/09/27/write-up-on-frank-herbert-dune-analog-magazine-revision-2/",
    "US"
  ],
  [
    "Dune Messiah",
    "additional-standard",
    1972,
    "New English Library",
    "Mass market paperback",
    null,
    "https://ddcomics.org/2025/09/27/write-up-on-frank-herbert-dune-analog-magazine-revision-2/",
    "UK"
  ],
  [
    "Dune Messiah",
    "additional-standard",
    1975,
    "Berkley Medallion",
    "Mass market paperback",
    null,
    "https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/",
    "US",
    "Berkley D2952"
  ],
  [
    "The Worlds of Frank Herbert",
    "additional-standard",
    1971,
    "Ace Books",
    "Mass market paperback",
    null,
    "https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/",
    "US",
    "Ace 90925"
  ],
  [
    "Whipping Star",
    "first-paperback",
    1970,
    "Berkley",
    "Mass market paperback",
    null,
    "https://www.oreilly.com/tim/herbert/biblio.html",
    "US"
  ],
  [
    "Whipping Star",
    "additional-standard",
    1977,
    "Berkley Medallion",
    "Mass market paperback",
    null,
    "https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/",
    "US"
  ],
  [
    "The God Makers",
    "first-paperback",
    1973,
    "Berkley",
    "Mass market paperback",
    "The Godmakers",
    "https://www.oreilly.com/tim/herbert/biblio.html",
    "US"
  ],
  [
    "Soul Catcher",
    "first-paperback",
    1973,
    "Bantam Books",
    "Mass market paperback",
    null,
    "https://www.oreilly.com/tim/herbert/biblio.html",
    "US"
  ],
  [
    "Hellstrom's Hive",
    "first-paperback",
    1973,
    "Bantam Books",
    "Mass market paperback",
    null,
    "https://www.oreilly.com/tim/herbert/biblio.html",
    "US"
  ],
  [
    "The Book of Frank Herbert",
    "additional-standard",
    1981,
    "Berkley",
    "Mass market paperback",
    null,
    "https://sf-encyclopedia.com/entry/herbert_frank",
    "US"
  ],
  [
    "The Best of Frank Herbert",
    "additional-standard",
    1977,
    "Sphere Books",
    "Mass market paperback",
    "The Best of Frank Herbert: 1952-1964",
    "https://sf-encyclopedia.com/entry/herbert_frank",
    "UK",
    null,
    "First half of original collection; not a complete reprint."
  ],
  [
    "The Best of Frank Herbert",
    "additional-standard",
    1977,
    "Sphere Books",
    "Mass market paperback",
    "The Best of Frank Herbert 1965-1970",
    "https://sf-encyclopedia.com/entry/herbert_frank",
    "UK",
    null,
    "Second half of original collection; not a complete reprint."
  ],
  [
    "Children of Dune",
    "first-paperback",
    1977,
    "Berkley",
    "Mass market paperback",
    null,
    "https://gwern.net/doc/fiction/science-fiction/frank-herbert/1988-touponce-frankherbert.pdf#page=149",
    "US"
  ],
  [
    "The Dosadi Experiment",
    "first-paperback",
    1978,
    "Berkley",
    "Mass market paperback",
    null,
    "https://gwern.net/doc/fiction/science-fiction/frank-herbert/1988-touponce-frankherbert.pdf#page=149",
    "US"
  ],
  [
    "God Emperor of Dune",
    "first-paperback",
    1982,
    "Berkley",
    "Mass market paperback",
    null,
    "https://gwern.net/doc/fiction/science-fiction/frank-herbert/1988-touponce-frankherbert.pdf#page=149",
    "US"
  ],
  [
    "The White Plague",
    "first-paperback",
    1983,
    "Berkley",
    "Mass market paperback",
    null,
    "https://gwern.net/doc/fiction/science-fiction/frank-herbert/1988-touponce-frankherbert.pdf#page=149",
    "US"
  ],
  [
    "Heretics of Dune",
    "first-paperback",
    1985,
    "Berkley",
    "Mass market paperback",
    null,
    "https://gwern.net/doc/fiction/science-fiction/frank-herbert/1988-touponce-frankherbert.pdf#page=149",
    "US"
  ]
];
 if(data[author]) throw new Error("Author already exists: "+author);
 authorProfiles[author]={"years":"1920–1986","location":"Tacoma, Washington, USA","bio":"A former newspaper reporter and editor, Herbert wrote science fiction exploring ecology, human behavior, technology and social systems. His six original Dune novels are only part of his bibliography.","collector":"Look for paperback originals The Green Brain, Destination: Void, The Eyes of Heisenberg, The Heaven Makers and The Santaroga Barrier. The Dragon in the Sea was also issued as 21st Century Sub and Under Pressure. The catalog keeps later Dune novels by other authors separate.","links":[["Encyclopedia of Science Fiction","https://sf-encyclopedia.com/entry/herbert_frank"],["First edition identification guide","https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/"],["Timothy O'Reilly bibliography","https://www.oreilly.com/tim/herbert/biblio.html"]]};
 authorSources[author]=source;
 data[author]=rows.map(([year,title,note])=>[year,title,note]);
 for(const [year,title,note,publisher,format,genres,description,editionSource] of rows){
 const id=author+"::"+title, reference=editionSource||source;
 works.push({id,author,title,year,note,verification:"source-reviewed",sources:[...new Set([source,reference])]});
 editions.push({id:id+"::original-candidate",workId:id,role:"original-candidate",year,publisher,format,isbn:null,cover:null,source:reference,verification:"source-reviewed"});
 additionalGenreTags[id]=genres;
 if(description)bookDescriptions[id]=description;
 }
 for(const [title,role,year,publisher,format,editionTitle,reference,country,catalogNumber,note] of paperbackEditions){
 const workId=author+"::"+title;
 editions.push({id:workId+"::"+role+(role==="additional-standard"||role==="alternate-title"?"::"+year+"::"+publisher+"::"+(editionTitle||title):""),workId,role,year,publisher,format,title:editionTitle||undefined,source:reference,country,catalogNumber:catalogNumber||undefined,note:note||undefined,isbn:null,cover:null,verification:role==="first-paperback"&&reference!=="https://isfdb.stoecker.eu/cgi-bin/pl.cgi?11582="&&reference!=="https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/"?"provisional":"source-reviewed"});
 }
}

 
// Existing-catalog completion pass: source-backed US edition metadata.
{
 const updates=[
 ["Arthur Hailey::In High Places",{format:"Hardcover",pages:415,source:"https://www.mainstreetfinebooks.com/pages/books/51438/arthur-hailey/in-high-places"}],
 ["Arthur Hailey::Hotel",{format:"Hardcover",source:"https://www.goodreads.com/work/editions/2727285-hotel?expanded=true",coverArticle:"Hotel (Hailey novel)",coverSource:"https://en.wikipedia.org/wiki/Hotel_(Hailey_novel)",coverLabel:"Source-captioned first-edition cover; visual verification pending",coverVerification:"source-captioned"}],
 ["Arthur Hailey::Strong Medicine",{format:"Hardcover",isbn:"0385180144",source:"https://www.abebooks.com/first-edition/STRONG-MEDICINE-Hailey-Arthur-Doubleday-Garden/5635591426/bd"}],
 ["Arthur Hailey::Detective",{format:"Hardcover",isbn:"0517700255",source:"https://www.abebooks.com/first-edition/Detective-Arthur-Hailey-Crown-July-1997/32319054433/bd",coverArticle:"Detective (novel)",coverSource:"https://en.wikipedia.org/wiki/Detective_(novel)",coverLabel:"Source-captioned first-edition cover; visual verification pending",coverVerification:"source-captioned"}],
 ["Robert Byrne::The Tunnel",{format:"Hardcover",isbn:"0151913854",pages:214,source:"https://www.abebooks.com/first-edition/Tunnel-Byrne-Robert-Harcourt-Brace-Jovanovich/31672290532/bd",printingNote:"Source documents a second printing of the 1977 US edition; first-printing jacket remains unverified."}],
 ["Robert Byrne::Always a Catholic",{format:"Mass Market Paperback",isbn:"0523411669",source:"https://www.abebooks.com/9780523411668/Always-Catholic-Byrne-Robert-0523411669/plp",printingNote:"Seller reports a stated first printing; another 1981 paperback ISBN is also documented. Priority remains under review."}],
 ["Robert Byrne::The Dam",{pages:302,source:"https://www.copyrightencyclopedia.com/the-fifth-and-far-finer-than-the-first-four-637-best-things/",printingNote:"Copyright registration records a first edition from Atheneum; binding remains unconfirmed."}]
 ];
 for(const [id,fields] of updates){
  const e=editions.find(e=>e.workId===id&&e.role==="original-candidate");
  if(!e)continue;
  for(const [k,v] of Object.entries(fields))if(k==="source"||!e[k])e[k]=v;
  e.editionSource=fields.source;
 }
 const descriptions={
  "Arthur Hailey::In High Places":"A Canadian prime minister faces domestic political pressures and an international crisis during the Cold War.",
  "Arthur Hailey::Hotel":"Over several days, the staff and guests of an independent New Orleans hotel confront personal crises and a threat to its future.",
  "Arthur Hailey::Strong Medicine":"A pharmaceutical executive navigates the conflict between commercial ambition, medical innovation and patient safety.",
  "Arthur Hailey::Detective":"A Miami homicide detective revisits a murder investigation after a condemned prisoner challenges the accepted account of the crime."
 };
 for(const [id,description] of Object.entries(descriptions))if(!bookDescriptions[id])bookDescriptions[id]=description;
}


// Alfred Bester: focused completion pass (edition-specific references).
{
 const a="Alfred Bester", id=t=>a+"::"+t, sfe="https://sf-encyclopedia.com/entry/bester_alfred", guide="https://www.nocloo.com/alfred-bester-guide-to-first-edition-books-identification-points/", loa="https://sciencefiction.loa.org/biographies/bester_other.php", bio="https://sciencefiction.loa.org/biographies/bester.php", gallery="https://bearalley.blogspot.com/2011/08/alfred-bester-cover-gallery.html?m=0", bib="https://fanac.org/conpubs/Readercon/Readercon%208/Readercon%208%20Souvenir%20Book.pdf#page=52", thumb="https://sciencefiction.loa.org/images/content/thumbnails/";
 Object.assign(authorProfiles[a],{bio:"Born December 18, 1913, in New York City, Bester began publishing science fiction in 1939 before working in comics, radio, television and magazine journalism; he was senior editor of Holiday magazine from 1963 to 1971. He returned to science fiction in the early 1950s, combining fast-moving plots with psychological speculation and experimental typography. The Demolished Man won the inaugural Hugo Award for Best Novel in 1953. His work helped pave the way for the New Wave and cyberpunk. Named SFWA Grand Master in 1987, he died September 30, 1987, in Doylestown, Pennsylvania, and the award was presented posthumously in 1988; he was inducted into the Science Fiction Hall of Fame in 2001.",collector:"Watch for the 1953 Shasta hardcover of The Demolished Man and its 1954 Signet paperback; the 1956 British Tiger! Tiger! hardcover and the revised 1957 Signet paperback The Stars My Destination (S1389); and the 1956 Berkley paperback The Rat Race (G-19), a retitling of Who He? Starburst and The Dark Side of the Earth debuted as Signet paperbacks. The 1976 Starlight book-club omnibus combines the two 1976 short-fiction volumes and is not listed as a separate original work. Pre-ISBN books may have publisher catalog numbers instead.",links:[["Encyclopedia of Science Fiction",sfe],["Library of America biography and author photograph",bio],["Library of America illustrated bibliography",loa],["First edition identification guide",guide],["Readercon bibliography",bib],["Vintage paperback cover gallery",gallery]]});
 const descriptions={
 "The Demolished Man":"In a future where telepathic investigators make murder nearly impossible, a wealthy industrialist attempts to outwit an investigator who can read minds.",
 "Who He?":"A television writer wakes after a blackout to discover that someone is threatening his career and personal life, in a satire of early television.",
 "Tiger! Tiger!":"Left to die in space, Gully Foyle pursues revenge in a society transformed by human teleportation.",
 "Starburst":"Eleven early stories explore androids, time travel, fate and extraordinary mental abilities, including Fondly Fahrenheit.",
 "The Dark Side of the Earth":"A collection of speculative short fiction including The Men Who Murdered Mohammed and The Flowered Thundermug.",
 "The Computer Connection":"A group of immortals faces a crisis involving a powerful computer and the consequences of extraordinary intelligence.",
 "The Light Fantastic: The Great Short Fiction of Alfred Bester, Volume I":"The first of two 1976 volumes collecting Bester's short science fiction.",
 "Star Light, Star Bright: The Great Short Fiction of Alfred Bester, Volume II":"The companion volume of short fiction, bringing together further examples of Bester's experimental storytelling.",
 "Golem100":"In a futuristic New York, a series of disturbing events draws investigators into a mystery involving psychology and the supernatural.",
 "The Deceivers":"A man with an extraordinary ability to recognize patterns attempts to rescue his kidnapped partner and avert a wider catastrophe.",
 "Tender Loving Rage":"A model, an advertising executive and a scientist become entangled in a suspenseful story set against the world of late-1950s advertising.",
 "Virtual Unrealities: The Short Fiction of Alfred Bester":"A posthumous selection of seventeen stories, including one previously unpublished fragment, introduced by Robert Silverberg.",
 "Psychoshop":"A strange shop offers access to hidden aspects of personality in a novel begun by Bester and completed by Roger Zelazny."
 };
 for(const [t,d] of Object.entries(descriptions))bookDescriptions[id(t)]=d;
 const orig=t=>editions.find(e=>e.workId===id(t)&&e.role==="original-candidate");
 const upd=(t,fields)=>Object.assign(orig(t),fields);
 const img=(name)=>({cover:thumb+name,coverSource:loa,coverLabel:"Edition cover pictured in the Library of America bibliography",coverVerification:"source-captioned"});
 const article=(name,url)=>({coverArticle:name,coverSource:url,coverLabel:"Source-captioned first-edition cover; live image verification pending",coverVerification:"source-captioned"});
 const meta=(source,country)=>({source,country,verification:"source-reviewed"});
 upd("The Demolished Man",{...meta(guide,"US"),...img("tn_demolished.jpg"),pages:250,printingNote:"First edition stated on copyright page; jacket by Martin Herbstman."});
 upd("Who He?",{...meta(guide,"US"),...img("tn_whoHe.jpg"),pages:313,printingNote:"Original hardcover; jacket by H. Lawrence Hoffman."});
 upd("Tiger! Tiger!",{...meta(guide,"UK"),pages:232,printingNote:"First book edition; US text revised and retitled The Stars My Destination."});
 upd("Starburst",{...meta(sfe,"US"),...article("Starburst (Alfred Bester)","https://en.wikipedia.org/wiki/Starburst_(Alfred_Bester)"),pages:160,catalogNumber:"Signet S1524",printingNote:"May 1958 first printing; cover by Richard M. Powers."});
 upd("The Dark Side of the Earth",{...meta(guide,"US"),catalogNumber:"Signet D2474",pages:160,printingNote:"May 1964 first printing."});
 upd("The Computer Connection",{...meta(guide,"US"),...img("tn_computer.jpg"),publisher:"Berkley/Putnam",isbn:"0399114815",pages:218,printingNote:"Richard Powers jacket. The 183-page count in some records is the Science Fiction Book Club edition."});
 upd("The Light Fantastic: The Great Short Fiction of Alfred Bester, Volume I",{...meta(guide,"US"),publisher:"Berkley/Putnam",isbn:"0399116141",pages:254,printingNote:"Richard Powers jacket; also collected in Starlight."});
 upd("Star Light, Star Bright: The Great Short Fiction of Alfred Bester, Volume II",{...meta(guide,"US"),publisher:"Berkley/Putnam",isbn:"0399118160",pages:248,printingNote:"Richard Powers jacket; also collected in Starlight.",cover:"https://sf-encyclopedia.com/gal/clute/Bester-StarLight.jpg",coverSource:"https://sf-encyclopedia.com/gallery.php?id=Bester-StarLight.jpg",coverLabel:"1976 Berkley hardcover, Richard Powers jacket; Clute Science Fiction Library",coverVerification:"source-captioned"});
 upd("Golem100",{...meta("https://www.parigibooks.com/pages/books/12213/alfred-bester/golem-100","US"),...article("Golem100","https://en.wikipedia.org/wiki/Golem100"),isbn:"0671253212",pages:384,printingNote:"Jacket by Rowena Morrill."});
 upd("The Deceivers",{...meta("https://en.wikipedia.org/wiki/The_Deceivers_(Bester_novel)","US"),...img("tn_deceivers.jpg"),publisher:"Wallaby Books / Simon & Schuster",isbn:"0671434322",pages:272,format:"Trade paperback",printingNote:"Trade paperback original; cover by Michael Whelan. Approximately 5.5 × 7.9 inches; page counts differ among sources.",source:"https://www.bookrapportrarebooks.com/pages/books/836/alfred-bester/the-deceivers"});
 upd("Tender Loving Rage",{...meta(sfe,"US"),...img("tn_tenderRage.jpg"),isbn:"0962371246",pages:261,printingNote:"Hardcover only; no simultaneous paperback. Jacket by Kent Bash."});
 upd("Virtual Unrealities: The Short Fiction of Alfred Bester",{...meta("https://www.penguinrandomhouse.com/books/13156/virtual-unrealities-by-alfred-bester/","US"),format:"Trade paperback",isbn:"9780679767831",pages:384,printingNote:"Publisher lists a 5-3/16 × 8 inch paperback."});
 upd("Psychoshop",{...meta("https://en.wikipedia.org/wiki/Psychoshop","US"),...img("tn_psychoshop.jpg"),format:"Trade paperback",isbn:"0679767827",pages:207,printingNote:"Trade paperback original; cover by Evan Gaffney."});
 const add=(t,role,year,publisher,format,source,country,extra={})=>{
  const workId=id(t), existing=editions.find(e=>e.workId===workId&&e.role===role&&e.year===year&&e.publisher===publisher);
  if(existing){Object.assign(existing,{format,source,country,...extra});return}
  editions.push({id:workId+"::"+role+"::"+year+"::"+publisher,workId,role,year,publisher,format,source,country,isbn:null,cover:null,verification:"source-reviewed",...extra});
 };
 add("The Demolished Man","first-paperback",1954,"New American Library / Signet","Mass market paperback","https://www.jwkbooks.com/pages/books/30347/alfred-bester/the-demolished-man","US",{printingNote:"First paperback edition; cover by Stanley Meltzoff."});
 const rat=editions.find(e=>e.workId===id("Who He?")&&e.role==="first-paperback");
 Object.assign(rat,{format:"Mass market paperback",source:guide,catalogNumber:"Berkley G-19",verification:"source-reviewed"});
 const stars=editions.find(e=>e.workId===id("Tiger! Tiger!")&&e.role==="first-paperback");
 Object.assign(stars,{...img("tnStarsDestination.jpg"),source:guide,catalogNumber:"Signet S1389",verification:"source-reviewed"});
 add("Tiger! Tiger!","additional-standard",1996,"Vintage Books","Paperback",sfe,"US",{title:"The Stars My Destination",printingNote:"Re-edited text by Alex and Phyllis Eisenstein."});
 add("The Computer Connection","first-paperback",1976,"Berkley Medallion","Mass market paperback","https://archive.org/details/computerconnecti0000best","US",{isbn:"0425030393",catalogNumber:"Berkley D3039",printingNote:"January 1976; Richard Powers cover. The UK Extro paperback followed in April 1976."});
 add("Golem100","first-paperback",1981,"Pan Books","Paperback",gallery,"UK",{isbn:"0330262580",verification:"provisional"});
 add("The Light Fantastic: The Great Short Fiction of Alfred Bester, Volume I","first-paperback",1979,"Fontana","Paperback",gallery,"UK",{isbn:"0006152813",verification:"provisional"});
 add("Star Light, Star Bright: The Great Short Fiction of Alfred Bester, Volume II","first-paperback",1979,"Fontana","Paperback",gallery,"UK",{isbn:"0006154069",verification:"provisional"});
 add("Starburst","additional-standard",1968,"Sphere Books","Paperback",gallery,"UK",{isbn:"0722116071"});
 add("The Dark Side of the Earth","additional-standard",1969,"Pan Books","Paperback",gallery,"UK",{isbn:"0330023934"});
 add("The Deceivers","first-paperback",1982,"Tor Books","Mass market paperback","https://www.abebooks.com/book-search/title/deceivers/author/bester-alfred/","US",{isbn:"0523485247",catalogNumber:"48-524-7",coverSource:"https://www.abebooks.com/9780523485249/Deceivers-Bester-Alfred-0523485247/plp",coverLabel:"1982 Tor edition; ISBN-matched cover reference",printingNote:"First identified mass market printing; cover price $2.50. Cover image not yet independently verified."});
 add("The Deceivers","first-hardcover",1984,"Severn House","Hardcover",bib,"UK",{verification:"provisional"});
 for(const [year,t,note,publisher,format,source,country,desc,genres] of [
 [1966,"The Life and Death of a Satellite","Nonfiction","Little, Brown","Hardcover",bib,"US","A nonfiction book about artificial satellites and their life cycles.",{"Nonfiction":["Science"]}],
 [1967,"An Alfred Bester Omnibus","Collection; reprints two novels and The Dark Side of the Earth","Sidgwick & Jackson","Hardcover",guide,"UK","An omnibus containing The Demolished Man, Tiger! Tiger! and The Dark Side of the Earth.",{"Science Fiction":[]}],
 [2000,"Redemolished","Collection of short fiction and nonfiction; published posthumously","iBooks","Paperback",sfe,"US","A companion to Virtual Unrealities, gathering additional stories, essays and previously unpublished material.",{"Science Fiction":[]}]
 ]){
  if(data[a].some(b=>b[1]===t))continue;
  data[a].push([year,t,note]);works.push({id:id(t),author:a,title:t,year,note,verification:"source-reviewed",sources:[source]});
  add(t,"original-candidate",year,publisher,format,source,country);
  bookDescriptions[id(t)]=desc;additionalGenreTags[id(t)]=genres;
 }

 // Edition-specific cover scans confirmed by their source captions.
 const galleryCover=(file,label)=>({cover:"https://sf-encyclopedia.com/gal/clute/"+file,coverSource:"https://sf-encyclopedia.com/gallery.php?id="+file,coverLabel:label,coverVerification:"source-captioned"});
 upd("Tiger! Tiger!",{...galleryCover("Bester-TigerTiger.jpg","1956 Sidgwick and Jackson hardcover; Clute Science Fiction Library")});
 Object.assign(stars,{...galleryCover("Bester-Stars.jpg","1957 Signet paperback, Richard Powers cover; Clute Science Fiction Library"),catalogNumber:"Signet S1389"});
 upd("An Alfred Bester Omnibus",{...galleryCover("Bester-Omnibus.jpg","1967 Sidgwick and Jackson hardcover; Brian Ameringen collection"),pages:710,printingNote:"Only hardcover publication of The Dark Side of the Earth."});
 const demolishedPaperback=editions.find(e=>e.workId===id("The Demolished Man")&&e.role==="first-paperback"&&e.year===1954);
 if(demolishedPaperback)Object.assign(demolishedPaperback,{cover:"https://www.isfdb.org/wiki/images/9/92/THDMLSHDMN1954.jpg",coverSource:"https://guides.lib.virginia.edu/blogs/uvareads",coverLabel:"1954 Signet paperback; edition identified by UVA Library",coverVerification:"source-captioned"});
 upd("The Life and Death of a Satellite",{pages:239,printingNote:"Black jacket with satellite-in-orbit artwork front and rear; cover art credited to Ball Brothers Research Corp. The light-blue rocket jacket is a later edition."});
 upd("Redemolished",{format:"Trade paperback",isbn:"0743407253",pages:521,printingNote:"Trade paperback original; cover art by Simon Danaher. The black-and-orange Howard Chaykin design is a later reissue under the same ISBN."});
 data[a].sort((x,y)=>x[0]-y[0]);
}


// Existing-catalog research: documented formats and dated publisher paperback records.
{
 const retail="https://www.penguinrandomhouseretail.com/author/?authorid=5610";
 const dealer="https://www.rookebooks.com/1995-2019-11vols-a-collection-of-novels-by-robin-cook";
 const patch=(a,t,fields)=>{const e=editions.find(e=>e.workId===a+"::"+t&&e.role==="original-candidate");if(e)Object.assign(e,fields)};
 const pb=(a,t,date,isbn,publisher,format,source,pages)=>{
  const workId=a+"::"+t,year=Number(date.slice(0,4));
  if(!works.some(w=>w.id===workId))return;
  const same=editions.find(e=>e.workId===workId&&e.isbn&&e.isbn.replace(/-/g,"")===isbn);
  if(same){if(!same.date)same.date=date;if(!same.pages&&pages)same.pages=pages;return}
  const role=editions.some(e=>e.workId===workId&&e.role==="first-paperback")?"additional-standard":"first-paperback";
  editions.push({id:workId+"::"+role+"::"+isbn,workId,role,year,date,isbn,publisher,format,source,country:"US",pages:pages||null,cover:null,verification:"provisional",printingNote:"Publisher-documented paperback edition; earliest paperback printing and original artwork not independently confirmed."});
 };
 for(const t of ["Cure","Death Benefit","Nano","Host","Charlatans","Genesis"])patch("Robin Cook",t,{format:"Hardcover",source:dealer,verification:"source-reviewed"});
 for(const [t,date,isbn,pages,source] of [
 ["Bleed","2026-12-01","9798217184125",null,retail],
 ["Spasm","2025-12-09","9798217044931",352,"https://www.penguinrandomhouse.com/books/778475/spasm-by-robin-cook/hardcover/"]
 ])patch("Robin Cook",t,{format:"Hardcover",date,isbn,pages,source,verification:"source-reviewed",country:"US"});
 for(const [t,date,isbn,format] of [
 ["Bellevue","2025-09-09","9780593718841","Trade Paperback"],
 ["Manner of Death","2024-09-17","9780593713921","Trade Paperback"],
 ["Night Shift","2023-09-26","9780593717189","Paperback"],
 ["Viral","2022-06-28","9780593328316","Mass Market Paperback"],
 ["Genesis","2020-08-04","9780525542179","Mass Market Paperback"],
 ["Pandemic","2019-08-27","9780525535355","Mass Market Paperback"],
 ["Charlatans","2018-08-07","9780735212503","Mass Market Paperback"],
 ["Host","2016-07-05","9780425279687","Mass Market Paperback"],
 ["Cell","2014-12-02","9780425273852","Mass Market Paperback"],
 ["Nano","2013-07-02","9780425261347","Mass Market Paperback"],
 ["Death Benefit","2012-08-07","9780425250365","Mass Market Paperback"],
 ["Cure","2011-07-26","9780425242605","Mass Market Paperback"],
 ["Intervention","2010-06-29","9780425235386","Mass Market Paperback"],
 ["Foreign Body","2009-07-28","9780425228951","Mass Market Paperback"],
 ["Critical","2008-08-26","9780425222881","Mass Market Paperback"],
 ["Invasion","2007-11-06","9780425219577","Mass Market Paperback"],
 ["Seizure","2004-10-05","9780425197943","Mass Market Paperback"],
 ["Shock","2002-09-03","9780425182864","Mass Market Paperback"],
 ["Fever","2000-01-01","9780425174203","Mass Market Paperback"],
 ["Chromosome 6","1998-04-01","9780425161241","Mass Market Paperback"],
 ["Acceptable Risk","1996-02-01","9780425151860","Mass Market Paperback"],
 ["Terminal","1996-02-01","9780425140949","Mass Market Paperback"],
 ["Blindsight","1993-02-01","9780425136195","Mass Market Paperback"],
 ["Vital Signs","1992-02-01","9780425131763","Mass Market Paperback"]
 ])pb("Robin Cook",t,date,isbn,"G. P. Putnam's Sons",format,retail);
 for(const [t,date,isbn,pages,source] of [
 ["The Manhattan Hunt Club","2001-07-31","0345433300",313,"https://en.wikipedia.org/wiki/The_Manhattan_Hunt_Club"],
 ["Midnight Voices","2002-05-28",null,341,"https://www.copyrightencyclopedia.com/the-manhattan-hunt-club-hellfire-the-god-project/"],
 ["Black Creek Crossing","2004-03-16","0345433327",358,"https://en.wikipedia.org/wiki/Black_Creek_Crossing"],
 ["Perfect Nightmare","2005-08-23","9780345486042",365,"https://en.wikipedia.org/wiki/Perfect_Nightmare_(novel)"]
 ])patch("John Saul",t,{format:"Hardcover",date,isbn,pages,source,verification:"provisional",country:"US"});
 for(const [t,date,isbn,pages,slug] of [
 ["Nightshade","2001-05-29","9780449005903",416,"160944/nightshade-by-john-saul"],
 ["The Manhattan Hunt Club","2002-04-30","9780449006528",384,"160956/the-manhattan-hunt-club-by-john-saul"],
 ["Midnight Voices","2003-03-04","9780449006535",384,"160942/midnight-voices-by-john-saul"],
 ["Perfect Nightmare","2006-04-25","9780345467324",384,"160945/perfect-nightmare-by-john-saul"]
 ])pb("John Saul",t,date,isbn,"Ballantine Books","Mass Market Paperback","https://www.penguinrandomhouse.com/books/"+slug+"/",pages);
 patch("Ingo Swann","The Natural ESP",{format:"Paperback",publisher:"Bantam New Age Books",isbn:"055334417X",pages:216,source:"https://ctlgs.org/c/books/edition/4004/natural-esp-the-esp-core-and-its-raw-characteristics/",verification:"source-reviewed",country:"US"});
}


// Frank Herbert: edition-specific cover references and paperback identification points.
{
 const guide="https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/";
 const original=t=>editions.find(e=>e.workId==="Frank Herbert::"+t&&e.role==="original-candidate");
 for(const [t,file,folder,label] of [
 ["Dune","Herbert-Dune.jpg","","1965 Chilton hardcover; John Schoenherr jacket"],
 ["Dune Messiah","126583.jpg","currey/","1969 Putnam hardcover; Jack Gaughan jacket"],
 ["God Emperor of Dune","HerbertF-GodEmp.jpg","knott/","1981 Putnam hardcover; Brad Holland jacket"],
 ["Heretics of Dune","Herbert-HereticsDune.jpg","langford/","1984 Victor Gollancz hardcover; Jim Burns jacket"]
 ]){const e=original(t);if(e&&!e.cover)Object.assign(e,{cover:"https://sf-encyclopedia.com/gal/"+folder+file,coverSource:"https://sf-encyclopedia.com/gallery.php?id="+file,coverLabel:label,coverVerification:"source-captioned"})}
 for(const [t,number,note] of [
 ["The Book of Frank Herbert","DAW UQ 1039","January 1973 first printing; DAW SF Books No. 39."],
 ["Destination: Void","Berkley Medallion F1249","June 1966 printing."],
 ["The Green Brain","Ace F-379","No printing statement on copyright page."],
 ["The Eyes of Heisenberg","Berkley Medallion F1283","November 1966 printing."],
 ["The Heaven Makers","Avon 5379","November 1968 first Avon printing."],
 ["The Santaroga Barrier","Berkley Medallion S1615","October 1968 printing."]
 ]){const e=original(t);if(e)Object.assign(e,{catalogNumber:number,printingNote:note,source:guide})}
 const dune=original("Dune");if(dune)Object.assign(dune,{printingNote:"First Edition stated; blue boards with white lettering; first-state jacket priced $5.95. No ISBN issued.",source:guide});
 const dragon=original("The Dragon in the Sea");if(dragon)Object.assign(dragon,{printingNote:"First edition stated on copyright page; also issued as 21st Century Sub and Under Pressure.",source:guide});
 const hell=original("Hellstrom's Hive");if(hell)Object.assign(hell,{printingNote:"Science Fiction Book Club issue; earliest identified printing has code 42P on page 277.",source:guide});
 const god=original("God Emperor of Dune");if(god)Object.assign(god,{printingNote:"Standard trade jacket priced $12.95; signed limited edition is not cataloged here.",source:guide});
}

// Keep the original bookshelf ID across the bibliographic title correction.
function shelfId(id){
  const aliases={
    'Arthur Herzog III::Heat':'Arthur Herzog III::The Heat',
    'Alfred Bester::The Light Fantastic: The Great Short Fiction of Alfred Bester, Volume I':'Alfred Bester::The Light Fantastic: The Great Short Stories of Alfred Bester, Volume I',
    'Alfred Bester::Star Light, Star Bright: The Great Short Fiction of Alfred Bester, Volume II':'Alfred Bester::Star Light, Star Bright: The Great Short Stories of Alfred Bester, Volume II',
    'Ingo Swann::The Natural ESP':'Ingo Swann::Everybody’s Guide to Natural ESP',
    'Arthur Herzog III::The Town That Moved to Mexico':'Arthur Herzog III::The Village That Moved to Mexico'
  };
  return aliases[id]||id;
}

// Hank Searls genre tags (reference-standard pass).
{const author="Hank Searls";for(const [title,genres] of Object.entries({"Never Kill a Cop":{"Crime":[]},"The Big X":{"Science Fiction":[],"Aviation":[]},"The Crowded Sky":{"Aviation":[],"Disaster":[]},"The Astronaut":{"Science Fiction":[],"Humor":[]},"The New Breed":{"Crime":[]},"The Hard Sell":{"Crime":[]},"The Pilgrim Project":{"Science Fiction":[]},"The Penetrators":{"Thriller":[],"Aviation":[]},"The Hero Ship":{"War":[],"Sea Story":[]},"The Lost Prince: Young Joe, the Forgotten Kennedy":{"Nonfiction":[],"Biography":[]},"Pentagon":{"Thriller":[]},"Overboard":{"Sea Story":[]},"Jaws 2":{"Horror":[],"Novelization":[]},"Firewind":{"Disaster":[]},"Sounding":{"Sea Story":[]},"Blood Song":{"Historical":[],"Thriller":[]},"Jaws: The Revenge":{"Horror":[],"Novelization":[]},"Kataki":{"Historical":[],"War":[]},"The Adventures of Mike Blair":{"Crime":[],"Collection":[]},"Altitude Zero":{"Aviation":[],"Thriller":[]},"The Complete Cases of Mike Blair":{"Crime":[],"Collection":[]}}))additionalGenreTags["Hank Searls::"+title]=genres;}

// Ingo Swann reference-standard pass: descriptions, genres, edition records.
{
 const author="Ingo Swann", id=t=>author+"::"+t;
 Object.assign(bookDescriptions,{
  [id("Bigger than Life")]:"An erotic novel issued in Olympia Press's Party Books adult line, under the Defence Eakens pseudonym. No reliable plot synopsis survives in the sources checked.",
  [id("Honeymoon Perversion")]:"A young bride's honeymoon becomes a sadistic initiation into depravity, in this Olympia Press adult novel written as Defence Eakens.",
  [id("Golden Balls")]:"Rock star Quinn is imprisoned in a doctor's sexual-experimentation clinic serving rich old men, facing alterations that will end his life as a man. Written as Hero Haubold.",
  [id("To Kiss Earth Good-Bye")]:"Swann's autobiographical account of his psychic experiences and out-of-body and laboratory work, framed as a retrospective on human mental development.",
  [id("Cosmic Art")]:"An illustrated survey of metaphysical 'cosmic' artists from 1911 to 1955, by Raymond F. Piper and Lila K. Piper, completed and edited by Swann from Raymond Piper's files.",
  [id("What Will Happen to You When the Soviets Take Over")]:"A Cold War-era edited survey of how a Soviet takeover of the United States would treat people by profession and lifestyle, from auto workers to yoga instructors.",
  [id("The Natural ESP")]:"Swann's guide to the 'ESP core,' arguing extrasensory perception is a natural, trainable faculty, with a foreword by Marilyn Ferguson and an introduction by Harold Puthoff.",
  [id("Your Nostradamus Factor")]:"Swann argues future-seeing is innate and developable through dreams, astrology, and prediction-testing, with millennium-era forecasts.",
  [id("The Great Apparitions of Mary")]:"A chronological examination of twenty-two reported Marian apparitions, from Guadalupe in 1531 to Medjugorje, read through Swann's psi and holography lens.",
  [id("Penetration: The Question of Extraterrestrial and Human Telepathy")]:"Swann's autobiographical account of his psychic career, including claimed telepathic contact and a secret underground facility, framed around whether telepathy can bridge human and extraterrestrial minds.",
  [id("Psychic Sexuality")]:"Swann reports on the high-energy systems associated with sexual energies, drawing on his 1989 Menninger Foundation copper-wall chamber experiments with Elmer Green.",
  [id("Secrets of Power, Volume I")]:"Swann argues societal power depends on conditioning individuals into depowerment and suppressing knowledge of innate human powers.",
  [id("Secrets of Power, Volume II")]:"Turning from society to the individual, Swann identifies five innate categories of human power and offers exercises to vitalize them.",
  [id("Reality Boxes and Other Black Holes in Human Consciousness")]:"Swann's thesis that perception is filtered through self-constructed 'reality boxes' that determine what a person can consciously perceive and act upon.",
  [id("The Wisdom Category")]:"On innate human 'wisdom-making' and whether consciousness is designed for self-destruction or pro-survival into futurity."
 });
 for(const [title,genres] of Object.entries({
  "Bigger than Life":{"Erotica":[]},
  "Honeymoon Perversion":{"Erotica":[]},
  "Golden Balls":{"Erotica":[],"Science Fiction":[]},
  "To Kiss Earth Good-Bye":{"Nonfiction":[],"Memoir":[],"Parapsychology":[]},
  "Cosmic Art":{"Nonfiction":[],"Art":[]},
  "Star Fire":{"Science Fiction":[]},
  "What Will Happen to You When the Soviets Take Over":{"Nonfiction":[],"Politics":[]},
  "The Natural ESP":{"Nonfiction":[],"Parapsychology":[]},
  "Your Nostradamus Factor":{"Nonfiction":[],"Parapsychology":[]},
  "Purple Fables: Quartet":{"Fantasy":["Supernatural"],"Collection":[]},
  "The Great Apparitions of Mary":{"Nonfiction":[],"Religion":[],"Parapsychology":[]},
  "Penetration: The Question of Extraterrestrial and Human Telepathy":{"Nonfiction":[],"Memoir":[],"UFOlogy":[]},
  "Psychic Sexuality":{"Nonfiction":[],"Parapsychology":[]},
  "Secrets of Power, Volume I":{"Nonfiction":[],"Consciousness":[]},
  "Secrets of Power, Volume II":{"Nonfiction":[],"Consciousness":[]},
  "Reality Boxes and Other Black Holes in Human Consciousness":{"Nonfiction":[],"Consciousness":[]},
  "The Wisdom Category":{"Nonfiction":[],"Consciousness":[]},
  "The Windy Song":{"Fantasy":["Supernatural"]}
 }))additionalGenreTags[id(title)]=genres;
 const patch=(t,fields)=>{const e=editions.find(e=>e.workId===id(t)&&e.role==="original-candidate");if(e)Object.assign(e,fields)};
 patch("Bigger than Life",{publisher:"Olympia Press",format:"Mass market paperback",country:"US",catalogNumber:"Party Books TCP-002",pages:181,source:"https://openlibrary.org/works/OL15667938W/Bigger_than_Life",printingNote:"As Defence Eakens. No ISBN, no hardcover. Modern Olympia/Disruptive reprints (128 pp.) are not the first edition."});
 patch("Honeymoon Perversion",{publisher:"Olympia Press",format:"Mass market paperback",country:"US",printingNote:"As Defence Eakens, Party Books. Catalog number and page count of the 1971 edition unverified; no library record found and no verified first-edition cover image. 2010/2014 reprints are not first-edition data."});
 patch("Golden Balls",{publisher:"Ophelia Press",format:"Mass market paperback",country:"US",catalogNumber:"OPH-261",pages:190,source:"https://www.isfdb.org/cgi-bin/pl.cgi?919218",printingNote:"As Hero Haubold. No ISBN, no hardcover. A verified cover scan exists only on the ISFDB record; not yet retrieved."});
 patch("To Kiss Earth Good-Bye",{publisher:"Hawthorn Books",format:"Hardcover",country:"US",isbn:"0801577748",pages:217,source:"https://openlibrary.org/works/OL3068407W/To_kiss_earth_good-bye",printingNote:"Jacket reproduces Swann's painting 'Aft Ship's View of Sagittarius.' Some sources claim 1974; copyright and library records say 1975. Open Library's ISBN cover is a title-page scan, not the jacket."});
 editions.push({id:id("To Kiss Earth Good-Bye")+"::first-paperback",workId:id("To Kiss Earth Good-Bye"),role:"first-paperback",year:1977,publisher:"Dell Books",format:"Mass market paperback",country:"US",isbn:"0440389143",pages:254,source:"https://postmarkedfromthestars.com/products/to-kiss-earth-good-bye-ingo-swann-1977-dell-books-paperback",printingNote:"Dell catalog 38914. Cover art is Swann's own 'Out-of-Body Chute' (1977).",verification:"source-reviewed"});
 patch("Cosmic Art",{publisher:"Hawthorn Books",format:"Hardcover",country:"US",isbn:"0801517745",pages:152,source:"https://openlibrary.org/works/OL7204813W",printingNote:"By Raymond F. Piper and Lila K. Piper; Swann is editor and foreword writer, not sole author. Hardcover only; no paperback found."});
 patch("Star Fire",{publisher:"Dell Books",format:"Mass market paperback",country:"US",isbn:"0440182190",pages:314,printingNote:"First paperback, May 1978, John Berkey cover; precedes the Sphere UK paperback (Oct 1978), which is not the first paperback. Souvenir Press hardcover page count is given as both 314 and 320."});
 patch("What Will Happen to You When the Soviets Take Over",{publisher:"Starform",format:"Trade paperback",country:"US",isbn:"0960494669",pages:244,source:"https://openlibrary.org/works/OL19447930W",printingNote:"Edited by Ingo Swann. Quarto illustrated wrappers; no hardcover. CreateSpace reprint dated 1980 is not the original."});
 patch("The Natural ESP",{format:"Trade paperback",publisher:"Bantam New Age Books",isbn:"055334417X",pages:216,country:"US",source:"https://openlibrary.org/books/OL2741661M/Natural_ESP",printingNote:"Paperback original; no hardcover. Revised and retitled as Everybody’s Guide to Natural ESP (J.P. Tarcher, 1991, trade paperback, ISBN 0874776686, 218 pp.), stated first edition under that title but not a wholly new work. The verified 1991 Tarcher cover is documented at the linked alternate-title edition record; only the 1987 first-edition cover is shown because the cover system allows one paperback per work. The galaxy-doorway cover circulating online is the 2018 Swann-Ryder reprint, not the 1991 Tarcher cover."});
 editions.push({id:id("The Natural ESP")+"::alternate-title::1991::J.P. Tarcher::Everybody’s Guide to Natural ESP",workId:id("The Natural ESP"),role:"alternate-title",title:"Everybody’s Guide to Natural ESP",year:1991,publisher:"J.P. Tarcher",format:"Trade paperback",country:"US",isbn:"0874776686",pages:218,source:"https://openlibrary.org/books/OL1552232M/Everybody's_guide_to_natural_ESP",printingNote:"Revised retitling of The Natural ESP (Bantam New Age Books, 1987); merged into that entry. The 1991 cover is documented by the linked edition record but is not rendered alongside the 1987 cover under the one-paperback-cover rule.",verification:"source-reviewed"});
 patch("Your Nostradamus Factor",{publisher:"Fireside",format:"Trade paperback",country:"US",isbn:"0671750585",pages:320,source:"https://www.biblio.com/book/your-nostradamus-factor-ingo-swann/d/461986220",printingNote:"Fireside is Simon & Schuster's trade imprint. Paperback original; no hardcover. 2018 Swann-Ryder reprint uses different art."});
 patch("Purple Fables: Quartet",{publisher:"Hampton Roads",format:"Trade paperback",country:"US",isbn:"1571740090",pages:96,source:"https://openlibrary.org/books/OL855788M/Purple_fables_(quartet)",printingNote:"Paperback original; no hardcover. 2018 Swann-Ryder reprint (116 pp., seascape art) is not the first edition."});
 patch("The Great Apparitions of Mary",{publisher:"Crossroad Publishing Company",format:"Trade paperback",country:"US",isbn:"0824516141",pages:239,source:"https://openlibrary.org/works/OL3068400W/The_Great_Apparitions_of_Mary",printingNote:"Paperback original; no hardcover. Crossroad Press (2015) is a different publisher from Crossroad Publishing."});
 patch("Penetration: The Question of Extraterrestrial and Human Telepathy",{publisher:"Ingo Swann Books",format:"Trade paperback",country:"US",isbn:"0966767403",pages:219,source:"https://openlibrary.org/books/OL8554746M/Penetration",printingNote:"Self-published paperback original; no hardcover. 2018 reprint and 2019/2020 Special Editions have different art and pagination."});
 patch("Psychic Sexuality",{publisher:"Ingo Swann Books",format:"Trade paperback",country:"US",isbn:"0966767411",pages:318,source:"https://openlibrary.org/books/OL11743907M/Psychic_sexuality",printingNote:"Self-published paperback original; no hardcover. 2018 reissue has a new painted-face cover."});
 patch("Secrets of Power, Volume I",{publisher:"Ingo Swann Books",format:"Trade paperback",country:"US",isbn:"096676742X",pages:220,source:"https://www.biblio.com/9780966767421",printingNote:"Oversized trade paperback original; no hardcover. No cover image traced to the 2000 ISBN; the circulating design matches the 2018 reissue and may be reused art, unverified as first."});
 patch("Secrets of Power, Volume II",{publisher:"Ingo Swann Books",format:"Trade paperback",country:"US",isbn:"0966767438",pages:180,source:"https://www.biblio.com/secrets-of-power-volume-by-swann-ingo/work/3838107",printingNote:"Oversized trade paperback original; no hardcover. No cover image traced to the 2002 ISBN; circulating design matches the 2018 reissue, unverified as first."});
 patch("Reality Boxes and Other Black Holes in Human Consciousness",{publisher:"Ingo Swann Books",format:"Trade paperback",country:"US",isbn:"0966767446",pages:188,source:"https://www.abebooks.com/9780966767445/Reality-Boxes-Black-Holes-Human-0966767446/plp",printingNote:"Self-published paperback original; no hardcover. No cover image traced to the 2003 ISBN; circulating design matches the 2018 reissue, unverified as first."});
 patch("The Wisdom Category",{publisher:"Ingo Swann Books",format:"Trade paperback",country:"US",isbn:"0966767454",pages:206,source:"https://www.abebooks.com/first-edition/Wisdom-Category-Shedding-Light-Lost-Swann/30620697136/bd",printingNote:"Self-published paperback original; no hardcover. Only first-edition-traced cover image is low-resolution; 2018 reissue has a new black-pyramids cover."});
 patch("The Windy Song",{publisher:"Swann-Ryder Productions",format:"Trade paperback",country:"US",isbn:"9781949214802",pages:142,printingNote:"Written 1976, published posthumously in 2020; cover art is Swann's painting Reflection. A parallel 2020 paperback ISBN (9781949214024) shares the cover. No hardcover."});

 Object.assign(bookDescriptions,{
  [id("Psychic Literacy: & the Coming Psychic Renaissance")]:"Swann's late-1980s overview of human psychic potential, ranging across visions, hunches, astrology, geomagnetism, bio-electricity and modern physics, published posthumously from an unpublished manuscript with an introduction by Colin Wilson and contribution by Dean Radin.",
  [id("Preserving the Psychic Child")]:"A short posthumously published manuscript on children innately sensitive to nonphysical phenomena, emotions and influences, offering parents guideposts for protecting that awareness as social conditioning increases.",
  [id("Resurrecting the Mysterious: Ingo Swann's 'Great Lost Work'")]:"A posthumous compilation, presented by Nick Cook, of Swann's previously unpublished manuscripts The Hidden Revelation and Beyond the Gods' Devices, offered as his grand unified theory of consciousness, awakening and an expanded reality-set.",
  [id("Master of Harmlessness")]:"A short metaphysical fable dictated over Christmas and New Year 1993 as a companion to Purple Fables: a Master resting in a small town answers questioners with teachings on mindfulness, harmlessness and the real self.",
  [id("Stardust Highways: Ingo Swann's Art of Entertaining")]:"An illustrated posthumous celebration of Swann as artist, chef and host, combining his writings and autobiographical stories with photographs, five decades of artwork and favorite recipes; edited by Elly Flippen.",
  [id("Why Do We Feel There Is More to Us Than We, or Anyone, Knows?")]:"Elly Flippen's edited collection of excerpts from Swann's online Superpowers of the Human Biomind essays, on innate human potential, perception and the feeling that there is more to us than anyone knows."
 });
 for(const [title,genres] of Object.entries({
  "Psychic Literacy: & the Coming Psychic Renaissance":{"Nonfiction":[],"Parapsychology":[],"Consciousness":[]},
  "Preserving the Psychic Child":{"Nonfiction":[],"Parapsychology":[],"Parenting":[]},
  "Resurrecting the Mysterious: Ingo Swann's 'Great Lost Work'":{"Nonfiction":[],"Parapsychology":[],"Consciousness":[]},
  "Master of Harmlessness":{"Fantasy":["Supernatural"],"Novella":[]},
  "Stardust Highways: Ingo Swann's Art of Entertaining":{"Nonfiction":[],"Memoir":[],"Art":[],"Cooking":[]},
  "Why Do We Feel There Is More to Us Than We, or Anyone, Knows?":{"Nonfiction":[],"Parapsychology":[],"Consciousness":[],"Collection":[]}
 }))additionalGenreTags[id(title)]=genres;
 patch("Psychic Literacy: & the Coming Psychic Renaissance",{publisher:"Swann-Ryder Productions, LLC",format:"Trade paperback",country:"US",isbn:"9781949214475",pages:370,source:"https://www.spr.ac.uk/node/15611",printingNote:"Posthumous first publication of a previously unpublished late-1980s manuscript from Swann's University of West Georgia papers; Colin Wilson introduction dated 1989, Dean Radin contribution, Brian Lord editor. Trade paperback original; no hardcover found. Parallel paperback ISBN 9781949214727 (370 pp.) was issued through another distribution channel in October 2018. Retailer 'reprint' boilerplate is misleading for this title."});
 patch("Preserving the Psychic Child",{publisher:"Swann-Ryder Productions, LLC",format:"Trade paperback",country:"US",isbn:"9781949214345",pages:136,source:"https://www.spr.ac.uk/node/15705",printingNote:"Posthumous first publication of a recently uncovered manuscript. Trade paperback original (8 x 5 in.); no hardcover found. Parallel paperback ISBN 9781949214406 is listed at 134 pp. Retailer 'reprint' boilerplate is misleading for this title."});
 patch("Resurrecting the Mysterious: Ingo Swann's 'Great Lost Work'",{publisher:"Swann-Ryder Productions, LLC",format:"Trade paperback",country:"US",isbn:"9781949214192",pages:578,source:"https://openlibrary.org/books/OL35291358M/Resurrecting_the_Mysterious",printingNote:"Posthumous compilation presented/edited by Nick Cook from two previously unpublished manuscripts, The Hidden Revelation (found by Cook in 2016) and Beyond the Gods' Devices. Trade paperback original (9 x 6 in.); no hardcover found. Parallel paperback ISBN 9781949214611 (576 pp.) was issued a day earlier through another distribution channel."});
 patch("Master of Harmlessness",{publisher:"Swann-Ryder Productions, LLC",format:"Trade paperback",country:"US",isbn:"9781949214048",pages:82,source:"https://www.isfdb.org/cgi-bin/title.cgi?2832569",printingNote:"Posthumous first publication of a 76-draft-page novella dictated Christmas-New Year 1993 as a Purple Fables companion; manuscript found by the family after Swann's death. Trade paperback chapbook original; no hardcover found. ISFDB also lists a parallel trade-paperback ISBN 9781949214338 at 81 pp."});
 patch("Stardust Highways: Ingo Swann's Art of Entertaining",{publisher:"Swann-Ryder Productions, LLC",format:"Trade paperback",country:"US",isbn:"9781949214703",pages:196,source:"https://bookshop.org/p/books/stardust-highways-ingo-swann-s-art-of-entertaining-ingo-swann/0b4724d89a6c963b?&ean=9781949214703&next=t",printingNote:"Posthumous illustrated memoir/art/recipe collection edited by Elly Flippen. Square trade paperback original (8.5 x 8.5 in.); no hardcover found. Open Library lists parallel ISBNs 9781949214505, 9781949214604 and 9781949214109 without format distinctions; 9781949214703 is the widely carried print ISBN."});
 patch("Why Do We Feel There Is More to Us Than We, or Anyone, Knows?",{publisher:"Swann-Ryder Productions, LLC",format:"Trade paperback",country:"US",isbn:"9781949214352",pages:144,source:"https://www.indigo.ca/products/why-do-we-feel-there-is-more-to-us-than-we-or-anyone-knows",printingNote:"Full subtitle: A Collection of Ingo Swann's Superpowers of the Human Biomind Essays Excerpted and Edited by His Niece Elly Flippen. First book edition of excerpts from Swann's online essay database. Trade paperback original; no hardcover found. The cover wording adds “About?” before the subtitle; parallel paperback ISBN 9781949214154, titled with “About?”, is listed at 143 pp."});
}

// John Saul reference-standard pass: profile, descriptions, genres, edition records.
{
 const author="John Saul", id=t=>author+"::"+t;
 authorProfiles[author]={"years": "1942–", "location": "Pasadena, California, USA", "bio": "Born February 25, 1942, in Pasadena, California, and raised in Whittier, John Saul studied theater and anthropology at four colleges and spent some fifteen years at odd jobs while writing plays, humor, and about ten books under pen names that he has never identified. In 1976 Dell asked him for a psychological thriller; the result, Suffer the Children (1977), was an immediate million-copy bestseller and set his template of small towns, old sins, and children in peril. He followed it with a bestselling novel nearly every year for three decades, including the six-part serial The Blackstone Chronicles (1996–1997). His last novel was House of Reckoning (2009); in 2022 he received the Bram Stoker Award for Lifetime Achievement.", "collector": "Start with the five Dell paperback originals: Suffer the Children (1977, 0-440-18293-X), Punish the Sinners (1978, 0-440-17084-2), Cry for the Strangers (1979, 0-440-11869-7), Comes the Blind Fury (1980, 0-440-11428-4), and When the Wind Blows (1981, 0-440-19857-7). Dell and Bantam reused ISBNs across many reprintings and redesigns, so check the price, banner text, and printing line, not just the number; the big white author name with the title at the bottom is the 1992 redesign. The God Project (1982, Bantam hardcover 0-553-05021-4) was his first trade hardcover; in Britain it is All Fall Down (Corgi, 1983). Earlier hardcovers are book-club or UK editions only. The Blackstone Chronicles is most collectible as the six slim Fawcett installments (1996–1997) rather than the one-volume reissue. Roughly ten pre-1977 books under pen names remain unidentified; Saul has declined to name them.", "links": [["Official site — books", "https://johnsaul.com/books2/"], ["Official site — photos", "https://johnsaul.com/photos/"], ["Contemporary Authors biography and bibliography", "https://www.encyclopedia.com/arts/educational-magazines/saul-john-1942-john-w-saul-john-w-saul-iii-john-woodruff-saul-iii-john-saul-iii"], ["Bram Stoker Lifetime Achievement Award", "https://bramstokerawards.horror.org/news/the-2022-lifetime-achievement-award-winners/"], ["January Magazine interview", "https://www.januarymagazine.com/profiles/saul.html"], ["Wikipedia", "https://en.wikipedia.org/wiki/John_Saul"]]};
 Object.assign(bookDescriptions,{"John Saul::Suffer the Children": "In Port Arbello, children begin vanishing a century after a little girl was murdered there, and a traumatized child's broken silence echoes that old scream.", "John Saul::Punish the Sinners": "Psychology teacher Peter Balsam arrives at a parochial school in Neilsville, where a wave of girls' suicides seems tied to a secret ritual with roots in the Inquisition.", "John Saul::Cry for the Strangers": "The coastal town of Clark's Harbor guards itself against outsiders, and when newcomers start dying violently while locals are spared, an old supernatural bargain with the sea looks to be collecting its due.", "John Saul::Comes the Blind Fury": "A century after blind Amanda was taunted to her death at Paradise Point, newcomer Michelle is befriended by a presence that turns out to be Amanda's vengeful spirit.", "John Saul::When the Wind Blows": "Nine-year-old Christie Lyons moves into a hill house where no children have lived for fifty years, and sleeping in the old nursery wakes the terror of the children who died there.", "John Saul::The God Project": "In Eastbury, Massachusetts, healthy babies die in their cribs and children disappear, and two grieving parents uncover a medical project experimenting on the town's young.", "John Saul::Nathaniel": "In Prairie Bend, the century-old legend of Nathaniel, a vengeful spirit born of an old wrong, becomes real when the voice starts calling young Michael Hall to a forbidden barn.", "John Saul::Brainchild": "Alex Lonsdale survives a car crash in La Paloma through a doctor's medical miracle, but returns blank and cold, a vessel for a vengeance a hundred years old.", "John Saul::Hellfire": "A century after a mill fire killed eleven people in Westover, Massachusetts, reopening the mill unleashes the vengeance that has waited behind its padlocked doors.", "John Saul::The Unwanted": "Sixteen-year-old Cassie Winslow, newly motherless, moves to her father's new family in False Harbor on Cape Cod and discovers terrifying psychic powers waking in her dreams.", "John Saul::The Unloved": "Kevin Devereaux brings his family back to his mother Helena's decaying South Carolina island plantation, and after her death her controlling presence seems to pass into his daughter Marguerite.", "John Saul::Creature": "The Tanner family moves to Silverdale, Colorado, a company town where a sports clinic's hormone treatments turn shy Mark and the football team huge, aggressive, and less than human.", "John Saul::Second Child": "Troubled Teri MacIver moves in with her father and half-sister Melissa in Secret Cove, Maine, where Melissa falls under the influence of D'Arcy, a servant girl whose century-old violence still haunts the August Moon Ball.", "John Saul::Sleepwalk": "In Borrego, New Mexico, teacher Judith Sheffield discovers mandatory flu shots are a mind-control experiment on teenagers, and a boy and his grandfather answer with Native American mysticism.", "John Saul::Darkness": "Adopted teen Kelly Anderson, plagued by nightmares, moves near the Florida Everglades and into the orbit of a Dark Man cult trading infant sacrifice for youth and longevity.", "John Saul::Shadows": "Gifted ten-year-old Josh MacCallum is sent to a cliff-top academy for extraordinary children where a high-tech brain experiment is driving students to suicide.", "John Saul::Guardian": "MaryAnne Carpenter becomes guardian to her orphaned godson Joey in the Idaho wilderness, where animal-like murders and Joey's strange behavior point to a government wolf-DNA experiment.", "John Saul::The Homing": "Widow Karen Spellman returns to California farm country, where an entomologist serial killer infects her teenage daughter with mutant insects that seize her mind and spread to other teens.", "John Saul::Black Lightning": "Seattle journalist Anne Jeffers helped convict serial killer Richard Kraven, but after his execution the murders resume: occult retaliation, or her husband's blackouts?", "John Saul::The Presence": "On Maui, anthropologist Katharine Sundquist studies impossible ancient bones while her asthmatic teen son and his friends are changed by something in the ocean, and her corporate sponsor's secret genetics project closes in.", "John Saul::The Blackstone Chronicles": "In a New Hampshire town, residents receive objects once belonging to inmates of the abandoned Blackstone Asylum, and each gift drives its recipient toward madness or murder as the asylum's past is excavated.", "John Saul::The Right Hand of Evil": "The Conway family inherits a decaying Louisiana mansion tied to a generations-old curse of suicide, voodoo, and a failed exorcism; the father thrives while his teenage son is corrupted.", "John Saul::Nightshade": "Fifteen-year-old Matt's grandmother moves in after a fire and recreates her dead daughter's bedroom, reviving a family secret that begins possessing the household.", "John Saul::The Manhattan Hunt Club": "Falsely convicted student Jeff Converse is kidnapped into Manhattan's tunnels, where wealthy hunters stalk convicts as trophies using the homeless as beaters.", "John Saul::Midnight Voices": "Widow Caroline Evans remarries into a luxurious Central Park West building whose elderly residents are draining her children, an apartment-house nightmare.", "John Saul::Black Creek Crossing": "Bullied thirteen-year-old Angel Sullivan moves to a Massachusetts house that was the scene of a double murder and learns witchcraft to take revenge on her tormentors.", "John Saul::Perfect Nightmare": "As the Marshall family prepares to move from Long Island to Manhattan, a stalker who has been watching their teenage daughter through open-house visits kidnaps her.", "John Saul::In the Dark of the Night": "Teens summering at a lakeside house find a hidden cache of broken objects once owned by killers, and the objects' spirits begin possessing them.", "John Saul::The Devil's Labyrinth": "Grieving fifteen-year-old Ryan is sent to a Catholic boarding school where a priest's exorcisms are actually summoning evil, tied to a plot against the Pope.", "John Saul::Faces of Fear": "Fifteen-year-old Alison's plastic-surgeon stepfather begins improving her face, into the likeness of his dead first wife.", "John Saul::House of Reckoning": "Fostered, bullied fourteen-year-old Sarah Crane in Vermont discovers her paintings channel a haunted mansion's violent history, with a visionary classmate as her only ally."});
 additionalGenreTags[id("Suffer the Children")]={"Horror": ["Small-Town Horror", "Supernatural"]};
 additionalGenreTags[id("Punish the Sinners")]={"Horror": ["Small-Town Horror", "Occult"]};
 additionalGenreTags[id("Cry for the Strangers")]={"Horror": ["Small-Town Horror", "Supernatural"]};
 additionalGenreTags[id("Comes the Blind Fury")]={"Horror": ["Supernatural", "Ghosts"]};
 additionalGenreTags[id("When the Wind Blows")]={"Horror": ["Supernatural", "Ghosts"]};
 additionalGenreTags[id("The God Project")]={"Horror": ["Small-Town Horror"], "Science Thriller": ["Medical", "Biological"]};
 additionalGenreTags[id("Nathaniel")]={"Horror": ["Small-Town Horror", "Supernatural"]};
 additionalGenreTags[id("Brainchild")]={"Horror": ["Small-Town Horror"], "Science Thriller": ["Medical"]};
 additionalGenreTags[id("Hellfire")]={"Horror": ["Supernatural", "Small-Town Horror"]};
 additionalGenreTags[id("The Unwanted")]={"Horror": ["Small-Town Horror", "Supernatural"]};
 additionalGenreTags[id("The Unloved")]={"Horror": ["Gothic", "Isolation", "Supernatural"]};
 additionalGenreTags[id("Creature")]={"Horror": ["Small-Town Horror"], "Science Thriller": ["Medical"]};
 additionalGenreTags[id("Second Child")]={"Horror": ["Supernatural", "Ghosts"]};
 additionalGenreTags[id("Sleepwalk")]={"Horror": ["Small-Town Horror"], "Science Thriller": ["Medical"]};
 additionalGenreTags[id("Darkness")]={"Horror": ["Occult", "Supernatural"]};
 additionalGenreTags[id("Shadows")]={"Horror": ["Psychological"], "Science Thriller": ["Medical"]};
 additionalGenreTags[id("Guardian")]={"Horror": ["Creature"], "Science Thriller": ["Biological"]};
 additionalGenreTags[id("The Homing")]={"Horror": ["Creature"], "Science Thriller": ["Biological"]};
 additionalGenreTags[id("Black Lightning")]={"Horror": ["Occult", "Supernatural"]};
 additionalGenreTags[id("The Presence")]={"Horror": ["Supernatural"], "Science Thriller": ["Biological"]};
 additionalGenreTags[id("The Blackstone Chronicles")]={"Horror": ["Small-Town Horror", "Haunted Houses"]};
 additionalGenreTags[id("The Right Hand of Evil")]={"Horror": ["Haunted Houses", "Occult"]};
 additionalGenreTags[id("Nightshade")]={"Horror": ["Supernatural", "Ghosts"]};
 additionalGenreTags[id("The Manhattan Hunt Club")]={"Horror": [], "Thriller": []};
 additionalGenreTags[id("Midnight Voices")]={"Horror": ["Occult", "Supernatural"]};
 additionalGenreTags[id("Black Creek Crossing")]={"Horror": ["Haunted Houses", "Occult"]};
 additionalGenreTags[id("Perfect Nightmare")]={"Horror": [], "Thriller": []};
 additionalGenreTags[id("In the Dark of the Night")]={"Horror": ["Supernatural", "Ghosts"]};
 additionalGenreTags[id("The Devil's Labyrinth")]={"Horror": ["Occult", "Supernatural"]};
 additionalGenreTags[id("Faces of Fear")]={"Horror": ["Psychological"], "Science Thriller": ["Medical"]};
 additionalGenreTags[id("House of Reckoning")]={"Horror": ["Supernatural", "Haunted Houses"]};
 const patch=(t,role,fields)=>{let e=editions.find(e=>e.workId===id(t)&&e.role===role);if(!e){e={id:id(t)+"::"+role,workId:id(t),role};editions.push(e)}Object.assign(e,fields,{verification:"source-reviewed"})};
 patch("Suffer the Children","original-candidate",{"publisher": "Dell", "format": "Mass market paperback", "country": "US", "isbn": "044018293X", "pages": 378, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "Paperback original; no US trade hardcover. Dell Book Club Edition hardcover 1977 (ISBN 073940296X) is the first hardcover; jacket shown from a seller photo, ISBN tie corroborated by design — eye-check advised. Dell reused this ISBN across printings and the 1992 Shadows-era redesign; price and banner decide."});
 patch("Suffer the Children","first-hardcover",{"year": 1977, "publisher": "Dell", "format": "Hardcover", "country": "US", "isbn": "073940296X", "pages": 378, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "Book Club Edition; no US trade hardcover. Jacket shown from a seller photo; design matches the Dell BCE jacket (red dripping title, cracked doll), but the ISBN tie is corroborated by design rather than that listing text — eye-check advised."});
 patch("Punish the Sinners","original-candidate",{"publisher": "Dell", "format": "Mass market paperback", "country": "US", "isbn": "0440170842", "pages": 415, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "Paperback original, $2.25, Dell 17084; no US trade hardcover or book-club edition found."});
 patch("Punish the Sinners","first-hardcover",{"year": 1984, "publisher": "Severn House", "format": "Hardcover", "country": "UK", "isbn": "0727810111", "pages": 332, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "Earliest hardcover; no cover image traced."});
 patch("Cry for the Strangers","original-candidate",{"publisher": "Dell", "format": "Mass market paperback", "country": "US", "isbn": "0440118697", "pages": 415, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "Paperback original, $2.50; no US trade hardcover or book-club edition found. 1990s redesigns carry later author-of banners."});
 patch("Cry for the Strangers","first-hardcover",{"year": 1984, "publisher": "Severn House", "format": "Hardcover", "country": "UK", "isbn": "0727810049", "pages": 320, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "Earliest hardcover; no cover image traced."});
 patch("Comes the Blind Fury","original-candidate",{"publisher": "Dell", "format": "Mass market paperback", "country": "US", "isbn": "0440114284", "pages": 383, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "Paperback original, $2.75, cover by John Melo; no US trade hardcover."});
 patch("Comes the Blind Fury","first-hardcover",{"year": 1980, "publisher": "Dell", "format": "Hardcover", "country": "US", "pages": 278, "source": "https://archive.org/details/comesblindfury00saulrich", "printingNote": "Book Club Edition; retail listings calling it a Dell hardcover refer to this BCE."});
 patch("When the Wind Blows","original-candidate",{"publisher": "Dell", "format": "Mass market paperback", "country": "US", "isbn": "0440198577", "pages": 348, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "Paperback original, $3.50, cover by John Melo; no US trade hardcover."});
 patch("When the Wind Blows","first-hardcover",{"year": 1981, "publisher": "Dell", "format": "Hardcover", "country": "US", "source": "https://www.ebay.com/itm/317460725327", "printingNote": "Book Club Edition; jacket traced from a seller photo of the 1981 Dell BCE."});
 patch("The God Project","original-candidate",{"publisher": "Bantam", "format": "Hardcover", "country": "US", "isbn": "0553050214", "pages": 311, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "Saul's first US trade hardcover, $13.95, jacket by Don Brautigan. UK title All Fall Down (Corgi, 1983). A simultaneous book-club edition shares the jacket design."});
 patch("The God Project","first-paperback",{"year": 1983, "publisher": "Bantam", "format": "Mass market paperback", "country": "US", "isbn": "055323336X", "pages": 340, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First paperback, $3.95, cover by Lisa Falkenstern, silver title lettering. The common blue-lettering image is the 1986 reprint; first-paperback cover not yet traced."});
 patch("Nathaniel","original-candidate",{"publisher": "Bantam", "format": "Mass market paperback", "country": "US", "isbn": "0553241729", "pages": 343, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "Paperback original, $3.95, cover by Joseph Cellini; no US trade hardcover."});
 patch("Nathaniel","first-hardcover",{"year": 1984, "publisher": "Bantam", "format": "Hardcover", "country": "US", "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "Book Club Edition; jacket traced from an AbeBooks seller photo of the 1984 Bantam BCE. The Gregg Press 1985 library hardcover is not the first hardcover."});
 patch("Brainchild","original-candidate",{"publisher": "Bantam", "format": "Mass market paperback", "country": "US", "isbn": "0553249754", "pages": 342, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "Paperback original, $3.95, cover by Hiram Richardson; no US trade hardcover. Jacket lettering reads Brain Child."});
 patch("Brainchild","first-hardcover",{"year": 1985, "publisher": "Bantam", "format": "Hardcover", "country": "US", "source": "https://paperbackpalette.blogspot.com/2021/07/hiram-richardson.html", "printingNote": "Book Club Edition, jacket lettered Brain Child."});
 patch("Hellfire","original-candidate",{"publisher": "Bantam", "format": "Mass market paperback", "country": "US", "isbn": "0553258648", "pages": 352, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "Paperback original, $4.50; jacket lettering reads Hell Fire. No US trade hardcover."});
 patch("Hellfire","first-hardcover",{"year": 1986, "publisher": "Bantam", "format": "Hardcover", "country": "US", "pages": 278, "source": "https://bookshopapocalypse.com/products/hellfire-by-john-saul-bce", "printingNote": "Book Club Edition."});
 patch("The Unwanted","original-candidate",{"publisher": "Bantam", "format": "Mass market paperback", "country": "US", "isbn": "0553266578", "pages": 339, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "Paperback original, $4.50; no US trade hardcover."});
 patch("The Unwanted","first-hardcover",{"year": 1987, "publisher": "Bantam", "format": "Hardcover", "country": "US", "pages": 280, "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=22520868502", "printingNote": "Book Club Edition; jacket traced from an AbeBooks seller photo of the 1987 Bantam BCE."});
 patch("The Unloved","original-candidate",{"publisher": "Bantam", "format": "Mass market paperback", "country": "US", "isbn": "0553272616", "pages": 358, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "US paperback original, cover by Lisa Falkenstern; no US trade hardcover."});
 patch("The Unloved","first-hardcover",{"year": 1989, "publisher": "Severn House", "format": "Hardcover", "country": "UK", "isbn": "0727817914", "pages": 358, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First hardcover, UK; jacket by Trevor Newman, different art from the US paperback."});
 patch("Creature","original-candidate",{"publisher": "Bantam", "format": "Hardcover", "country": "US", "isbn": "055305354X", "pages": 329, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First hardcover."});
 patch("Creature","first-paperback",{"year": 1990, "publisher": "Bantam", "format": "Mass market paperback", "country": "US", "isbn": "0553284118", "pages": 377, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First paperback; later printings under this ISBN carry author-of banners for later novels."});
 patch("Second Child","original-candidate",{"publisher": "Bantam", "format": "Hardcover", "country": "US", "isbn": "0553058770", "pages": 341, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First hardcover, cover by Bob Hickson."});
 patch("Second Child","first-paperback",{"year": 1991, "publisher": "Bantam", "format": "Mass market paperback", "country": "US", "isbn": "0553287303", "pages": 355, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First paperback (Bantam rack edition)."});
 patch("Sleepwalk","original-candidate",{"publisher": "Bantam", "format": "Mass market paperback", "country": "US", "isbn": "0553288342", "pages": 449, "source": "https://www.penguinrandomhouse.com/books/160950/sleepwalk-by-john-saul/", "printingNote": "US paperback original, on sale November 1990 (January 1991 imprint), cover by Tom Hallman; no US trade hardcover. Cover shown is the first-printing state, banner reading Author of Second Child and Creature; later printings under the same ISBN update the banner to Darkness and Shadows."});
 patch("Sleepwalk","first-hardcover",{"year": 1992, "publisher": "Inner Circle Books", "format": "Hardcover", "country": "UK", "isbn": "1850180946", "pages": 464, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First hardcover, UK; jacket reuses the US paperback art. Book-club and library bindings are not the trade hardcover."});
 patch("Darkness","original-candidate",{"publisher": "Bantam", "format": "Hardcover", "country": "US", "isbn": "0553073737", "pages": 341, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First hardcover, cover by Tom Hallman."});
 patch("Darkness","first-paperback",{"year": 1992, "publisher": "Bantam", "format": "Mass market paperback", "country": "US", "isbn": "0553297260", "pages": 373, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First paperback."});
 patch("Shadows","original-candidate",{"publisher": "Bantam", "format": "Hardcover", "country": "US", "isbn": "0553074741", "pages": 390, "source": "https://www.publishersweekly.com/9780553074741", "printingNote": "First hardcover, cover by Tom Hallman; jacket art differs completely from the paperback gate art."});
 patch("Shadows","first-paperback",{"year": 1993, "publisher": "Bantam", "format": "Mass market paperback", "country": "US", "isbn": "0553560271", "pages": 393, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First paperback."});
 patch("Guardian","original-candidate",{"publisher": "Fawcett Columbine", "format": "Hardcover", "country": "US", "isbn": "0449908623", "pages": 390, "source": "https://www.publishersweekly.com/9780449908624", "printingNote": "First hardcover, cover by Danilo Ducak. ISFDB omits this US hardcover and lists the 1994 UK Bantam Press edition first."});
 patch("Guardian","first-paperback",{"year": 1994, "publisher": "Fawcett Crest", "format": "Mass market paperback", "country": "US", "isbn": "0449223043", "pages": 370, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First paperback; ISBN reused for a 1997 reprint."});
 patch("The Homing","original-candidate",{"publisher": "Fawcett Columbine", "format": "Hardcover", "country": "US", "isbn": "0449908631", "pages": 389, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First hardcover, cover by Danilo Ducak."});
 patch("The Homing","first-paperback",{"year": 1995, "publisher": "Fawcett Crest", "format": "Mass market paperback", "country": "US", "isbn": "0449223795", "pages": 423, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First paperback; ISBN reused in 1997."});
 patch("Black Lightning","original-candidate",{"publisher": "Fawcett Columbine", "format": "Hardcover", "country": "US", "isbn": "044990864X", "pages": 392, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First hardcover, cover by Danilo Ducek."});
 patch("Black Lightning","first-paperback",{"year": 1996, "publisher": "Fawcett Crest", "format": "Mass market paperback", "country": "US", "isbn": "0449225046", "pages": 438, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First paperback; later reprints under this ISBN use different art."});
 patch("The Presence","original-candidate",{"publisher": "Fawcett Columbine", "format": "Hardcover", "country": "US", "isbn": "0449910555", "pages": 338, "source": "https://www.bookstellyouwhy.com/pages/books/31224/john-saul/the-presence-1st-edition-1st-printing", "printingNote": "First hardcover, 1997; lists dating it 1998 use the paperback year."});
 patch("The Presence","first-paperback",{"year": 1998, "publisher": "Fawcett Crest", "format": "Mass market paperback", "country": "US", "isbn": "0449002411", "pages": 421, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First paperback, typographic cover; the skull design is a 2001+ redesign."});
 patch("The Blackstone Chronicles","original-candidate",{"publisher": "Fawcett Crest", "format": "Mass market paperback", "country": "US", "source": "https://www.isfdb.org/cgi-bin/title.cgi?27445", "printingNote": "Serialized novel in six mass-market installments, cover-dated February-July 1997 (part 1 released December 1996): An Eye for an Eye: The Doll (0449227812); Twist of Fate: The Locket (0449227847); Ashes to Ashes: The Dragon's Flame (0449227863); In the Shadow of Evil: The Handkerchief (044922788X); Day of Reckoning: The Stereoscope (0449227898); Asylum (0449227944). The six chapbooks are the true first paperback form; covers shown are the first collected editions."});
 patch("The Blackstone Chronicles","first-hardcover",{"year": 1997, "publisher": "Science Fiction Book Club", "format": "Hardcover", "country": "US", "isbn": "1568654073", "pages": 416, "source": "https://www.isfdb.org/cgi-bin/title.cgi?27445", "printingNote": "First collected hardcover, a book-club edition, art by Danilo Ducak; no US trade hardcover (first trade hardcover Severn House UK, 1998). First collected paperback: Fawcett Columbine trade paperback, 1998, ISBN 044900192X, 527 pp."});
 patch("The Right Hand of Evil","original-candidate",{"publisher": "Ballantine", "format": "Hardcover", "country": "US", "isbn": "0345433165", "pages": 344, "source": "https://www.publishersweekly.com/9780345433169", "printingNote": "First hardcover, art by Larry Lurin."});
 patch("The Right Hand of Evil","first-paperback",{"year": 2000, "publisher": "Ballantine", "format": "Mass market paperback", "country": "US", "isbn": "0449005836", "pages": 427, "source": "https://www.penguinrandomhouse.com/books/160958/the-right-hand-of-evil-by-john-saul/", "printingNote": "First paperback, dark embossed-hand cover; the house design is a later redesign."});
 patch("Nightshade","original-candidate",{"publisher": "Ballantine", "format": "Hardcover", "country": "US", "isbn": "0345433297", "pages": 308, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First hardcover, art by Phil Heffernan."});
 patch("Nightshade","first-paperback",{"year": 2001, "publisher": "Ballantine", "format": "Mass market paperback", "country": "US", "isbn": "0449005909", "pages": 399, "source": "https://www.penguinrandomhouse.com/books/160944/nightshade-by-john-saul/", "printingNote": "First paperback, gold-top design; the green gates design is the 2006 reprint."});
 patch("The Manhattan Hunt Club","original-candidate",{"publisher": "Ballantine", "format": "Hardcover", "country": "US", "isbn": "0345433300", "pages": 313, "source": "https://www.publishersweekly.com/9780345433305", "printingNote": "First hardcover, art by Phil Heffernan."});
 patch("The Manhattan Hunt Club","first-paperback",{"year": 2002, "publisher": "Ballantine", "format": "Mass market paperback", "country": "US", "isbn": "0449006522", "pages": 367, "source": "https://www.penguinrandomhouse.com/books/160956/the-manhattan-hunt-club-by-john-saul/", "printingNote": "First paperback."});
 patch("Midnight Voices","original-candidate",{"publisher": "Ballantine", "format": "Hardcover", "country": "US", "isbn": "0345433319", "pages": 341, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First hardcover, art by Phil Heffernan."});
 patch("Midnight Voices","first-paperback",{"year": 2003, "publisher": "Ballantine", "format": "Mass market paperback", "country": "US", "isbn": "0449006530", "pages": 375, "source": "https://www.penguinrandomhouse.com/books/160942/midnight-voices-by-john-saul/", "printingNote": "First paperback."});
 patch("Black Creek Crossing","original-candidate",{"publisher": "Ballantine", "format": "Hardcover", "country": "US", "isbn": "0345433327", "pages": 358, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First hardcover, March 2004; lists dating it 2003 use the copyright year."});
 patch("Black Creek Crossing","first-paperback",{"year": 2005, "publisher": "Ballantine", "format": "Mass market paperback", "country": "US", "isbn": "0449006549", "pages": 459, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First paperback."});
 patch("Perfect Nightmare","original-candidate",{"publisher": "Ballantine", "format": "Hardcover", "country": "US", "isbn": "0345467310", "pages": 339, "source": "https://www.publishersweekly.com/9780345467317", "printingNote": "First hardcover. The ISBN 9780345486042 sometimes listed is the ebook."});
 patch("Perfect Nightmare","first-paperback",{"year": 2006, "publisher": "Ballantine", "format": "Mass market paperback", "country": "US", "isbn": "0345467329", "pages": 365, "source": "https://www.penguinrandomhouse.com/books/160945/perfect-nightmare-by-john-saul/", "printingNote": "First paperback."});
 patch("In the Dark of the Night","original-candidate",{"publisher": "Ballantine", "format": "Hardcover", "country": "US", "isbn": "034548701X", "pages": 324, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First hardcover."});
 patch("In the Dark of the Night","first-paperback",{"year": 2007, "publisher": "Ballantine", "format": "Mass market paperback", "country": "US", "isbn": "0345487028", "pages": 390, "source": "https://www.penguinrandomhouse.com/books/160937/in-the-dark-of-the-night-by-john-saul/", "printingNote": "First paperback."});
 patch("The Devil's Labyrinth","original-candidate",{"publisher": "Ballantine", "format": "Hardcover", "country": "US", "isbn": "0345487036", "pages": 352, "source": "https://www.publishersweekly.com/9780345487032", "printingNote": "First hardcover."});
 patch("The Devil's Labyrinth","first-paperback",{"year": 2008, "publisher": "Ballantine", "format": "Mass market paperback", "country": "US", "isbn": "0345487044", "pages": 404, "source": "https://isfdb.org/cgi-bin/ea.cgi?1452", "printingNote": "First paperback."});
 patch("Faces of Fear","original-candidate",{"publisher": "Ballantine", "format": "Hardcover", "country": "US", "isbn": "0345487052", "pages": 324, "source": "https://www.publishersweekly.com/9780345487056", "printingNote": "First hardcover, August 2008; pre-publication art read The Face of Fear, singular, and ISFDB's 2007 date is wrong."});
 patch("Faces of Fear","first-paperback",{"year": 2009, "publisher": "Ballantine", "format": "Mass market paperback", "country": "US", "isbn": "0345487060", "pages": 401, "source": "https://www.penguinrandomhouse.com/books/160932/faces-of-fear-by-john-saul/", "printingNote": "First paperback."});
 patch("House of Reckoning","original-candidate",{"publisher": "Ballantine", "format": "Hardcover", "country": "US", "isbn": "0345514246", "pages": 291, "source": "https://www.publishersweekly.com/9780345514240", "printingNote": "First hardcover; Saul's last novel. Jacket art identical to the paperback; only the hardcover cover is shown to avoid a duplicate image."});
 patch("House of Reckoning","first-paperback",{"year": 2010, "publisher": "Ballantine", "format": "Mass market paperback", "country": "US", "isbn": "0345514254", "pages": 354, "source": "https://www.penguinrandomhouse.com/books/160936/house-of-reckoning-by-john-saul/", "printingNote": "First paperback, same art as the hardcover."});
 patch("The Blackstone Chronicles","first-paperback",{year:1998,publisher:"Fawcett Columbine",format:"Trade paperback",country:"US",isbn:"044900192X",pages:527,source:"https://www.penguinrandomhouse.com/books/160952/the-blackstone-chronicles-by-john-saul/",printingNote:"First collected paperback and first trade edition; the true first paperback form is the six 1997 Fawcett Crest installments."});
 {const b=data[author].find(b=>b[1]==="The Blackstone Chronicles");b[2]="Originally serialized in six installments, 1996–1997";const w=works.find(w=>w.id===id("The Blackstone Chronicles"));if(w)w.note=b[2];}
 {const b=data[author].find(b=>b[1]==="The God Project");b[2]="UK title: All Fall Down (1983)";const w=works.find(w=>w.id===id("The God Project"));if(w)w.note=b[2];}
}
{const p=authorProfiles["Frank Herbert"];p.links=p.links.map(([n,u])=>u.includes('oreilly.com')?["Frank Herbert bibliography","https://en.wikipedia.org/wiki/Frank_Herbert_bibliography"]:[n,u]);
 p.collector+=" Chilton Dune first-state points: $5.95 jacket, no ISBN, blue boards. Hellstrom's Hive hardcover is Science Fiction Book Club only. Heretics and Chapterhouse Gollancz jackets precede Putnam and are the true firsts. Berkley trade paperbacks of God Emperor and Heretics are scarcer than the mass markets.";}

// Hailey / Herzog / Herbert reference-standard pass (2026-12-19): both formats.
{
 const patch=(author,title,role,fields)=>{
  const workId=author+"::"+title;
  let e=editions.find(e=>e.workId===workId&&e.role===role);
  if(!e){e={id:workId+"::"+role,workId,role};editions.push(e);}
  Object.assign(e,fields,{verification:"source-reviewed"});
 };
 const addWork=(author,year,title,note,desc,genres,source)=>{
  if(!data[author].some(b=>b[1]===title)){data[author].push([year,title,note]);works.push({id:author+"::"+title,author,title,year,note,verification:"source-reviewed",sources:[source]});}
  bookDescriptions[author+"::"+title]=desc;additionalGenreTags[author+"::"+title]=genres;
 };
 const desc=(author,obj)=>{for(const [t,d] of Object.entries(obj))bookDescriptions[author+"::"+t]=d;};
 const gen=(author,obj)=>{for(const [t,g] of Object.entries(obj))additionalGenreTags[author+"::"+t]=g;};

 // ---- Arthur Hailey ----
 authorProfiles["Arthur Hailey"]={
  years:"1920–2004",location:"Luton, England, UK",
  bio:"Born in Luton, England, Hailey served as an RAF pilot (1939–47, flight lieutenant) before emigrating to Canada, where he worked in trade publishing and sales promotion. His 1956 CBC teleplay Flight into Danger launched a full-time writing career built on meticulously researched, institution-set bestsellers — hospitals, a hotel, an airport, the auto and banking industries, a power utility, pharmaceuticals, television news and a Miami homicide squad. His eleven novels sold some 170 million copies in 38 languages; Hotel, Airport, Wheels and The Moneychangers were filmed.",
  collector:"Every novel exists in a Doubleday (or Souvenir/Crown) hardcover and a mass-market paperback, mostly Bantam — the Bantam first printings are the collectible paperbacks. Watch the aliases: Flight into Danger is Runway Zero-Eight in the US, and The Final Diagnosis became The Young Doctors for its Corgi paperback. John Castle, Flight into Danger's co-author, was the joint pseudonym of Ronald Payne and John Garrod; Hailey wrote the original teleplay. Book-club editions of the Doubleday titles are common and easily mistaken for firsts.",
  links:[["Penguin Random House — author page","https://www.penguinrandomhouse.com/authors/11516/arthur-hailey/"],["Encyclopedia.com — bibliography","https://www.encyclopedia.com/education/news-wires-white-papers-and-books/hailey-arthur"],["University of Bahamas — Arthur Hailey Collection","https://ijbs.ub.edu.bs/index.php/files/article/view/183/235"]]};
 desc("Arthur Hailey",{
  "Flight into Danger":"When both pilots of a Vancouver–Winnipeg airliner are incapacitated by food poisoning, a traumatized ex-RAF passenger must land the plane. Novelization of Hailey's 1956 CBC teleplay; basis for Zero Hour! (1957).",
  "The Final Diagnosis":"In a hospital pathology department, an aging chief pathologist's errors and a younger colleague's ambition collide over diagnoses that can kill. Filmed as The Young Doctors (1961).",
  "In High Places":"Canada's prime minister negotiates union with the United States while a stateless refugee's case and a looming Soviet threat force a Cold War crisis.",
  "Hotel":"Over five days in a steamy New Orleans summer, the staff and guests of the independent St. Gregory hotel face personal crises, a union fight and a takeover threat.",
  "Airport":"During a blizzard at a major Midwestern airport, the general manager, pilots, controllers and passengers converge on a crippled airliner and a bomb aboard another flight.",
  "Wheels":"Inside a Detroit auto giant, executives, engineers, union men and dealers fight over a new model, safety, race and corporate survival.",
  "The Moneychangers":"A power struggle for the presidency of a great American bank entangles bankers, a counterfeiter, the FBI and a kidnapping.",
  "Overload":"California's Golden State Power & Light faces soaring demand, threatened blackouts, environmental opposition and terrorist attacks on its plants.",
  "Strong Medicine":"A pharmaceutical executive fights her way up a drug company while confronting the ethics of testing and marketing a promising but dangerous drug.",
  "The Evening News":"TV anchorman Crawford Sloane's family is kidnapped by Peruvian guerrillas, forcing the network — and Sloane — into a negotiation played out on air.",
  "Detective":"Miami homicide detective Malcolm Ainslie, a former priest, takes a death-row confession that reopens a murder case he thought closed."});
 const haileyPB=[
  ["Flight into Danger",1960,"Corgi Books","Mass market paperback","UK",null,"https://www.abebooks.com/first-edition/Flight-Danger-Castle-John-Hailey-Arthur/22842188514/bd","First paperback, catalog SN777, 2/6, cover by John Richards."],
  ["The Final Diagnosis",1960,"Bantam Books","Mass market paperback","US",null,"https://www.encyclopedia.com/education/news-wires-white-papers-and-books/hailey-arthur","First paperback, November 1960; cover not yet traced. UK Corgi as The Young Doctors followed in 1962."],
  ["In High Places",1962,"Bantam Books","Mass market paperback","US",null,"https://openlibrary.org/books/OL24210699M/In_high_places","First paperback; cover not yet traced (the Open Library image is a post-1968 reprint)."],
  ["Hotel",1966,"Bantam Books","Mass market paperback","US",null,"https://openlibrary.org/books/OL24209847M/Hotel","First paperback, July 1966: Bantam N3180, 95¢, white cover with burning-hotel art and Author of The Final Diagnosis banner. N3180 is the 1966 first paperback, not a 1967 film tie-in."],
  ["Airport",1969,"Bantam Books","Mass market paperback","US",null,"https://www.abebooks.co.uk/first-edition/Airport-Hailey-Arthur-Bantam-Books-Canada/32526371776/bd","First paperback, catalog T3982, $1.50."],
  ["Wheels",1973,"Bantam Books","Mass market paperback","US",null,"https://openlibrary.org/search?q=Wheels+Arthur+Hailey+Bantam+1973","First paperback."],
  ["The Moneychangers",1976,"Bantam Books","Mass market paperback","US","0553023004","https://www.abebooks.com/9780553023008/plp","First paperback, January 1976: Bantam Y2300, $1.95, ISBN 0553023004. The 0553144634 issue is a later reissue."],
  ["Overload",1980,"Bantam Books","Mass market paperback","US","0553130285","https://www.abebooks.com/9780553130285/plp","First paperback, January 1980."],
  ["Strong Medicine",1985,"Pan Books","Mass market paperback","UK","0330288792","https://www.abebooks.com/9780330288792/plp","First paperback, UK Pan, November 1985; first US paperback Dell, January 1986, ISBN 0440183669."],
  ["The Evening News",1991,"Dell Books","Mass market paperback","US","0440208513","https://www.abebooks.com/9780440208512/plp","First paperback, March 1991."],
  ["Detective",1998,"Berkley Books","Mass market paperback","US","0425163865","https://www.abebooks.com/9780425163864/plp","First paperback, August 1998."]];
 for(const [t,year,publisher,format,country,isbn,source,printingNote] of haileyPB)
  patch("Arthur Hailey",t,"first-paperback",{year,publisher,format,country,isbn,source,printingNote});
 patch("Arthur Hailey","Flight into Danger","original-candidate",{year:1958,publisher:"Souvenir Press",format:"Hardcover",country:"UK",pages:162,source:"https://www.abebooks.com/first-edition/Flight-Danger-Arthur-Hailey-Souvenir-Press/4245683137/bd",printingNote:"First edition, blue cloth, gilt spine; simultaneous Canadian Ryerson edition. US edition retitled Runway Zero-Eight (Doubleday, 1959). Jacket image not yet traced; Souvenir reprints retain the 1958 copyright date."});

 // ---- Arthur Herzog III ----
 authorProfiles["Arthur Herzog III"]={
  years:"1927–2010",location:"New York, USA",
  bio:"Arthur H. Herzog III (born Manhattan, 6 April 1927; died Southampton, NY, 26 May 2010) was a journalist and novelist, son of songwriter Arthur Herzog Jr., who co-wrote “God Bless the Child” with Billie Holiday. A Stanford graduate and freelance magazine writer, he was also an early Eugene McCarthy campaign recruit, chronicled in McCarthy for President (1969). His 1970s disaster novels made his name: killer bees (The Swarm), earthquake (Earthsound), greenhouse-effect climate change (Heat, 1977 — strikingly early), genetic engineering (IQ 83), and the killer whale of Orca. Later came computer-rule satire, true-crime books, and a final run of iUniverse novels and collections; his widow assembled the posthumous The Edge of Reality (2014).",
  collector:"The Simon & Schuster disaster hardcovers are the prize shelf — Paul Bacon jackets on The Swarm and Heat, Barry Littmann on IQ 83. Signet/Berkley/Pocket/Dell mass markets carry the vintage paperback art; the America books and Aries Rising had no vintage US paperback, so hardcovers are the only period editions. Beware 2003 iUniverse reissues masquerading as firsts in databases, Orca's movie tie-in versus a reported 1976 Pocket printing, and Takeover hiding L*S*I*T*T.",
  links:[["The Encyclopedia of Science Fiction","https://sf-encyclopedia.com/entry/herzog_arthur"],["ISFDB","https://www.isfdb.org/cgi-bin/ea.cgi?30323"],["Locus — obituary","https://locusmag.com/2010/06/arthur-herzog-iii-1927-2010/"],["Encyclopedia.com — Contemporary Authors","https://www.encyclopedia.com/arts/culture-magazines/herzog-arthur"],["Open Library","https://openlibrary.org/authors/OL477982A/Arthur_Herzog"]]};
 const Z="Arthur Herzog III", zsrc="https://sf-encyclopedia.com/entry/herzog_arthur";
 addWork(Z,1963,"Smoking and the Public Interest","Nonfiction; coauthored","Coauthored Consumers Union report marshalling the medical evidence against cigarettes a year before the Surgeon General's report.",{"Nonfiction":[]},zsrc);
 addWork(Z,1965,"The War-Peace Establishment","Nonfiction","Interviews with scientists, diplomats and strategists map the Cold War establishment of specialists who think about war and peace for a living.",{"Nonfiction":[]},zsrc);
 addWork(Z,1968,"The Church Trap","Nonfiction","A critique of Protestant, Catholic and Jewish church organization in America: how institutional self-preservation traps the churches it is meant to serve.",{"Nonfiction":[]},zsrc);
 addWork(Z,1969,"McCarthy for President","Nonfiction","Inside Eugene McCarthy's 1968 insurgent campaign. Herzog was an early recruit.",{"Nonfiction":[],"Politics":[]},zsrc);
 addWork(Z,1973,"The B.S. Factor","Nonfiction","The theory and technique of faking it in America: a satirical field guide to bluff, jargon and credential-inflation.",{"Nonfiction":[],"Humor":[]},zsrc);
 addWork(Z,1987,"Vesco","Nonfiction","Robert Vesco, king of white-collar crime: from Wall Street looting of Investors Overseas Service to exile in Castro's Cuba.",{"Nonfiction":["True Crime"],"Biography":[]},zsrc);
 addWork(Z,1987,"How to Write Almost Anything Better","Nonfiction","Herzog's concise writing method: preparation is 75% of the process. Updated 1995 as --and Faster.",{"Nonfiction":[]},zsrc);
 addWork(Z,1989,"The Woodchipper Murder","Nonfiction","Connecticut pilot Richard Crafts murdered his wife Helle and fed her body through a woodchipper — the case that convicted without a corpse.",{"Nonfiction":["True Crime"]},zsrc);
 addWork(Z,1993,"17 Days: The Katie Beers Story","Nonfiction","Ten-year-old Katie Beers survived 17 days in a dungeon-like vault beneath a family friend's Long Island house.",{"Nonfiction":["True Crime"]},zsrc);
 addWork(Z,2004,"A Murder in Our Town","Nonfiction","Murder, arson at town hall, and the Duntz brothers: Lt. James Hiltz investigates the killing of Earl Morey in Salisbury, Connecticut.",{"Nonfiction":["True Crime"]},zsrc);
 addWork(Z,2005,"Body Parts","Collection","Stories built around body parts — brains without bodies, a loose tongue, pigs raised for artificial hearts.",{"Science Fiction":[],"Collection":[],"Horror":[]},zsrc);
 addWork(Z,2005,"The Third State","","Detective Mike Boyle and partner Yvonne King investigate an apparent double homicide while Boyle's grip on reality slips.",{"Crime":[],"Thriller":[]},zsrc);
 addWork(Z,2007,"Beyond Sci-Fi","Collection","A novella and stories: refugees on an ark after Long Island floods, jealous tennis rivals, and bloggers dying mysteriously.",{"Science Fiction":[],"Collection":[]},zsrc);
 addWork(Z,2014,"The Edge of Reality","Posthumous collection","Posthumous third collection, assembled by Herzog's widow from stories stored in an attic box.",{"Science Fiction":[],"Collection":[],"Horror":[]},zsrc);
 desc(Z,{"The Swarm":"Mutated African killer bees invade North America and besiege New York.","Earthsound":"Seismologist Harry Vail warns a New England town of an impossible earthquake; everyone else decides he is hysterical — or mad.","Heat":"Pollution-driven warming pushes the planet toward ecological collapse. A strikingly early climate-change novel; revised 1989.","Orca":"A male killer whale whose mate and offspring were killed by a fisherman turns its intelligence to revenge.","IQ 83":"A DNA experiment caps human intelligence at 83; Dr. James Healey races for a cure before his own genius drains away.","Make Us Happy":"America #1. A thousand years hence, computers run society; renegade lovers set out to foil the machines.","Glad to Be Here":"America #2. The revolutionaries return in triumph — and find nobody noticed.","Aries Rising":"A Chicago professor on a Caribbean yacht falls in with astrologer-crooks and a drug-running count.","The Craving":"Miracle diet food Sovwren makes millions thin — then obsessed.","L*S*I*T*T":"A family pharmaceutical firm markets a genuine aphrodisiac and draws a hostile takeover. Paperback retitled Takeover.","The Village Buyers":"A small town is bought up and invested in — possibly by aliens seeking a beachhead.","Imortalon":"A stolen rejuvenation drug becomes a blockbuster before its dire side effects emerge.","Icetopia":"A hidden community survives beneath the Greenland ice.","The Town That Moved to Mexico":"An earthquake slides a California town across the border into Mexico. Retitled The Village That Moved to Mexico for the 2012 ebook.","Polar Swap":"Four Americans fleeing an epidemic of skin cancer experiment with magnetic-pole reversal — then the poles actually swap."});
 gen(Z,{"The Swarm":{"Science Fiction":["Disaster"],"Horror":[]},"Earthsound":{"Science Fiction":["Disaster"],"Horror":[]},"Heat":{"Science Fiction":["Disaster"]},"Orca":{"Thriller":[],"Horror":[]},"IQ 83":{"Science Fiction":[],"Thriller":[]},"Make Us Happy":{"Science Fiction":[],"Satire":[]},"Glad to Be Here":{"Science Fiction":[],"Satire":[]},"Aries Rising":{"Thriller":[]},"The Craving":{"Horror":[],"Satire":[]},"L*S*I*T*T":{"Thriller":[]},"The Village Buyers":{"Science Fiction":[]},"Imortalon":{"Science Fiction":[],"Thriller":[]},"Icetopia":{"Science Fiction":[]},"The Town That Moved to Mexico":{"Science Fiction":[],"Satire":[]},"Polar Swap":{"Science Fiction":["Disaster"]}});
 const zEd=[
  ["Smoking and the Public Interest","original-candidate",1963,"Consumers Union","Trade paperback","US",null,222,"Coauthored with Ruth and Edward Brecher, Walter Goodman, Gerald Walker."],
  ["The War-Peace Establishment","original-candidate",1965,"Harper & Row","Hardcover","US",null,271,"First edition."],
  ["The War-Peace Establishment","first-paperback",2003,"iUniverse","Trade paperback","US","9780595277612",null,"First paperback; no earlier paperback traced."],
  ["The Church Trap","original-candidate",1968,"Macmillan","Hardcover","US",null,185,"First edition; jacket image not yet traced (scans show bare boards)."],
  ["The Church Trap","first-paperback",2003,"iUniverse","Trade paperback","US","9780595276110",null,"First paperback."],
  ["McCarthy for President","original-candidate",1969,"Viking","Hardcover","US","0670464260",309,"First edition."],
  ["McCarthy for President","first-paperback",2003,"iUniverse","Trade paperback","US","9780595271474",null,"First paperback."],
  ["The B.S. Factor","original-candidate",1973,"Simon & Schuster","Hardcover","US","0671214667",218,"First edition."],
  ["The B.S. Factor","first-paperback",1974,"Penguin Books","Mass market paperback","US","014003823X",null,"First paperback."],
  ["The Swarm","first-paperback",1975,"Signet","Mass market paperback","US","0451063511",null,"First paperback, March 1975; avoid 1978 movie tie-ins."],
  ["Earthsound","first-paperback",1976,"Signet","Mass market paperback","US","0451072553",null,"First paperback, December 1976."],
  ["Heat","first-paperback",1978,"Signet","Mass market paperback","US","0451081153",null,"First paperback, August 1978; the 1989 Tudor edition is revised text."],
  ["IQ 83","first-paperback",1980,"Berkley Books","Mass market paperback","US","0425044335",null,"First paperback, March 1980."],
  ["Make Us Happy","first-paperback",2003,"iUniverse","Trade paperback","US","9780595268627",null,"First paperback; no vintage US paperback exists."],
  ["Glad to Be Here","first-paperback",2003,"iUniverse","Trade paperback","US","9780595268733",null,"First paperback; no vintage US paperback exists."],
  ["Aries Rising","first-paperback",1982,"Pan Books","Mass market paperback","UK","0330267817",null,"First paperback, UK, cover by Josh Kirby."],
  ["L*S*I*T*T","original-candidate",1983,"Arbor House","Hardcover","US","0877954704",301,"First edition, 1983."],
  ["L*S*I*T*T","first-paperback",1987,"Berkley Books","Mass market paperback","US","0425105032",null,"First paperback, retitled Takeover."],
  ["Vesco","original-candidate",1987,"Doubleday","Hardcover","US","0385241763",380,"First edition."],
  ["Vesco","first-paperback",2003,"iUniverse","Trade paperback","US","9780595272099",null,"First paperback."],
  ["How to Write Almost Anything Better","original-candidate",1987,"Carlton Press","Paperback","US","0806230479",120,"Binding unresolved in sources; updated edition 1995 reuses the ISBN. Cover not yet traced."],
  ["The Woodchipper Murder","original-candidate",1989,"Henry Holt","Hardcover","US","0805007539",274,"First edition."],
  ["The Woodchipper Murder","first-paperback",1990,"Zebra Books","Mass market paperback","US","0821731130",305,"First paperback."],
  ["17 Days: The Katie Beers Story","original-candidate",1993,"HarperPaperbacks","Mass market paperback","US","0061007234",279,"Paperback original."],
  ["A Murder in Our Town","original-candidate",2004,"iUniverse","Trade paperback","US","0595327834",null,"First edition."],
  ["Body Parts","original-candidate",2005,"iUniverse","Trade paperback","US","0595345352",null,"First edition; a 2000 date in some listings is unverified."],
  ["The Third State","original-candidate",2005,"iUniverse","Trade paperback","US","0595372279",null,"Herzog's sixteenth novel."],
  ["Beyond Sci-Fi","original-candidate",2007,"iUniverse","Trade paperback","US","0595456081",null,"First edition."],
  ["The Edge of Reality","original-candidate",2014,"CreateSpace","Trade paperback","US","9781505647167",null,"Posthumous collection."]];
 for(const [t,role,year,publisher,format,country,isbn,pages,printingNote] of zEd)
  patch(Z,t,role,{year,publisher,format,country,isbn,pages,source:zsrc,printingNote});
 {const b=data[Z].find(b=>b[1]==="L*S*I*T*T");b[0]=1983;b[2]="Paperback retitled Takeover";}
 data[Z].sort((a,b)=>a[0]-b[0]);

 // ---- Frank Herbert ----
 addWork("Frank Herbert",1992,"Songs of Muad'Dib","Collection; poetry; edited by Brian Herbert","Poetry collection edited by Brian Herbert.",{"Science Fiction":[],"Collection":[],"Poetry":[]},"https://sf-encyclopedia.com/entry/herbert_frank");
 patch("Frank Herbert","Songs of Muad'Dib","original-candidate",{year:1992,publisher:"Ace Books",format:"Trade paperback",country:"US",isbn:"044177427X",source:"https://sf-encyclopedia.com/entry/herbert_frank",printingNote:"Trade paperback original, edited by Brian Herbert."});
 desc("Frank Herbert",{
  "Dune":"Paul Atreides journeys to Arrakis, the desert planet that is the only source of the spice melange.",
  "Dune Messiah":"Paul, now emperor, faces conspiracy and the terrible future his prescience shows him.",
  "Children of Dune":"Paul's twins Leto and Ghanima become the focus of plots for control of Arrakis.",
  "God Emperor of Dune":"3,500 years on, Leto II rules as a sandworm-human hybrid enforcing his Golden Path.",
  "Heretics of Dune":"The Bene Gesserit fight the Honored Matres for the future of humankind.",
  "Chapterhouse: Dune":"The Bene Gesserit make their last stand against the Honored Matres.",
  "Destination: Void":"A crew must create a true artificial intelligence aboard a colony ship — or die.",
  "The Eyes of Heisenberg":"Genetically engineered immortals rule a humanity they keep sterile and controlled.",
  "The Heaven Makers":"Immortal aliens stage Earth's history as entertainment; an investigator intervenes.",
  "Whipping Star":"Jorj X. McKie negotiates with a star-faring alien whose death would kill billions.",
  "The God Makers":"Lewis Orne, a man of dangerous charisma, is groomed to become a god.",
  "Soul Catcher":"A Native American teacher kidnaps a boy to avenge his people and the land.",
  "The Dosadi Experiment":"McKie is sent to Dosadi, a sealed experiment in extreme overpopulation.",
  "The Jesus Incident":"Ship, an AI that believes it is God, tests the colonists of Pandora.",
  "The Priests of Psi":"Collection of short fiction.","The Worlds of Frank Herbert":"Collection of short fiction.",
  "The Book of Frank Herbert":"Collection of short fiction.","The Best of Frank Herbert":"Collection of short fiction.",
  "Eye":"Collection of short fiction.","The Collected Stories of Frank Herbert":"Collection of short fiction.",
  "Unpublished Stories":"Collection of short fiction.",
  "The Lazarus Effect":"Pandora's mermen and islanders must unite against a sea-borne threat.",
  "Man of Two Worlds":"An alien intelligence inhabits a human body on a mission to Earth.",
  "The Ascension Factor":"Pandora's colonists confront Ship's final test.",
  "Direct Descent":"A librarian guards Earth's knowledge against a government that wants it destroyed.",
  "High-Opp":"Status is set by opinion polls; the low-opps rebel.",
  "Angel's Fall":"Posthumous mainstream novel, written circa 1960.",
  "A Game of Authors":"Posthumous mainstream novel, written circa 1960.",
  "A Thorn in the Bush":"Posthumous mainstream novel, written circa 1960."});
 const fsrc="https://sf-encyclopedia.com/entry/herbert_frank";
 const fEd=[
  ["The Dragon in the Sea","first-paperback",1956,"Avon Books","Mass market paperback","US",null,"First paperback, as 21st Century Sub, Avon T-146."],
  ["Dune","first-paperback",1967,"Ace Books","Mass market paperback","US",null,"First paperback, Ace N-3, 95¢. Cover image is an honest gap: the previously shown copy was the later Ace renumber 17261 at $1.25, not the N-3 first."],
  ["Dune Messiah","first-paperback",1970,"Berkley Medallion","Mass market paperback","US","0425018474","First paperback, cover by Jack Gaughan."],
  ["Whipping Star","first-paperback",1970,"Berkley Books","Mass market paperback","US","0425019098","First paperback, pre-revision text; the 1977 Berkley is revised."],
  ["The God Makers","first-paperback",1973,"Berkley Medallion","Mass market paperback","US","0425023443","First paperback, retitled The Godmakers."],
  ["Soul Catcher","first-paperback",1973,"Bantam Books","Mass market paperback","US","0553115162","First paperback."],
  ["Hellstrom's Hive","first-paperback",1974,"Bantam Books","Mass market paperback","US",null,"First paperback, Bantam T8276, 1974 (not 1973)."],
  ["Children of Dune","original-candidate",1976,"Berkley / G. P. Putnam's Sons","Hardcover","US","0399116974","First hardcover, cover by Vincent Di Fate."],
  ["Children of Dune","first-paperback",1977,"Berkley Medallion","Mass market paperback","US","0425033104","First paperback, February 1977."],
  ["The Dosadi Experiment","original-candidate",1977,"Berkley / G. P. Putnam's Sons","Hardcover","US",null,"First hardcover."],
  ["The Dosadi Experiment","first-paperback",1978,"Berkley Books","Mass market paperback","US","0425038343","First paperback."],
  ["The Jesus Incident","first-paperback",1980,"Berkley Books","Mass market paperback","US","0425045048","First paperback, April 1980."],
  ["God Emperor of Dune","first-paperback",1982,"Berkley Books","Trade paperback","US","0425053121","First paperback is the Berkley trade edition; mass market followed in 1983."],
  ["The White Plague","first-paperback",1983,"Berkley Books","Mass market paperback","US","0425065553","First paperback."],
  ["The Priests of Psi","first-paperback",1981,"Futura / Orbit","Mass market paperback","UK","0708880789","First paperback traced, UK; no US paperback traced."],
  ["The Lazarus Effect","first-paperback",1984,"Berkley Books","Mass market paperback","US","0425071294","First paperback, August 1984."],
  ["Heretics of Dune","first-paperback",1985,"Berkley Books","Trade paperback","US","0425076695","First paperback is the Berkley trade edition, March 1985. Hardcover shown is the Gollancz first, preceding Putnam."],
  ["Chapterhouse: Dune","first-paperback",1986,"New English Library","Mass market paperback","UK","0450058867","First paperback, UK NEL, March 1986, before the Berkley trade. Hardcover shown is the Gollancz first."],
  ["Man of Two Worlds","first-paperback",1987,"Ace Books","Mass market paperback","US","0441518575","First paperback."],
  ["The Ascension Factor","first-paperback",1989,"Ace Books","Mass market paperback","US","0441031277","First paperback."],
  ["The Collected Stories of Frank Herbert","first-paperback",2016,"Tor Books","Trade paperback","US","0765336979","First paperback, trade."],
  ["The Eyes of Heisenberg","first-hardcover",1975,"New English Library","Hardcover","UK","0450023613","First hardcover, UK."],
  ["The Santaroga Barrier","first-hardcover",1970,"Rapp & Whiting","Hardcover","UK","0853911592","First hardcover, UK."],
  ["Eye","first-hardcover",1986,"Victor Gollancz","Hardcover","UK","057503906X","First hardcover, UK, jacket by Jim Burns."],
  ["The Green Brain","first-hardcover",1981,"Gregg Press","Hardcover","US","0839826672","First hardcover, Gregg Press library edition, plain boards, no jacket."],
  ["The Worlds of Frank Herbert","first-hardcover",1980,"Gregg Press","Hardcover","US","0839826494","First hardcover, Gregg Press library edition, plain boards, no jacket. Paperback shown is the UK NEL first."],
  ["Destination: Void","first-hardcover",1981,"Gregg Press","Hardcover","US","0839825501","First hardcover, Gregg Press library edition; cover image not yet traced."],
  ["The Book of Frank Herbert","first-hardcover",1997,"Amereon House","Hardcover","US","0848821017","First hardcover, library edition; cover image not yet traced."],
  ["The Best of Frank Herbert","first-paperback",1976,"Sphere Books","Mass market paperback","UK",null,"No complete paperback ever issued; Sphere split it into two volumes, January 1976 (ISBN 0722145233 and 0722145284), so no single first-paperback cover is shown."]];
 for(const [t,role,year,publisher,format,country,isbn,printingNote] of fEd)
  patch("Frank Herbert",t,role,{year,publisher,format,country,isbn,source:fsrc,printingNote});
 data["Frank Herbert"].sort((a,b)=>a[0]-b[0]);
}

// Michael Crichton reference-standard pass: profile, descriptions, genres, edition records.
{
 const author="Michael Crichton", id=t=>author+"::"+t;
 authorProfiles[author]={"years": "1942\u20132008", "location": "Chicago, Illinois, USA", "bio": "Born October 23, 1942, in Chicago and raised in Roslyn, New York, Michael Crichton graduated summa cum laude from Harvard, then Harvard Medical School, supporting himself by writing paperback thrillers as John Lange and Jeffery Hudson \u2014 A Case of Need (1968) won the Edgar Award. The Andromeda Strain (1969) made him famous while he was still a medical resident. He went on to write The Great Train Robbery, Congo, Jurassic Park, Rising Sun, Disclosure, Timeline, Prey and State of Fear, created ER, and wrote and directed Westworld (1973), the first feature film to use computer-generated imagery. He died November 4, 2008, in Los Angeles; Pirate Latitudes, Micro, Dragon Teeth, Eruption and the John Lange novel A Murder in Hollywood were published posthumously.", "collector": "The eight John Lange novels are the vintage prize: six Signet paperback originals (Odds On P3068, Scratch One P3238, Easy Go T3571, Zero Cool T3746, Drug of Choice T4116, Grave Descend T4214) plus the World hardcover of The Venom Business and Knopf's Binary. Easy Go was retitled The Last Tomb and Drug of Choice became Overkill; Hard Case Crime reprints are not firsts. Knopf firsts from The Andromeda Strain onward carry Paul Bacon jackets, then Chip Kidd from Jurassic Park; signed Franklin Library editions preceded the Knopf trade editions of Jurassic Park, Disclosure and Airframe. Ballantine International paperbacks preceded the US domestic paperbacks through the 1990s, and movie tie-ins share ISBNs with first printings \u2014 check banners and prices, not just numbers.", "links": [["Official site \u2014 works", "https://michaelcrichton.com/works/"], ["Official site \u2014 biography", "https://michaelcrichton.com/biography/"], ["Encyclopedia of Science Fiction", "https://sf-encyclopedia.com/entry/crichton_michael"], ["Bibliography", "https://en.wikipedia.org/wiki/Michael_Crichton_bibliography"]]};
 {const b=data[author].find(b=>b[1]==="Dealing");b[0]=1971;const w=works.find(w=>w.id===id("Dealing"));if(w)w.year=1971;data[author].sort((a,b)=>a[0]-b[0]);}
 bookDescriptions[id("A Case of Need")]="A Boston pathologist investigates a colleague accused of performing a fatal illegal abortion. As Jeffery Hudson; won the Edgar Award for Best Novel.";additionalGenreTags[id("A Case of Need")]={"Mystery": [], "Science Thriller": ["Medical"]};
 bookDescriptions[id("A Murder in Hollywood")]="Posthumous John Lange novel: a murder mystery set in the world of old Hollywood.";additionalGenreTags[id("A Murder in Hollywood")]={"Crime": [], "Mystery": []};
 bookDescriptions[id("Airframe")]="An investigator probes a deadly in-flight incident aboard a new airliner as media and corporate pressure mount.";additionalGenreTags[id("Airframe")]={"Thriller": ["Aviation", "Technological"]};
 bookDescriptions[id("Binary")]="A federal agent races to stop a terrorist from detonating a binary nerve-gas weapon in San Diego. As John Lange.";additionalGenreTags[id("Binary")]={"Science Thriller": ["Technological"], "Thriller": []};
 bookDescriptions[id("Congo")]="An expedition races a rival consortium to a lost city in the Congo, guarded by intelligent killer gorillas.";additionalGenreTags[id("Congo")]={"Adventure": ["Lost Worlds"], "Science Thriller": []};
 bookDescriptions[id("Dealing")]="A Harvard student deals marijuana on campus as a business venture. Written with Douglas Crichton under the name Michael Douglas.";additionalGenreTags[id("Dealing")]={"Fiction": []};
 bookDescriptions[id("Disclosure")]="A tech executive accused of sexual harassment by his new boss fights back, uncovering a corporate conspiracy.";additionalGenreTags[id("Disclosure")]={"Science Thriller": ["Technological"], "Thriller": []};
 bookDescriptions[id("Dragon Teeth")]="Posthumous: a Yale student joins the 1876 Bone Wars fossil hunt in the American West.";additionalGenreTags[id("Dragon Teeth")]={"Adventure": [], "Historical": []};
 bookDescriptions[id("Drug of Choice")]="A reporter investigates a pharmaceutical company whose new drug promises pleasure without consequences \u2014 at a price. As John Lange; retitled Overkill.";additionalGenreTags[id("Drug of Choice")]={"Science Thriller": ["Medical"], "Thriller": []};
 bookDescriptions[id("Easy Go")]="An Egyptologist and a band of adventurers plot to loot a pharaoh's tomb. As John Lange; retitled The Last Tomb.";additionalGenreTags[id("Easy Go")]={"Adventure": [], "Thriller": []};
 bookDescriptions[id("Eaters of the Dead")]="An Arab diplomat joins Norse warriors defending a village against a terror out of Beowulf. Retitled The 13th Warrior for the film.";additionalGenreTags[id("Eaters of the Dead")]={"Adventure": [], "Historical": []};
 bookDescriptions[id("Electronic Life")]="Nonfiction: a beginner's guide to personal computers and what they would do to everyday life.";additionalGenreTags[id("Electronic Life")]={"Nonfiction": ["Technology"]};
 bookDescriptions[id("Eruption")]="Posthumous, completed by James Patterson: a volcanic eruption threatens Hawaii while a military secret buried in the mountain risks a worse catastrophe.";additionalGenreTags[id("Eruption")]={"Disaster Thriller": [], "Thriller": []};
 bookDescriptions[id("Five Patients")]="Nonfiction: five case histories from Massachusetts General Hospital examine how American medicine actually worked in 1970.";additionalGenreTags[id("Five Patients")]={"Nonfiction": ["Medical"]};
 bookDescriptions[id("Grave Descend")]="A salvage diver is hired to recover a sunken yacht in Jamaica and finds the job is a setup. As John Lange.";additionalGenreTags[id("Grave Descend")]={"Adventure": [], "Thriller": []};
 bookDescriptions[id("Jasper Johns")]="Nonfiction: a monograph on the American pop artist Jasper Johns, written for the Whitney Museum retrospective.";additionalGenreTags[id("Jasper Johns")]={"Biography": [], "Nonfiction": ["Art"]};
 bookDescriptions[id("Jurassic Park")]="A billionaire clones dinosaurs for a theme park; the park's safety systems fail with guests inside.";additionalGenreTags[id("Jurassic Park")]={"Horror": ["Creature Features"], "Science Fiction": ["Genetic Engineering"], "Science Thriller": ["Genetic Engineering"]};
 bookDescriptions[id("Micro")]="Posthumous, completed by Richard Preston: graduate students are shrunk to half an inch and stranded in a Hawaiian rainforest.";additionalGenreTags[id("Micro")]={"Adventure": [], "Science Fiction": ["Speculative Technology"]};
 bookDescriptions[id("Next")]="A mosaic novel about gene patenting, a talking parrot, and a transgenic chimpanzee.";additionalGenreTags[id("Next")]={"Science Fiction": ["Genetic Engineering"], "Science Thriller": []};
 bookDescriptions[id("Odds On")]="A computer-planned hotel robbery in Spain goes wrong when the thieves' machine-calculated odds meet human unpredictability. Crichton's first novel, written as John Lange while at Harvard Medical School.";additionalGenreTags[id("Odds On")]={"Crime": [], "Thriller": []};
 bookDescriptions[id("Pirate Latitudes")]="Posthumous: a 17th-century privateer plots to raid a Spanish treasure galleon in the Caribbean.";additionalGenreTags[id("Pirate Latitudes")]={"Adventure": [], "Historical": []};
 bookDescriptions[id("Prey")]="A swarm of self-replicating nanobots escapes a Nevada lab and learns to hunt.";additionalGenreTags[id("Prey")]={"Science Fiction": ["Speculative Technology"], "Science Thriller": ["Technological"]};
 bookDescriptions[id("Rising Sun")]="A Los Angeles detective and a Japan expert investigate a murder inside a Japanese corporation's headquarters.";additionalGenreTags[id("Rising Sun")]={"Mystery": [], "Thriller": []};
 bookDescriptions[id("Scratch One")]="An American lawyer on the French Riviera is mistaken for a secret agent and hunted by assassins. As John Lange.";additionalGenreTags[id("Scratch One")]={"Spy": [], "Thriller": []};
 bookDescriptions[id("Sphere")]="Scientists on the ocean floor investigate a crashed spacecraft and a perfect metal sphere that seems to grant wishes.";additionalGenreTags[id("Sphere")]={"Science Fiction": [], "Science Thriller": []};
 bookDescriptions[id("State of Fear")]="An environmental group allegedly stages disasters to prove global warming, and a lawyer is pulled into the conspiracy.";additionalGenreTags[id("State of Fear")]={"Science Thriller": [], "Thriller": []};
 bookDescriptions[id("The Andromeda Evolution")]="Related novel by Daniel H. Wilson, authorized by the Crichton estate: the Andromeda organism returns in the Amazon.";additionalGenreTags[id("The Andromeda Evolution")]={"Science Fiction": ["Biological"], "Science Thriller": ["Biological"]};
 bookDescriptions[id("The Andromeda Strain")]="A satellite crashes in Arizona carrying a lethal extraterrestrial microorganism, and a team of scientists races to understand it before it spreads.";additionalGenreTags[id("The Andromeda Strain")]={"Science Fiction": ["Biological"], "Science Thriller": ["Biological", "Medical"]};
 bookDescriptions[id("The Great Train Robbery")]="In Victorian England, master criminal Edward Pierce plans the theft of a fortune in gold from a moving train.";additionalGenreTags[id("The Great Train Robbery")]={"Crime": [], "Historical": []};
 bookDescriptions[id("The Lost World")]="Six years after Jurassic Park, a rescue team travels to the dinosaurs' breeding island.";additionalGenreTags[id("The Lost World")]={"Adventure": ["Lost Worlds"], "Science Fiction": ["Genetic Engineering"]};
 bookDescriptions[id("The Terminal Man")]="A man with a brain implant meant to control his violent seizures becomes more dangerous, not less.";additionalGenreTags[id("The Terminal Man")]={"Science Fiction": ["Speculative Technology"], "Science Thriller": ["Medical", "Technological"]};
 bookDescriptions[id("The Venom Business")]="A smuggler who traffics in venomous snakes is hired for one last dangerous run. As John Lange.";additionalGenreTags[id("The Venom Business")]={"Crime": [], "Thriller": []};
 bookDescriptions[id("Timeline")]="Historians use quantum technology to travel to medieval France and rescue their professor.";additionalGenreTags[id("Timeline")]={"Adventure": [], "Science Fiction": ["Time Travel"]};
 bookDescriptions[id("Travels")]="Memoir: from medical school and Hollywood to shark dives, gorilla treks, and psychic phenomena.";additionalGenreTags[id("Travels")]={"Memoir": [], "Nonfiction": []};
 bookDescriptions[id("Twister")]="Published screenplay: storm chasers race to deploy a tornado-measuring device in Oklahoma.";additionalGenreTags[id("Twister")]={"Disaster Thriller": [], "Screenplay": []};
 bookDescriptions[id("Westworld")]="Published screenplay: at a robot-populated Western resort, the machines begin killing the guests.";additionalGenreTags[id("Westworld")]={"Science Fiction": ["Speculative Technology"], "Screenplay": []};
 bookDescriptions[id("Zero Cool")]="An American radiologist in Spain is caught up in a plot involving a stolen artifact and hired killers. As John Lange.";additionalGenreTags[id("Zero Cool")]={"Thriller": []};
 const patch=(title,role,fields)=>{const workId=id(title);let e=editions.find(e=>e.workId===workId&&e.role===role);if(!e){e={id:workId+"::"+role,workId,role};editions.push(e);}Object.assign(e,fields,{verification:"source-reviewed"});};
 patch("Odds On","original-candidate",{"year": 1966, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "isbn": "P3068", "pages": 215, "source": "https://en.wikipedia.org/wiki/Odds_On", "printingNote": "Paperback original as John Lange; no contemporary hardcover; first hardcover is the Blackstone edition of 2023. Hard Case Crime 2013 is a reprint."});
 patch("Odds On","first-hardcover",{"year": 2023, "publisher": "Blackstone Publishing", "format": "Hardcover", "country": "US", "isbn": "9798200987535", "pages": 300, "source": "https://www.blackstonepublishing.com/products/book-fxy3", "printingNote": "First hardcover edition, Blackstone Publishing, November 21, 2023, issued decades after the 1966 Signet paperback original; new introduction by Sherri Crichton. Uniform jacket design across the John Lange hardcover set; the simultaneous large-print hardcover carries a separate ISBN."});
 patch("Scratch One","original-candidate",{"year": 1967, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "isbn": "P3238", "pages": 192, "source": "https://en.wikipedia.org/wiki/Scratch_One", "printingNote": "Paperback original as John Lange, September 1967; no contemporary hardcover. Bantam Q7884 copies sold as firsts are reprints."});
 patch("Scratch One","first-hardcover",{"year": 2023, "publisher": "Blackstone Publishing", "format": "Hardcover", "country": "US", "isbn": "9798200987580", "pages": 370, "source": "https://www.blackstonepublishing.com/products/book-fxxz", "printingNote": "First hardcover edition, Blackstone Publishing, December 5, 2023, issued decades after the 1967 Signet paperback original; new introduction by Sherri Crichton. Uniform jacket design across the John Lange hardcover set; the simultaneous large-print hardcover carries a separate ISBN."});
 patch("Easy Go","original-candidate",{"year": 1968, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "isbn": "T3571", "pages": 204, "source": "https://en.wikipedia.org/wiki/Easy_Go_(novel)", "printingNote": "Paperback original as John Lange, 60\u00a2; no contemporary hardcover. Retitled The Last Tomb (Bantam Q8076, 1974)."});
 patch("Easy Go","first-hardcover",{"year": 2023, "publisher": "Blackstone Publishing", "format": "Hardcover", "country": "US", "isbn": "9798200987092", "pages": 320, "source": "https://www.blackstonepublishing.com/products/book-fxy0", "printingNote": "First hardcover edition, Blackstone Publishing, August 22, 2023, issued decades after the 1968 Signet paperback original; new introduction by Sherri Crichton. Uniform jacket design across the John Lange hardcover set; the simultaneous large-print hardcover carries a separate ISBN."});
 patch("A Case of Need","original-candidate",{"year": 1968, "publisher": "New American Library / World Publishing Company", "format": "Hardcover", "country": "US", "isbn": null, "pages": 309, "source": "https://en.wikipedia.org/wiki/A_Case_of_Need", "printingNote": "As Jeffery Hudson; $5.95 jacket, pre-ISBN. Hardcover preceded the paperback, contrary to some listings."});
 patch("A Case of Need","first-paperback",{"year": 1969, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "isbn": "0451039246", "pages": 416, "source": "https://openlibrary.org/search?q=A+Case+of+Need+Signet+1969", "printingNote": "First Signet printing, July 1969. Cover not yet traced; images under this ISBN online show later reprints."});
 patch("Zero Cool","original-candidate",{"year": 1969, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "isbn": "T3746", "pages": 192, "source": "https://en.wikipedia.org/wiki/Zero_Cool", "printingNote": "Paperback original as John Lange, 75\u00a2; no contemporary hardcover. Text expanded for later reissues."});
 patch("Zero Cool","first-hardcover",{"year": 2023, "publisher": "Blackstone Publishing", "format": "Hardcover", "country": "US", "isbn": "9798200986996", "pages": 260, "source": "https://www.blackstonepublishing.com/products/book-fxy5", "printingNote": "First hardcover edition, Blackstone Publishing, July 25, 2023, issued decades after the 1969 Signet paperback original; new introduction by Sherri Crichton. Uniform jacket design across the John Lange hardcover set; the simultaneous large-print hardcover carries a separate ISBN."});
 patch("The Andromeda Strain","original-candidate",{"year": 1969, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0394415256", "pages": 295, "source": "https://www.abebooks.com/9780394415257/plp", "printingNote": "First edition stated on copyright page; $5.95 jacket by Paul Bacon, cream quarter-cloth over black boards. Book-club issue lacks flap price and date code."});
 patch("The Andromeda Strain","first-paperback",{"year": 1970, "publisher": "Dell Books", "format": "Mass market paperback", "country": "US", "isbn": "0440001994", "pages": 291, "source": "https://myreadingvintage.com/products/the-andromeda-strain-a-novel-by-michael-crichton-1970-paperback", "printingNote": "First paperback, June 1970, catalog 0199, $1.25, pre-movie design. 1971 Dell is the film tie-in."});
 patch("The Venom Business","original-candidate",{"year": 1969, "publisher": "World Publishing Company", "format": "Hardcover", "country": "US", "isbn": "A3239", "pages": 310, "source": "https://en.wikipedia.org/wiki/The_Venom_Business", "printingNote": "As John Lange; first Lange hardcover, stated first printing May 1969, $5.95, jacket by Ed Jacoby."});
 patch("The Venom Business","first-paperback",{"year": 1970, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "isbn": "0451042387", "pages": 318, "source": "https://openlibrary.org/search?q=The+Venom+Business+Signet+Y4238", "printingNote": "First paperback, catalog Y4238, $1.25. Cover design documented but no verified image traced yet."});
 patch("Drug of Choice","original-candidate",{"year": 1970, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "isbn": "045104116X", "pages": 143, "source": "https://en.wikipedia.org/wiki/Drug_of_Choice", "printingNote": "Paperback original as John Lange, catalog T4116, 75\u00a2, January 1970; no contemporary hardcover. Retitled Overkill (Sphere UK, 1972)."});
 patch("Drug of Choice","first-hardcover",{"year": 2023, "publisher": "Blackstone Publishing", "format": "Hardcover", "country": "US", "isbn": "9798200987405", "pages": 286, "source": "https://www.blackstonepublishing.com/products/book-fxy6", "printingNote": "First hardcover edition, Blackstone Publishing, October 24, 2023, issued decades after the 1970 Signet paperback original; new introduction by Sherri Crichton. Uniform jacket design across the John Lange hardcover set; the simultaneous large-print hardcover carries a separate ISBN."});
 patch("Grave Descend","original-candidate",{"year": 1970, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "isbn": "T4214", "pages": 159, "source": "https://en.wikipedia.org/wiki/Grave_Descend", "printingNote": "Paperback original as John Lange, April 1970, 75\u00a2; no contemporary hardcover."});
 patch("Grave Descend","first-hardcover",{"year": 2023, "publisher": "Blackstone Publishing", "format": "Hardcover", "country": "US", "isbn": "9798200987047", "pages": 226, "source": "https://www.blackstonepublishing.com/products/book-fxy1", "printingNote": "First hardcover edition, Blackstone Publishing, June 27, 2023, issued decades after the 1970 Signet paperback original; new introduction by Sherri Crichton. Uniform jacket design across the John Lange hardcover set; the simultaneous large-print hardcover carries a separate ISBN."});
 patch("Five Patients","original-candidate",{"year": 1970, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0394425081", "pages": 231, "source": "https://www.abebooks.com/9780394425089/plp", "printingNote": "Nonfiction; jacket by Paul Bacon."});
 patch("Five Patients","first-paperback",{"year": 1971, "publisher": "Bantam Books", "format": "Mass market paperback", "country": "US", "isbn": "0553065734", "pages": 209, "source": "https://asylumbookstore.com/products/five-patients-vintage-paperback-by-michael-crichton", "printingNote": "First paperback, $1.25."});
 patch("Dealing","original-candidate",{"year": 1971, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "039442168X", "pages": 222, "source": "https://www.abebooks.com/9780394421685/plp", "printingNote": "With Douglas Crichton, as Michael Douglas; January 1971 (copyright 1970), $5.95."});
 patch("Dealing","first-paperback",{"year": 1972, "publisher": "Bantam Books", "format": "Mass market paperback", "country": "US", "isbn": "Q8979", "pages": 210, "source": "https://www.isfdb.org/cgi-bin/title.cgi?13340", "printingNote": "First paperback, January 1972, $1.25, film stills on back cover. Cover image not yet traced."});
 patch("Binary","original-candidate",{"year": 1972, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0394479874", "pages": 213, "source": "https://www.abebooks.com/9780394479877/plp", "printingNote": "As John Lange; stated first edition, July 1972, $5.95, jacket by Paul Bacon. Heinemann London 1972 is the UK first; Knopf book-club issue also exists."});
 patch("Binary","first-paperback",{"year": 1973, "publisher": "Bantam Books", "format": "Mass market paperback", "country": "US", "isbn": "Q7613", "pages": 172, "source": "https://www.abebooks.com/first-edition/Binary-First-PB-Edition-pseudonym-Michael/31717586766/bd", "printingNote": "First paperback, June 1973, $1.25."});
 patch("The Terminal Man","original-candidate",{"year": 1972, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0394447689", "pages": 247, "source": "https://www.abebooks.com/9780394447685/plp", "printingNote": "$6.95 jacket by Paul Bacon."});
 patch("The Terminal Man","first-paperback",{"year": 1973, "publisher": "Bantam Books", "format": "Mass market paperback", "country": "US", "isbn": "X7545", "pages": 289, "source": "https://www.isfdb.org/wiki/images/2/2d/THTRMNLMNC1973.jpg", "printingNote": "First paperback, April 1973, $1.75, die-cut cover. Same-date Q4926 is the export edition."});
 patch("Westworld","original-candidate",{"year": 1974, "publisher": "Bantam Books", "format": "Mass market paperback", "country": "US", "isbn": "0553084410", "pages": 107, "source": "https://www.abebooks.com/9780553084412/plp", "printingNote": "Published screenplay with photo portfolio; paperback original, March 1974, catalog Q8441, $1.25. Never issued in hardcover."});
 patch("The Great Train Robbery","original-candidate",{"year": 1975, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0394494016", "pages": 266, "source": "https://www.abebooks.com/9780394494016/plp", "printingNote": "Stated first edition, $7.95, jacket by Paul Bacon."});
 patch("The Great Train Robbery","first-paperback",{"year": 1976, "publisher": "Bantam Books", "format": "Mass market paperback", "country": "US", "isbn": "0553024248", "pages": 300, "source": "https://www.abebooks.com/9780553024247/plp", "printingNote": "First paperback, June 1976, $1.95."});
 patch("Eaters of the Dead","original-candidate",{"year": 1976, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0394494008", "pages": 193, "source": "https://en.wikipedia.org/wiki/Eaters_of_the_Dead", "printingNote": "Stated first edition, $6.95, jacket by Paul Bacon. Retitled The 13th Warrior only for the 1999 film tie-in."});
 patch("Eaters of the Dead","first-paperback",{"year": 1977, "publisher": "Bantam Books", "format": "Mass market paperback", "country": "US", "isbn": "0553102370", "pages": 217, "source": "https://www.abebooks.com/9780553102374/plp", "printingNote": "First paperback, April 1977, $1.95, illustrated edition, cover by Ian Miller."});
 patch("Jasper Johns","original-candidate",{"year": 1977, "publisher": "Harry N. Abrams / Whitney Museum", "format": "Hardcover", "country": "US", "isbn": "0810911612", "pages": 248, "source": "https://www.abebooks.com/9780810911615/plp", "printingNote": "Oversize art monograph for the Whitney retrospective; crosshatch jacket. 1994 revised edition is not a first."});
 patch("Jasper Johns","first-paperback",{"year": 1977, "publisher": "Harry N. Abrams / Whitney Museum", "format": "Trade paperback", "country": "US", "isbn": "0874270243", "pages": 248, "source": "https://www.abebooks.com/9780874270246/plp", "printingNote": "Simultaneous oversize softcover issue with French flaps, same crosshatch design."});
 patch("Congo","original-candidate",{"year": 1980, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0394513924", "pages": 348, "source": "https://www.abebooks.com/9780394513922/plp", "printingNote": "$10.95 jacket by Paul Bacon. Franklin Library edition also 1980 is not the trade first."});
 patch("Congo","first-paperback",{"year": 1981, "publisher": "Avon Books", "format": "Mass market paperback", "country": "US", "isbn": "038056176X", "pages": 301, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?238505", "printingNote": "First paperback, October 1981, $2.95, cover by Stanislaw Fernandes."});
 patch("Electronic Life","original-candidate",{"year": 1983, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0394534069", "pages": 209, "source": "https://www.abebooks.com/9780394534064/plp", "printingNote": "Stated first edition, $12.95."});
 patch("Electronic Life","first-paperback",{"year": 1983, "publisher": "Ballantine Books", "format": "Mass market paperback", "country": "US", "isbn": "0345317394", "pages": 266, "source": "https://www.abebooks.com/9780345317398/plp", "printingNote": "First paperback, mass market (not trade), September 1983, $3.95."});
 patch("Sphere","original-candidate",{"year": 1987, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0394561104", "pages": 385, "source": "https://www.abebooks.com/9780394561107/plp", "printingNote": "White/green jacket by Paul Bacon."});
 patch("Sphere","first-paperback",{"year": 1988, "publisher": "Ballantine Books", "format": "Mass market paperback", "country": "US", "isbn": "0345353145", "pages": 371, "source": "https://isfdb.stoecker.eu/images/7/78/BKTG00706.jpg", "printingNote": "First US paperback, August 1988, '3 MONTHS' banner. Ballantine International edition (Feb 1988) preceded it; later printings add Jurassic Park banners."});
 patch("Travels","original-candidate",{"year": 1988, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0394562364", "pages": 377, "source": "https://www.abebooks.com/9780394562364/plp", "printingNote": "Memoir."});
 patch("Travels","first-paperback",{"year": 1989, "publisher": "Ballantine Books", "format": "Mass market paperback", "country": "US", "isbn": "0345359321", "pages": 417, "source": "https://isfdb.stoecker.eu/images/f/f7/TRVLSHTSBN1989.jpg", "printingNote": "First paperback, mass market; later Ballantine trade paperback is not first."});
 patch("Jurassic Park","original-candidate",{"year": 1990, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0394588169", "pages": 400, "source": "https://www.abebooks.com/9780394588166/plp", "printingNote": "First trade edition, Chip Kidd jacket; preceded by the signed Franklin Library edition."});
 patch("Jurassic Park","first-paperback",{"year": 1991, "publisher": "Ballantine Books", "format": "Mass market paperback", "country": "US", "isbn": "0345370775", "pages": 400, "source": "https://isfdb.stoecker.eu/images/4/4a/JRSSCPRKVH1991.jpg", "printingNote": "First US paperback, December 1991. International edition (Sep 1991) preceded it; 1993 printings are movie tie-ins."});
 patch("Rising Sun","original-candidate",{"year": 1992, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0394589424", "pages": 355, "source": "https://www.abebooks.com/9780394589422/plp", "printingNote": "First trade edition; Franklin Library signed edition also exists."});
 patch("Rising Sun","first-paperback",{"year": 1993, "publisher": "Ballantine Books", "format": "Mass market paperback", "country": "US", "isbn": "0345380371", "pages": 399, "source": "https://isfdb.stoecker.eu/images/8/8d/RSNGSNQKTH1993.jpg", "printingNote": "First paperback, January 1993; August 1993 issue is the movie tie-in."});
 patch("Disclosure","original-candidate",{"year": 1994, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0679419454", "pages": 405, "source": "https://www.abebooks.com/9780679419451/plp", "printingNote": "First trade edition, Chip Kidd jacket; preceded by 1993 Franklin Library signed edition."});
 patch("Disclosure","first-paperback",{"year": 1994, "publisher": "Ballantine Books", "format": "Mass market paperback", "country": "US", "isbn": "0345391055", "pages": 497, "source": "https://www.abebooks.com/9780345391053/plp", "printingNote": "First US paperback, black Seattle-skyline design; the Michael Douglas/Demi Moore photo cover is the later movie tie-in."});
 patch("The Lost World","original-candidate",{"year": 1995, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0679419462", "pages": 393, "source": "https://www.abebooks.com/9780679419468/plp", "printingNote": "Chip Kidd jacket without bestseller badge."});
 patch("The Lost World","first-paperback",{"year": 1996, "publisher": "Ballantine Books", "format": "Mass market paperback", "country": "US", "isbn": "034540288X", "pages": 430, "source": "https://isfdb.stoecker.eu/images/3/3c/BKTG00701.jpg", "printingNote": "First US paperback, October 1996; International edition (June 1996) preceded it."});
 patch("Airframe","original-candidate",{"year": 1996, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0679446486", "pages": 351, "source": "https://www.abebooks.com/9780679446488/plp", "printingNote": "First trade edition; preceded by Franklin Library signed edition."});
 patch("Airframe","first-paperback",{"year": 1997, "publisher": "Ballantine Books", "format": "Mass market paperback", "country": "US", "isbn": "0345402871", "pages": 431, "source": "https://isfdb.stoecker.eu/downloads/images-eu.ssl-images-amazon.com/images/I/51MMZIElCFL.jpg", "printingNote": "First US paperback, November 1997; International edition (Jan 1997) preceded it."});
 patch("Twister","original-candidate",{"year": 1996, "publisher": "Ballantine Books", "format": "Trade paperback", "country": "US", "isbn": "0345408330", "pages": 182, "source": "https://www.abebooks.com/9780345408331/plp", "printingNote": "Published screenplay with Anne-Marie Martin; trade paperback original, May 1996. Mass-market issue followed in June. No hardcover."});
 patch("Timeline","original-candidate",{"year": 1999, "publisher": "Alfred A. Knopf", "format": "Hardcover", "country": "US", "isbn": "0679444815", "pages": 464, "source": "https://www.abebooks.com/9780679444811/plp", "printingNote": "Chip Kidd armor jacket."});
 patch("Timeline","first-paperback",{"year": 2000, "publisher": "Ballantine Books", "format": "Mass market paperback", "country": "US", "isbn": "0345417623", "pages": 496, "source": "https://isfdb.stoecker.eu/downloads/images-eu.ssl-images-amazon.com/images/P/0345417623.jpg", "printingNote": "First US paperback, November 2000; International edition (June 2000) preceded it with different art."});
 patch("Prey","original-candidate",{"year": 2002, "publisher": "HarperCollins", "format": "Hardcover", "country": "US", "isbn": "9780066214122", "pages": 384, "source": "https://www.abebooks.com/9780066214122/plp", "printingNote": "First edition, November 2002."});
 patch("Prey","first-paperback",{"year": 2003, "publisher": "Avon Books", "format": "Mass market paperback", "country": "US", "isbn": "9780061015724", "pages": 544, "source": "https://www.abebooks.com/9780061015724/plp", "printingNote": "First paperback, November 2003."});
 patch("State of Fear","original-candidate",{"year": 2004, "publisher": "HarperCollins", "format": "Hardcover", "country": "US", "isbn": "9780066214139", "pages": 624, "source": "https://www.abebooks.com/9780066214139/plp", "printingNote": "White-top jacket with red author name; some online ISBN images show the wrong design."});
 patch("State of Fear","first-paperback",{"year": 2005, "publisher": "Avon Books", "format": "Mass market paperback", "country": "US", "isbn": "9780061015731", "pages": 688, "source": "https://www.abebooks.com/9780061015731/plp", "printingNote": "First paperback, November 2005, $7.99, white-lightning cover with no Next burst; the red Don't miss Crichton's newest bestseller, NEXT burst marks a post-2006 printing."});
 patch("Next","original-candidate",{"year": 2006, "publisher": "HarperCollins", "format": "Hardcover", "country": "US", "isbn": "9780060872984", "pages": 448, "source": "https://www.abebooks.com/9780060872984/plp", "printingNote": "Red monkey/author jacket."});
 patch("Next","first-paperback",{"year": 2007, "publisher": "Harper", "format": "Mass market paperback", "country": "US", "isbn": "9780060873165", "pages": 560, "source": "https://www.abebooks.com/9780060873165/plp", "printingNote": "First paperback, November 2007; simultaneous large-print excluded."});
 patch("Pirate Latitudes","original-candidate",{"year": 2009, "publisher": "Harper", "format": "Hardcover", "country": "US", "isbn": "9780061929373", "pages": 320, "source": "https://www.abebooks.com/9780061929373/plp", "printingNote": "Posthumous; cover by Will Staehle."});
 patch("Pirate Latitudes","first-paperback",{"year": 2010, "publisher": "Harper", "format": "Mass market paperback", "country": "US", "isbn": "9780061929380", "pages": 416, "source": "https://www.abebooks.com/9780061929380/plp", "printingNote": "First US paperback, September 2010; simultaneous 2009 trade issue is the international edition."});
 patch("Micro","original-candidate",{"year": 2011, "publisher": "Harper", "format": "Hardcover", "country": "US", "isbn": "9780060873028", "pages": 448, "source": "https://www.abebooks.com/9780060873028/plp", "printingNote": "Completed by Richard Preston; cover by Will Staehle."});
 patch("Micro","first-paperback",{"year": 2012, "publisher": "Harper", "format": "Mass market paperback", "country": "US", "isbn": "9780060873172", "pages": 560, "source": "https://www.abebooks.com/9780060873172/plp", "printingNote": "First US paperback, September 2012; earlier 2012 issue is the international printing."});
 patch("Dragon Teeth","original-candidate",{"year": 2017, "publisher": "Harper", "format": "Hardcover", "country": "US", "isbn": "9780062473356", "pages": 304, "source": "https://www.abebooks.com/9780062473356/plp", "printingNote": "Posthumous."});
 patch("Dragon Teeth","first-paperback",{"year": 2017, "publisher": "Harper", "format": "Mass market paperback", "country": "US", "isbn": "9780062473363", "pages": 352, "source": "https://www.abebooks.com/9780062473363/plp", "printingNote": "First paperback was mass market, November 2017; trade paperback followed May 2018."});
 patch("The Andromeda Evolution","original-candidate",{"year": 2019, "publisher": "Harper", "format": "Hardcover", "country": "US", "isbn": "9780062473271", "pages": 384, "source": "https://www.abebooks.com/9780062473271/plp", "printingNote": "By Daniel H. Wilson, estate-authorized sequel; not authored by Crichton."});
 patch("The Andromeda Evolution","first-paperback",{"year": 2020, "publisher": "Harper", "format": "Mass market paperback", "country": "US", "isbn": "9780062473349", "pages": 448, "source": "https://www.abebooks.com/9780062473349/plp", "printingNote": "First US paperback, May 2020; April 2020 issue is the international edition."});
 patch("Eruption","original-candidate",{"year": 2024, "publisher": "Little, Brown and Company", "format": "Hardcover", "country": "US", "isbn": "9780316565073", "pages": 432, "source": "https://www.abebooks.com/9780316565073/plp", "printingNote": "Completed by James Patterson."});
 patch("Eruption","first-paperback",{"year": 2025, "publisher": "Little, Brown and Company", "format": "Trade paperback", "country": "US", "isbn": "9781538743157", "pages": 432, "source": "https://www.abebooks.com/9781538743157/plp", "printingNote": "First paperback, trade, July 2025; no US mass-market edition."});
 patch("A Murder in Hollywood","original-candidate",{"year": 2026, "publisher": "Blackstone Publishing", "format": "Hardcover", "country": "US", "isbn": "9798212514309", "pages": 244, "source": "https://www.blackstonepublishing.com/products/book-fxy7?variant=47221360328842", "printingNote": "John Lange novel written 1973, first published May 5, 2026; foreword by Sherri Crichton."});
 patch("A Murder in Hollywood","first-paperback",{"year": 2027, "publisher": "Blackstone Publishing", "format": "Trade paperback", "country": "US", "isbn": "9798236009799", "pages": null, "source": "https://www.blackstonepublishing.com/products/book-fxy7?variant=47221360328842", "printingNote": "Paperback scheduled May 4, 2027; not yet published."});
}

// Robert Byrne reference-standard pass: full bibliography, profile, descriptions, genres, edition records.
{
 const author="Robert Byrne", id=t=>author+"::"+t;
 authorProfiles[author]={"years": "1930–2016", "location": "Dubuque, Iowa, USA", "bio": "Born May 22, 1930, in Dubuque, Iowa, Robert Leo Byrne trained as a civil engineer at the University of Colorado and worked as a reporter and editor for a construction-industry trade magazine before writing full time. He wrote seven novels — the comic Catholic coming-of-age books Memories of a Non-Jewish Childhood and Always a Catholic, and the engineering-disaster thrillers The Tunnel, The Dam, Skyscraper, Mannequin and Thrill (filmed by NBC in 1996) — alongside five 637 quotation collections, anthologies, and the billiards books that made him the best-known pool and carom teacher in English and a Billiard Congress of America Hall of Famer. He died December 6, 2016, in Dubuque.", "collector": "The disaster novels are the vintage prize: The Tunnel (Harcourt, 1977; Dell paperback 1979), The Dam and Skyscraper (Atheneum hardcovers, Berkley and Signet paperbacks) and Mannequin, issued in Britain as Death Train. Always a Catholic is a Pinnacle paperback original whose cover is printed 42-035-8 — the database ISBN 0523411669 is a phantom. Memories of a Non-Jewish Childhood was retitled Once a Catholic in paperback, not to be confused with its sequel. Byrne's Standard Book of Pool and Billiards (1978) reused its paperback ISBN for the 1987 Updated Edition, so check for the banner. The 1,911 and 2,548 Best Things volumes are omnibuses of the 637 collections, not separate works.", "links": [["Author's works bibliography", "http://byrne.org/works.html"], ["Author's novels", "http://www.byrne.org/novels/"], ["Contemporary Authors bibliography", "https://www.encyclopedia.com/arts/culture-magazines/byrne-robert"], ["Billiards Digest obituary", "https://www.billiardsdigest.com/new_news/display_article.php?id=1507"], ["Wikipedia", "https://en.wikipedia.org/wiki/Robert_Byrne_(writer)"]]};
 if(!data[author].some(b=>b[1]==="Writing Rackets")){data[author].push([1969,"Writing Rackets","Nonfiction"]);works.push({id:id("Writing Rackets"),author,title:"Writing Rackets",year:1969,note:"Nonfiction",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Memories of a Non-Jewish Childhood")){data[author].push([1970,"Memories of a Non-Jewish Childhood","Also titled Once a Catholic"]);works.push({id:id("Memories of a Non-Jewish Childhood"),author,title:"Memories of a Non-Jewish Childhood",year:1970,note:"Also titled Once a Catholic",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="McGoorty: The Story of a Billiard Bum")){data[author].push([1972,"McGoorty: The Story of a Billiard Bum","Nonfiction; biography"]);works.push({id:id("McGoorty: The Story of a Billiard Bum"),author,title:"McGoorty: The Story of a Billiard Bum",year:1972,note:"Nonfiction; biography",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Mrs. Byrne's Dictionary of Unusual, Obscure, and Preposterous Words")){data[author].push([1974,"Mrs. Byrne's Dictionary of Unusual, Obscure, and Preposterous Words","By Josefa Heifetz Byrne; edited by Robert Byrne"]);works.push({id:id("Mrs. Byrne's Dictionary of Unusual, Obscure, and Preposterous Words"),author,title:"Mrs. Byrne's Dictionary of Unusual, Obscure, and Preposterous Words",year:1974,note:"By Josefa Heifetz Byrne; edited by Robert Byrne",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="The Tunnel")){data[author].push([1977,"The Tunnel",""]);works.push({id:id("The Tunnel"),author,title:"The Tunnel",year:1977,note:"",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Byrne's Standard Book of Pool and Billiards")){data[author].push([1978,"Byrne's Standard Book of Pool and Billiards","Nonfiction"]);works.push({id:id("Byrne's Standard Book of Pool and Billiards"),author,title:"Byrne's Standard Book of Pool and Billiards",year:1978,note:"Nonfiction",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="The Dam")){data[author].push([1981,"The Dam",""]);works.push({id:id("The Dam"),author,title:"The Dam",year:1981,note:"",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Always a Catholic")){data[author].push([1981,"Always a Catholic",""]);works.push({id:id("Always a Catholic"),author,title:"Always a Catholic",year:1981,note:"",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Byrne's Treasury of Trick Shots in Pool and Billiards")){data[author].push([1982,"Byrne's Treasury of Trick Shots in Pool and Billiards","Nonfiction"]);works.push({id:id("Byrne's Treasury of Trick Shots in Pool and Billiards"),author,title:"Byrne's Treasury of Trick Shots in Pool and Billiards",year:1982,note:"Nonfiction",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="The 637 Best Things Anybody Ever Said")){data[author].push([1982,"The 637 Best Things Anybody Ever Said","Nonfiction; quotations"]);works.push({id:id("The 637 Best Things Anybody Ever Said"),author,title:"The 637 Best Things Anybody Ever Said",year:1982,note:"Nonfiction; quotations",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Cat Scan")){data[author].push([1983,"Cat Scan","Anthology, with Teressa Skelton"]);works.push({id:id("Cat Scan"),author,title:"Cat Scan",year:1983,note:"Anthology, with Teressa Skelton",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Skyscraper")){data[author].push([1984,"Skyscraper",""]);works.push({id:id("Skyscraper"),author,title:"Skyscraper",year:1984,note:"",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="The Other 637 Best Things Anybody Ever Said")){data[author].push([1984,"The Other 637 Best Things Anybody Ever Said","Nonfiction; quotations"]);works.push({id:id("The Other 637 Best Things Anybody Ever Said"),author,title:"The Other 637 Best Things Anybody Ever Said",year:1984,note:"Nonfiction; quotations",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="The Third 637 Best Things Anybody Ever Said")){data[author].push([1986,"The Third 637 Best Things Anybody Ever Said","Nonfiction; quotations"]);works.push({id:id("The Third 637 Best Things Anybody Ever Said"),author,title:"The Third 637 Best Things Anybody Ever Said",year:1986,note:"Nonfiction; quotations",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Mannequin")){data[author].push([1988,"Mannequin","Also titled Death Train"]);works.push({id:id("Mannequin"),author,title:"Mannequin",year:1988,note:"Also titled Death Train",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Every Day Is Father's Day")){data[author].push([1989,"Every Day Is Father's Day","Anthology, with Teressa Skelton"]);works.push({id:id("Every Day Is Father's Day"),author,title:"Every Day Is Father's Day",year:1989,note:"Anthology, with Teressa Skelton",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="The Fourth 637 Best Things Anybody Ever Said")){data[author].push([1990,"The Fourth 637 Best Things Anybody Ever Said","Nonfiction; quotations"]);works.push({id:id("The Fourth 637 Best Things Anybody Ever Said"),author,title:"The Fourth 637 Best Things Anybody Ever Said",year:1990,note:"Nonfiction; quotations",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Byrne's Advanced Technique in Pool and Billiards")){data[author].push([1990,"Byrne's Advanced Technique in Pool and Billiards","Nonfiction"]);works.push({id:id("Byrne's Advanced Technique in Pool and Billiards"),author,title:"Byrne's Advanced Technique in Pool and Billiards",year:1990,note:"Nonfiction",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="The Fifth 637 Best Things Anybody Ever Said")){data[author].push([1993,"The Fifth 637 Best Things Anybody Ever Said","Nonfiction; quotations"]);works.push({id:id("The Fifth 637 Best Things Anybody Ever Said"),author,title:"The Fifth 637 Best Things Anybody Ever Said",year:1993,note:"Nonfiction; quotations",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Thrill")){data[author].push([1995,"Thrill",""]);works.push({id:id("Thrill"),author,title:"Thrill",year:1995,note:"",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Byrne's Book of Great Pool Stories")){data[author].push([1995,"Byrne's Book of Great Pool Stories","Anthology, edited by Byrne"]);works.push({id:id("Byrne's Book of Great Pool Stories"),author,title:"Byrne's Book of Great Pool Stories",year:1995,note:"Anthology, edited by Byrne",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Byrne's Wonderful World of Pool and Billiards")){data[author].push([1996,"Byrne's Wonderful World of Pool and Billiards","Nonfiction"]);works.push({id:id("Byrne's Wonderful World of Pool and Billiards"),author,title:"Byrne's Wonderful World of Pool and Billiards",year:1996,note:"Nonfiction",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Byrne's New Standard Book of Pool and Billiards")){data[author].push([1998,"Byrne's New Standard Book of Pool and Billiards","Nonfiction"]);works.push({id:id("Byrne's New Standard Book of Pool and Billiards"),author,title:"Byrne's New Standard Book of Pool and Billiards",year:1998,note:"Nonfiction",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Byrne's Complete Book of Pool Shots")){data[author].push([2003,"Byrne's Complete Book of Pool Shots","Nonfiction"]);works.push({id:id("Byrne's Complete Book of Pool Shots"),author,title:"Byrne's Complete Book of Pool Shots",year:2003,note:"Nonfiction",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="Behold My Shorts")){data[author].push([2009,"Behold My Shorts","Essays"]);works.push({id:id("Behold My Shorts"),author,title:"Behold My Shorts",year:2009,note:"Essays",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 if(!data[author].some(b=>b[1]==="The 2,548 Wittiest Things Anybody Ever Said")){data[author].push([2012,"The 2,548 Wittiest Things Anybody Ever Said","Nonfiction; quotations"]);works.push({id:id("The 2,548 Wittiest Things Anybody Ever Said"),author,title:"The 2,548 Wittiest Things Anybody Ever Said",year:2012,note:"Nonfiction; quotations",verification:"source-reviewed",sources:["http://byrne.org/works.html"]});}
 data[author].sort((a,b)=>a[0]-b[0]);
 bookDescriptions[id("Writing Rackets")]="An exposé of the businesses that preyed on aspiring writers — fee-charging agents, vanity presses and correspondence schools such as the Famous Writers School, which Byrne tested himself under invented names.";additionalGenreTags[id("Writing Rackets")]={"Nonfiction": ["Writing", "Consumer Fraud"]};
 bookDescriptions[id("Memories of a Non-Jewish Childhood")]="A comic, semi-autobiographical novel of a Catholic boyhood in Dubuque, Iowa — parochial school, adolescent preoccupations and raucous views of religion. Byrne's first and best-known novel.";additionalGenreTags[id("Memories of a Non-Jewish Childhood")]={"General Fiction": [], "Coming-of-Age": [], "Humor": []};
 bookDescriptions[id("McGoorty: The Story of a Billiard Bum")]="The racy life of Danny McGoorty, a champion cue artist of the era when pool rooms were dens of hustlers and scam artists, told by Byrne from McGoorty's own account.";additionalGenreTags[id("McGoorty: The Story of a Billiard Bum")]={"Nonfiction": ["Biography", "Billiards"]};
 bookDescriptions[id("Mrs. Byrne's Dictionary of Unusual, Obscure, and Preposterous Words")]="Some 6,000 real but obscure English words gathered from authoritative dictionaries, bluntly and whimsically defined. Compiled by Josefa Heifetz Byrne; Robert Byrne edited it and wrote the introduction.";additionalGenreTags[id("Mrs. Byrne's Dictionary of Unusual, Obscure, and Preposterous Words")]={"Nonfiction": ["Reference", "Language", "Humor"]};
 bookDescriptions[id("The Tunnel")]="An American tunnel engineer leads a British team building a Channel Tunnel while an Irish terrorist mines the nearly finished bore and blackmails London for the release of Irish prisoners.";additionalGenreTags[id("The Tunnel")]={"Thriller": [], "Disaster Thriller": ["Technological"]};
 bookDescriptions[id("Byrne's Standard Book of Pool and Billiards")]="A complete illustrated guide to all cue games, from basic to advanced play, with over 350 illustrations — the book that made Byrne the best-known billiards teacher in English.";additionalGenreTags[id("Byrne's Standard Book of Pool and Billiards")]={"Nonfiction": ["Billiards", "Instruction"]};
 bookDescriptions[id("The Dam")]="A young engineer's calculations suggest California's huge Sierra Canyon Dam is about to fail, but his seniors dismiss the warning. A technological disaster thriller about professional pride versus impending catastrophe.";additionalGenreTags[id("The Dam")]={"Disaster Thriller": ["Technological"], "Thriller": []};
 bookDescriptions[id("Always a Catholic")]="Sequel to Memories of a Non-Jewish Childhood, following further adolescent adventures growing up Catholic in Iowa. Comic, autobiographical-flavoured coming-of-age fiction.";additionalGenreTags[id("Always a Catholic")]={"General Fiction": [], "Coming-of-Age": [], "Humor": []};
 bookDescriptions[id("Byrne's Treasury of Trick Shots in Pool and Billiards")]="Illustrated guide to nearly 350 trick, skill and novelty shots in pool and billiards, with diagrams, setups and the history of each shot.";additionalGenreTags[id("Byrne's Treasury of Trick Shots in Pool and Billiards")]={"Nonfiction": ["Billiards", "Instruction"]};
 bookDescriptions[id("The 637 Best Things Anybody Ever Said")]="Byrne's first numbered quotation collection: 637 sharp, mostly funny sayings on love, politics, death, sex and stupidity, many illuminated by antique etchings and line cuts.";additionalGenreTags[id("The 637 Best Things Anybody Ever Said")]={"Nonfiction": ["Quotations", "Humor"]};
 bookDescriptions[id("Cat Scan")]="Anthology compiled by Robert Byrne with Teressa Skelton, gathering poems, quotations, anecdotes and lore about cats across three thousand years.";additionalGenreTags[id("Cat Scan")]={"Nonfiction": ["Anthology", "Animals", "Humor"]};
 bookDescriptions[id("Skyscraper")]="An engineer finds the 66-story Zalian Building in Manhattan flawed throughout and in danger of collapsing, while others move to suppress the facts.";additionalGenreTags[id("Skyscraper")]={"Disaster Thriller": ["Technological"], "Thriller": []};
 bookDescriptions[id("The Other 637 Best Things Anybody Ever Said")]="Second 637 collection — a fresh set of witty, trenchant quotations, again illuminated with antique etchings and line cuts.";additionalGenreTags[id("The Other 637 Best Things Anybody Ever Said")]={"Nonfiction": ["Quotations", "Humor"]};
 bookDescriptions[id("The Third 637 Best Things Anybody Ever Said")]="Byrne's third pocketful of 637 quotations, chosen for wit rather than solemnity and decorated with old line cuts.";additionalGenreTags[id("The Third 637 Best Things Anybody Ever Said")]={"Nonfiction": ["Quotations", "Humor"]};
 bookDescriptions[id("Mannequin")]="A paralysing nerve gas codenamed Mannequin is shipped west by high-speed freight toward Oakland, leaking as saboteurs work the line, while the dead engineer's ex-wife races the runaway train.";additionalGenreTags[id("Mannequin")]={"Thriller": [], "Disaster Thriller": ["Technological"]};
 bookDescriptions[id("Every Day Is Father's Day")]="Byrne and Teressa Skelton gather tributes, quips, essays, poems and photographs celebrating fathers, from classical writers to modern humorists.";additionalGenreTags[id("Every Day Is Father's Day")]={"Nonfiction": ["Anthology", "Quotations", "Humor"]};
 bookDescriptions[id("The Fourth 637 Best Things Anybody Ever Said")]="A fourth helping of 637 quotations, many given heightened piquancy by nineteenth-century line cuts.";additionalGenreTags[id("The Fourth 637 Best Things Anybody Ever Said")]={"Nonfiction": ["Quotations", "Humor"]};
 bookDescriptions[id("Byrne's Advanced Technique in Pool and Billiards")]="The companion to Byrne's Standard Book, aimed at experienced players, with clear explanations and some 200 diagrams covering advanced pool and billiards technique shot by shot.";additionalGenreTags[id("Byrne's Advanced Technique in Pool and Billiards")]={"Nonfiction": ["Billiards", "Instruction"]};
 bookDescriptions[id("The Fifth 637 Best Things Anybody Ever Said")]="The fifth and final 637, presented with a special bonus quote, closing the series with the same mix of the famous, the obscure and the purely funny.";additionalGenreTags[id("The Fifth 637 Best Things Anybody Ever Said")]={"Nonfiction": ["Quotations", "Humor"]};
 bookDescriptions[id("Thrill")]="A teenager is killed on Thrill, the fierce old roller coaster at Wildcat Mountain Amusement Park north of San Francisco, and sabotage turns the engineer's safety tests and the reopening into a disaster.";additionalGenreTags[id("Thrill")]={"Thriller": [], "Disaster Thriller": []};
 bookDescriptions[id("Byrne's Book of Great Pool Stories")]="Anthology, edited and introduced by Byrne, of thirty-one short stories about pool, billiards and snooker spanning some 150 years, from Pushkin and Tolstoy to Walter Tevis and Andrew Vachss.";additionalGenreTags[id("Byrne's Book of Great Pool Stories")]={"Anthology": ["Short Stories"], "Nonfiction": ["Billiards"]};
 bookDescriptions[id("Byrne's Wonderful World of Pool and Billiards")]="A miscellany of instruction, strategy, anecdotes and player profiles, largely drawn from Byrne's Billiards Digest features, with diagrams and photographs.";additionalGenreTags[id("Byrne's Wonderful World of Pool and Billiards")]={"Nonfiction": ["Billiards", "Instruction", "Humor"]};
 bookDescriptions[id("Byrne's New Standard Book of Pool and Billiards")]="Thoroughly updated and expanded edition of Byrne's 1978 Standard Book, adding four new chapters on eight- and nine-ball strategy, trick shots and billiard memorabilia.";additionalGenreTags[id("Byrne's New Standard Book of Pool and Billiards")]={"Nonfiction": ["Billiards", "Instruction"]};
 bookDescriptions[id("Byrne's Complete Book of Pool Shots")]="Shot-by-shot instructional compendium of 350 diagrammed moves, from tickys and double-kisses to jump shots and diamond systems.";additionalGenreTags[id("Byrne's Complete Book of Pool Shots")]={"Nonfiction": ["Billiards", "Instruction"]};
 bookDescriptions[id("Behold My Shorts")]="Ninety-three humorous columns and essays selected from a decade of Byrne's monthly Telegraph Herald newspaper column, plus excerpts from his magazine pieces and novels.";additionalGenreTags[id("Behold My Shorts")]={"Nonfiction": ["Humor", "Essays"]};
 bookDescriptions[id("The 2,548 Wittiest Things Anybody Ever Said")]="An all-new, thematically arranged collection of 2,548 witty quotations, from Gracie Allen to Frank Zappa, with source, author and subject indexes. Not a reissue of the earlier Best Things omnibus.";additionalGenreTags[id("The 2,548 Wittiest Things Anybody Ever Said")]={"Nonfiction": ["Quotations", "Humor"]};
 const patch=(title,role,fields)=>{const workId=id(title);let e=editions.find(e=>e.workId===workId&&e.role===role);if(!e){e={id:workId+"::"+role,workId,role};editions.push(e);}Object.assign(e,fields,{verification:"source-reviewed"});};
 patch("Writing Rackets","original-candidate",{"year": 1969, "publisher": "Lyle Stuart", "format": "Hardcover", "country": "US", "isbn": "0818400951", "pages": 144, "source": "https://www.abebooks.com/9780818400957/Writing-Rackets-Byrne-Robert-L-0818400951/plp", "printingNote": "First edition; some records date it January 1970, copyright and Byrne's bibliography say 1969. No paperback edition traced."});
 patch("Memories of a Non-Jewish Childhood","original-candidate",{"year": 1970, "publisher": "Lyle Stuart", "format": "Hardcover", "country": "US", "isbn": "0818401125", "pages": 192, "source": "https://www.kirkusreviews.com/book-reviews/a/robert-byrne-2/memories-of-a-non-jewish-childhood/", "printingNote": "First edition, January 1970; records saying 1971 are later printings."});
 patch("Memories of a Non-Jewish Childhood","first-paperback",{"year": 1972, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "isbn": "0451049225", "pages": 175, "source": "https://www.abebooks.com/9780451049223/Memories-Non-Jewish-Childhood-Byrne-Robert-0451049225/plp", "printingNote": "First paperback, Signet Q4922, 95¢, February 1972. Retitled Once a Catholic (Pinnacle, June 1981, ISBN 0523411650)."});
 patch("McGoorty: The Story of a Billiard Bum","original-candidate",{"year": 1972, "publisher": "Lyle Stuart", "format": "Hardcover", "country": "US", "isbn": "0818400560", "pages": 229, "source": "https://www.kirkusreviews.com/book-reviews/a/robert-byrne-3/mcgoorty-the-story-of-a-billiard-bum/", "printingNote": "First edition, March 1972."});
 patch("McGoorty: The Story of a Billiard Bum","first-paperback",{"year": 1984, "publisher": "Citadel Press", "format": "Trade paperback", "country": "US", "isbn": "0806509252", "pages": 229, "source": "https://www.abebooks.co.uk/9780806509259/McGoorty-Billiard-Hustlers-Life-Danny-0806509252/plp", "printingNote": "First paperback, retitled McGoorty: A Billiard Hustler's Life; Wikipedia wrongly calls this issue a hardcover. Later retitled A Pool Room Hustler (Broadway, 2004)."});
 patch("Mrs. Byrne's Dictionary of Unusual, Obscure, and Preposterous Words","original-candidate",{"year": 1974, "publisher": "University Books", "format": "Hardcover", "country": "US", "isbn": "0821602039", "pages": 242, "source": "https://www.abebooks.com/products/isbn/9780821602034", "printingNote": "First edition; joint Citadel/University Books issue, jacket spine reads University Books. Jacket shown is the original design (photographed copy is a sixth printing)."});
 patch("Mrs. Byrne's Dictionary of Unusual, Obscure, and Preposterous Words","first-paperback",{"year": 1976, "publisher": "Citadel Press", "format": "Trade paperback", "country": "US", "isbn": "0806504986", "pages": 242, "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32507765055", "printingNote": "First paperbound printing, 1976; ISBN reused from the joint hardcover issue. Byrne's site dates the book from this paperback."});
 patch("The Tunnel","original-candidate",{"year": 1977, "publisher": "Harcourt Brace Jovanovich", "format": "Hardcover", "country": "US", "isbn": "0151913854", "pages": 214, "source": "https://www.isfdb.org/cgi-bin/title.cgi?1254534", "printingNote": "First edition, June 1977, jacket by John Sposato; jacket shown from a first-printing seller photo (AbeBooks inv. 31672290532); same Sposato jacket as the second printing. UK hardcover Michael Joseph, September 1977."});
 patch("The Tunnel","first-paperback",{"year": 1979, "publisher": "Dell", "format": "Mass market paperback", "country": "US", "isbn": "0440186099", "pages": 254, "source": "https://www.abebooks.com/9780440186090/Tunnel-Robert-Byrne-0440186099/plp", "printingNote": "First Dell printing, February 1979, $1.95; listings dating it 1977 use the copyright year. A UK Sphere paperback also appeared in 1979, month unverified."});
 patch("Byrne's Standard Book of Pool and Billiards","original-candidate",{"year": 1978, "publisher": "Harcourt Brace Jovanovich", "format": "Hardcover", "country": "US", "isbn": "0151152233", "pages": 332, "source": "https://openlibrary.org/books/OL4741874M/Byrne's_standard_book_of_pool_and_billiards", "printingNote": "First edition, October 1978. Wikipedia assigns the paperback ISBN to this hardcover; the hardcover ISBN is 0151152233."});
 patch("Byrne's Standard Book of Pool and Billiards","first-paperback",{"year": 1981, "publisher": "Harvest / Harcourt Brace Jovanovich", "format": "Trade paperback", "country": "US", "isbn": "0156149729", "pages": 332, "source": "https://openlibrary.org/books/OL4110594M/Byrne%27s_Standard_book_of_pool_and_billiards", "printingNote": "First paperback, Harvest/HBJ, September 1981. The same ISBN was reused for the 1987 Updated Edition, whose cover is what ISBN-keyed images show; the 1981 cover remains untraced."});
 patch("The Dam","original-candidate",{"year": 1981, "publisher": "Atheneum", "format": "Hardcover", "country": "US", "isbn": "0689111231", "pages": 302, "source": "https://www.abebooks.com/9780689111235/Dam-Byrne-Robert-0689111231/plp", "printingNote": "First edition, March 1981. Wikipedia attaches the Berkley paperback ISBN to this hardcover."});
 patch("The Dam","first-paperback",{"year": 1982, "publisher": "Berkley", "format": "Mass market paperback", "country": "US", "isbn": "0425053857", "pages": null, "source": "https://openlibrary.org/books/OL7501436M/The_Dam", "printingNote": "First paperback, July 1982, same artwork as the hardcover."});
 patch("Always a Catholic","original-candidate",{"year": 1981, "publisher": "Pinnacle Books", "format": "Mass market paperback", "country": "US", "isbn": "0523420358", "pages": 179, "source": "https://openlibrary.org/books/OL24515302M/Always_a_Catholic", "printingNote": "Paperback original, September 1981, $2.50, cover by John Solie; no hardcover. The cover is printed 42-035-8; ISBN 0523411669 in databases is a phantom pre-publication number."});
 patch("Byrne's Treasury of Trick Shots in Pool and Billiards","original-candidate",{"year": 1982, "publisher": "Harcourt Brace Jovanovich", "format": "Hardcover", "country": "US", "isbn": "0151152241", "pages": 293, "source": "https://www.abebooks.com/products/isbn/9780151152247", "printingNote": "First edition, September 1982. Wikipedia garbles the format order."});
 patch("Byrne's Treasury of Trick Shots in Pool and Billiards","first-paperback",{"year": 1983, "publisher": "Harvest Books", "format": "Trade paperback", "country": "US", "isbn": "0156149737", "pages": 320, "source": "https://www.biblio.com/book/byrnes-treasury-trick-shots-pool-billiards/d/624134499", "printingNote": "First paperback, November 1983, headed A Harvest Book; later records relabel the imprint Mariner."});
 patch("The 637 Best Things Anybody Ever Said","original-candidate",{"year": 1982, "publisher": "Atheneum", "format": "Hardcover", "country": "US", "isbn": "0689113005", "pages": 166, "source": "https://www.abebooks.com/9780689113000/637-Best-Things-Said-Byrne-0689113005/plp", "printingNote": "First edition, September 1982; some records mislabel Atheneum as Scribner."});
 patch("The 637 Best Things Anybody Ever Said","first-paperback",{"year": 1983, "publisher": "Fawcett Crest", "format": "Mass market paperback", "country": "US", "isbn": "0449203751", "pages": null, "source": "https://www.betterworldbooks.com/product/detail/637-best-things-anybody-ever-said-9780449203750", "printingNote": "First paperback, October 1983, $2.95, catalog 20375-1; the common $5.99 red cover is a later printing."});
 patch("Cat Scan","original-candidate",{"year": 1983, "publisher": "Atheneum", "format": "Hardcover", "country": "US", "isbn": "0689113900", "pages": 195, "source": "https://blackwells.co.uk/bookshop/product/Cat-Scan-by-Robert-Byrne-Teressa-Skelton-Missy-Camp-Dizick/9780689113901", "printingNote": "First edition; records saying Scribner are wrong — the jacket spine reads Atheneum. UK edition as The Quotable Cat (1985) is attested only by Encyclopedia.com."});
 patch("Cat Scan","first-paperback",{"year": 1984, "publisher": "Fawcett Crest", "format": "Mass market paperback", "country": "US", "isbn": "0449206408", "pages": 208, "source": "https://www.abebooks.com/first-edition/CAT-SCAN-Best-Literature-Cats-Byrne/66894285/bd", "printingNote": "First paperback edition, November 1984, $2.95, different artwork from the hardcover."});
 patch("Skyscraper","original-candidate",{"year": 1984, "publisher": "Atheneum", "format": "Hardcover", "country": "US", "isbn": "0689114303", "pages": 274, "source": "https://www.isfdb.org/cgi-bin/title.cgi?1536265", "printingNote": "First edition, 1984, $14.95. Wikipedia attaches the Signet ISBN to this hardcover."});
 patch("Skyscraper","first-paperback",{"year": 1985, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "isbn": "0451135571", "pages": 282, "source": "https://blackwells.co.uk/bookshop/product/Skyscraper-by-Robert-Byrne/9780451135575", "printingNote": "First paperback, May 1985, $3.95, Signet AE3557."});
 patch("The Other 637 Best Things Anybody Ever Said","original-candidate",{"year": 1984, "publisher": "Atheneum", "format": "Hardcover", "country": "US", "isbn": "0689114729", "pages": null, "source": "https://www.abebooks.com/9780689114724/637-Best-Things-Said-Byrne-0689114729/plp", "printingNote": "First edition, November 1984, $10.95; page count reported as both 200 and 256."});
 patch("The Other 637 Best Things Anybody Ever Said","first-paperback",{"year": 1985, "publisher": "Fawcett", "format": "Mass market paperback", "country": "US", "isbn": "0449207625", "pages": null, "source": "https://www.abebooks.com/9780449207628/637-Best-Things-Said-Byrne-0449207625/plp", "printingNote": "First paperback, September 1985, $2.95, catalog 20762-5."});
 patch("The Third 637 Best Things Anybody Ever Said","original-candidate",{"year": 1986, "publisher": "Atheneum", "format": "Hardcover", "country": "US", "isbn": "0689118228", "pages": 190, "source": "https://www.abebooks.com/9780689118227/THIRD-POSSIBLY-BEST-637-THINGS-0689118228/plp", "printingNote": "First edition, September 1986, $10.95; full title The Third—and Possibly the Best—637 Best Things Anybody Ever Said. The first three 637 volumes were compiled as The 1,911 Best Things Anybody Ever Said (Fawcett, 1988), not a separate work."});
 patch("The Third 637 Best Things Anybody Ever Said","first-paperback",{"year": 1987, "publisher": "Fawcett Crest", "format": "Mass market paperback", "country": "US", "isbn": "0449213374", "pages": 194, "source": "https://openlibrary.org/books/OL7566133M/Third_and_Possibly_the_Best_637_Best_Things_Anybody_Ever_Said", "printingNote": "First paperback, August 1987, catalog 21337-4, different design from the hardcover; Byrne's site listing Fawcett 1991 refers to a later printing."});
 patch("Mannequin","original-candidate",{"year": 1988, "publisher": "Atheneum", "format": "Hardcover", "country": "US", "isbn": "0689118368", "pages": 273, "source": "https://www.abebooks.com/9780689118364/Mannequin-Byrne-Robert-0689118368/plp", "printingNote": "First edition, August 1988, $18.95, jacket by Jon Weiman. British and large-print editions titled Death Train (Ulverscroft, 1990)."});
 patch("Mannequin","first-paperback",{"year": 1989, "publisher": "Pinnacle Books", "format": "Mass market paperback", "country": "US", "isbn": "1558173005", "pages": 316, "source": "https://www.abebooks.com/9781558173002/Mannequin-Byrne-Robert-9781558172/plp", "printingNote": "First paperback, late 1989, $3.95; every ISBN-keyed image online is a labelled placeholder, so the cover remains untraced."});
 patch("Every Day Is Father's Day","original-candidate",{"year": 1989, "publisher": "Atheneum", "format": "Hardcover", "country": "US", "isbn": "0689120699", "pages": 177, "source": "https://www.abebooks.com/first-edition/Day-Fathers-Best-Things-Said-Dear/22586125995/bd", "printingNote": "First edition, May 1989; not a paperback original, despite Byrne's other-books page listing only the Crest paperback."});
 patch("Every Day Is Father's Day","first-paperback",{"year": 1990, "publisher": "Crest / Fawcett", "format": "Mass market paperback", "country": "US", "isbn": "0449218228", "pages": null, "source": "https://www.betterworldbooks.com/product/detail/every-day-is-father-s-day-the-best-things-ever-said-about-dear-old-dad-9780449218228", "printingNote": "First paperback, April 1990, $4.95, catalog 21822-8."});
 patch("The Fourth 637 Best Things Anybody Ever Said","original-candidate",{"year": 1990, "publisher": "Atheneum", "format": "Hardcover", "country": "US", "isbn": "0689121008", "pages": 192, "source": "https://www.abebooks.com/9780689121005/Fourth-Far-Recent-637-Best-0689121008/plp", "printingNote": "First edition, September 1990, $12.95; full title The Fourth—and by Far the Most Recent—637 Best Things Anybody Ever Said. The first four 637 volumes were compiled as The 2,548 Best Things Anybody Ever Said (Galahad, 1996), not a separate work."});
 patch("The Fourth 637 Best Things Anybody Ever Said","first-paperback",{"year": 1991, "publisher": "Fawcett Crest", "format": "Mass market paperback", "country": "US", "isbn": "0449219755", "pages": null, "source": "https://www.bestbookcentre.com/books/personality-development-and-self-help/the-fourth-and-by-far-the-most-recent-637-best-things-anybody-ever-said:38957", "printingNote": "First paperback, July 1991, $4.95, catalog 21975-5, yellow cover with red 637; only a watermarked photo traced, and AbeBooks' ISBN image is the hardcover art, so the slot is left empty."});
 patch("Byrne's Advanced Technique in Pool and Billiards","original-candidate",{"year": 1990, "publisher": "Harcourt Brace Jovanovich", "format": "Hardcover", "country": "US", "isbn": "0151152225", "pages": 238, "source": "https://www.betterworldbooks.com/product/detail/byrne-s-advanced-technique-in-pool-and-billiards-9780151152223", "printingNote": "First edition, September 1990, simultaneous with the paperback."});
 patch("Byrne's Advanced Technique in Pool and Billiards","first-paperback",{"year": 1990, "publisher": "Harvest Books", "format": "Trade paperback", "country": "US", "isbn": "0156149710", "pages": 256, "source": "https://www.harpercollins.com/products/byrnes-advanced-technique-in-pool-and-billiards-robert-byrne", "printingNote": "First paperback, simultaneous, September 1990, headed A Harvest Book; Mariner-branded copies are later printings."});
 patch("The Fifth 637 Best Things Anybody Ever Said","original-candidate",{"year": 1993, "publisher": "Fawcett Columbine", "format": "Hardcover", "country": "US", "isbn": "0449907511", "pages": null, "source": "https://iucat.iu.edu/catalog/11684022", "printingNote": "First edition, March 1993; full title The Fifth and Far Finer Than the First Four 637 Best Things Anybody Ever Said."});
 patch("The Fifth 637 Best Things Anybody Ever Said","first-paperback",{"year": 1994, "publisher": "Fawcett Crest", "format": "Mass market paperback", "country": "US", "isbn": "0449223124", "pages": null, "source": "https://openlibrary.org/books/OL24971213M/The_Fifth_and_far_finer_than_the_first_four_637_best_things_anybody_ever_said", "printingNote": "First mass-market edition, 1994, $4.99, catalog 22312-4."});
 patch("Thrill","original-candidate",{"year": 1995, "publisher": "Carroll & Graf", "format": "Hardcover", "country": "US", "isbn": "0786701994", "pages": 193, "source": "https://www.abebooks.com/9780786701995/Thrill-Byrne-Robert-0786701994/plp", "printingNote": "First edition, July 1995, $19.95; adapted as an NBC Monday Night Movie, May 1996. No paperback edition traced; listings reusing the hardcover ISBN are merged metadata."});
 patch("Byrne's Book of Great Pool Stories","original-candidate",{"year": 1995, "publisher": "Harvest Books / Harcourt Brace", "format": "Trade paperback", "country": "US", "isbn": "015600223X", "pages": 302, "source": "https://www.biblio.com/book/byrnes-book-great-pool-stories-byrne/d/931933370", "printingNote": "Trade paperback original, 1995; no hardcover edition."});
 patch("Byrne's Wonderful World of Pool and Billiards","original-candidate",{"year": 1996, "publisher": "Harcourt Brace", "format": "Hardcover", "country": "US", "isbn": "0151001669", "pages": 262, "source": "https://www.abebooks.com/9780151001668/Byrnes-Wonderful-World-Pool-Billiards-0151001669/plp", "printingNote": "First edition, 1996, simultaneous with the paperback."});
 patch("Byrne's Wonderful World of Pool and Billiards","first-paperback",{"year": 1996, "publisher": "Harvest Books / Harcourt Brace", "format": "Trade paperback", "country": "US", "isbn": "0156002221", "pages": 262, "source": "https://www.abebooks.com/9780156002226/Byrnes-Wonderful-World-Pool-Billiards-0156002221/plp", "printingNote": "First paperback, simultaneous, November 1996, headed A Harvest Original."});
 patch("Byrne's New Standard Book of Pool and Billiards","original-candidate",{"year": 1998, "publisher": "Harcourt Brace", "format": "Hardcover", "country": "US", "isbn": "0151003254", "pages": 406, "source": "https://www.harpercollins.com/products/byrnes-new-standard-book-of-pool-and-billiards-robert-byrne", "printingNote": "First edition of the expanded work, July 1998, simultaneous with the paperback."});
 patch("Byrne's New Standard Book of Pool and Billiards","first-paperback",{"year": 1998, "publisher": "Harvest Books / Harcourt Brace", "format": "Trade paperback", "country": "US", "isbn": "0156005549", "pages": 406, "source": "https://www.harpercollins.com/products/byrnes-new-standard-book-of-pool-and-billiards-robert-byrne", "printingNote": "First paperback, simultaneous, July 1998; records calling it edition 2 refer to the Standard Book work, not a reprint."});
 patch("Byrne's Complete Book of Pool Shots","original-candidate",{"year": 2003, "publisher": "Harvest Books / Harcourt", "format": "Trade paperback", "country": "US", "isbn": "0156027216", "pages": 356, "source": "https://www.biblio.com/book/byrnes-complete-book-pool-shots-350/d/461401124", "printingNote": "Trade paperback original, October 2003, subtitled 350 Moves Every Player Should Know; no hardcover edition."});
 patch("Behold My Shorts","original-candidate",{"year": 2009, "publisher": "Telegraph Herald", "format": "Trade paperback", "country": "US", "isbn": "0981980627", "pages": 212, "source": "https://openlibrary.org/show-records/marc_loc_2016/BooksAll.2016.part37.utf8:187611017:725", "printingNote": "First edition, Dubuque, Iowa, 2009, subtitled The Best of Robert Byrne; no hardcover edition."});
 patch("The 2,548 Wittiest Things Anybody Ever Said","original-candidate",{"year": 2012, "publisher": "Touchstone / Simon & Schuster", "format": "Trade paperback", "country": "US", "isbn": "9781451648904", "pages": 653, "source": "https://www.simonandschuster.com/books/The-2-548-Wittiest-Things-Anybody-Ever-Said/Robert-Byrne/9781451648904", "printingNote": "First Touchstone trade paperback edition, May 2012; no hardcover edition."});
 {const e=editions.find(e=>e.workId===id("Memories of a Non-Jewish Childhood")&&e.role==="alternate-title");if(e)Object.assign(e,{title:"Once a Catholic",year:1981,publisher:"Pinnacle Books",format:"Mass market paperback",isbn:"0523411650",country:"US",source:"http://byrne.org/works.html",verification:"source-reviewed"});}
}

// Dan Simmons reference-standard pass (1985–2003 titles): bibliography, profile, descriptions, genres, edition records.
{
 const author="Dan Simmons", id=t=>author+"::"+t;
 data[author]=data[author]||[];
 authorProfiles[author]={"years": "1948–2026", "location": "Peoria, Illinois, USA", "bio": "Born April 4, 1948, in Peoria, Illinois, Dan Simmons taught elementary school in Colorado for nearly two decades while writing fiction at night. His first novel, Song of Kali (1985), won the World Fantasy Award; Carrion Comfort (1989) won the Bram Stoker Award, and Hyperion (1989) won the Hugo and Locus Awards, anchoring the four-volume Hyperion Cantos. He moved freely among horror, science fiction, historical fiction and crime — Summer of Night, Children of the Night, the Joe Kurtz hard-boiled novels, and later historical novels — refusing to stay in one genre. He died February 21, 2026.", "collector": "The early books are the vintage hunt: Bluejay hardcover of Song of Kali (1985) with Tor mass-market paperback (1986); Dark Harvest trade hardcover of Carrion Comfort (1989), not the signed limited state; Doubleday Foundation hardcovers of Hyperion and The Fall of Hyperion, issued simultaneously with trade paperbacks — the Bantam mass markets are later. Phases of Gravity is a Bantam Spectra paperback original; its hardcover is the later UK Headline edition. Several first paperbacks are UK Headline trade editions that beat the US mass markets, and limited editions from Dark Harvest, Lord John Press and Subterranean Press are separate states, not trade firsts. Book-club editions circulate under trade ISBNs — check the jacket price and printing line.", "links": [["Encyclopedia of Science Fiction", "https://sf-encyclopedia.com/entry/simmons_dan"], ["ISFDB bibliography", "https://www.isfdb.org/cgi-bin/ea.cgi?170+None"], ["Wikipedia", "https://en.wikipedia.org/wiki/Dan_Simmons"]]};
 if(!data[author].some(b=>b[1]==="Song of Kali")){data[author].push([1985,"Song of Kali",""]);works.push({id:id("Song of Kali"),author,title:"Song of Kali",year:1985,note:"",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Carrion Comfort")){data[author].push([1989,"Carrion Comfort",""]);works.push({id:id("Carrion Comfort"),author,title:"Carrion Comfort",year:1989,note:"",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Hyperion")){data[author].push([1989,"Hyperion","Hyperion Cantos #1"]);works.push({id:id("Hyperion"),author,title:"Hyperion",year:1989,note:"Hyperion Cantos #1",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Phases of Gravity")){data[author].push([1989,"Phases of Gravity",""]);works.push({id:id("Phases of Gravity"),author,title:"Phases of Gravity",year:1989,note:"",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="The Fall of Hyperion")){data[author].push([1990,"The Fall of Hyperion","Hyperion Cantos #2"]);works.push({id:id("The Fall of Hyperion"),author,title:"The Fall of Hyperion",year:1990,note:"Hyperion Cantos #2",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Prayers to Broken Stones")){data[author].push([1990,"Prayers to Broken Stones","Collection of short fiction"]);works.push({id:id("Prayers to Broken Stones"),author,title:"Prayers to Broken Stones",year:1990,note:"Collection of short fiction",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Entropy's Bed at Midnight")){data[author].push([1990,"Entropy's Bed at Midnight","Chapbook"]);works.push({id:id("Entropy's Bed at Midnight"),author,title:"Entropy's Bed at Midnight",year:1990,note:"Chapbook",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Summer of Night")){data[author].push([1991,"Summer of Night",""]);works.push({id:id("Summer of Night"),author,title:"Summer of Night",year:1991,note:"",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Going After the Rubber Chicken")){data[author].push([1991,"Going After the Rubber Chicken","Nonfiction"]);works.push({id:id("Going After the Rubber Chicken"),author,title:"Going After the Rubber Chicken",year:1991,note:"Nonfiction",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Children of the Night")){data[author].push([1992,"Children of the Night",""]);works.push({id:id("Children of the Night"),author,title:"Children of the Night",year:1992,note:"",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="The Hollow Man")){data[author].push([1992,"The Hollow Man",""]);works.push({id:id("The Hollow Man"),author,title:"The Hollow Man",year:1992,note:"",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Summer Sketches")){data[author].push([1992,"Summer Sketches","Nonfiction"]);works.push({id:id("Summer Sketches"),author,title:"Summer Sketches",year:1992,note:"Nonfiction",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Lovedeath")){data[author].push([1993,"Lovedeath","Collection"]);works.push({id:id("Lovedeath"),author,title:"Lovedeath",year:1993,note:"Collection",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Fires of Eden")){data[author].push([1994,"Fires of Eden",""]);works.push({id:id("Fires of Eden"),author,title:"Fires of Eden",year:1994,note:"",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Endymion")){data[author].push([1996,"Endymion","Hyperion Cantos #3"]);works.push({id:id("Endymion"),author,title:"Endymion",year:1996,note:"Hyperion Cantos #3",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="The Rise of Endymion")){data[author].push([1997,"The Rise of Endymion","Hyperion Cantos #4"]);works.push({id:id("The Rise of Endymion"),author,title:"The Rise of Endymion",year:1997,note:"Hyperion Cantos #4",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="The Crook Factory")){data[author].push([1999,"The Crook Factory",""]);works.push({id:id("The Crook Factory"),author,title:"The Crook Factory",year:1999,note:"",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Negative Spaces: Two Talks")){data[author].push([1999,"Negative Spaces: Two Talks","Nonfiction"]);works.push({id:id("Negative Spaces: Two Talks"),author,title:"Negative Spaces: Two Talks",year:1999,note:"Nonfiction",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Darwin's Blade")){data[author].push([2000,"Darwin's Blade",""]);works.push({id:id("Darwin's Blade"),author,title:"Darwin's Blade",year:2000,note:"",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Hardcase")){data[author].push([2001,"Hardcase","Joe Kurtz #1"]);works.push({id:id("Hardcase"),author,title:"Hardcase",year:2001,note:"Joe Kurtz #1",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="A Winter Haunting")){data[author].push([2002,"A Winter Haunting","Sequel to Summer of Night"]);works.push({id:id("A Winter Haunting"),author,title:"A Winter Haunting",year:2002,note:"Sequel to Summer of Night",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Worlds Enough & Time")){data[author].push([2002,"Worlds Enough & Time","Collection"]);works.push({id:id("Worlds Enough & Time"),author,title:"Worlds Enough & Time",year:2002,note:"Collection",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Hard Freeze")){data[author].push([2002,"Hard Freeze","Joe Kurtz #2"]);works.push({id:id("Hard Freeze"),author,title:"Hard Freeze",year:2002,note:"Joe Kurtz #2",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 if(!data[author].some(b=>b[1]==="Hard as Nails")){data[author].push([2003,"Hard as Nails","Joe Kurtz #3"]);works.push({id:id("Hard as Nails"),author,title:"Hard as Nails",year:2003,note:"Joe Kurtz #3",verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}
 data[author].sort((a,b)=>a[0]-b[0]);
 bookDescriptions[id("Song of Kali")]="An American poet travels to Calcutta to retrieve a missing manuscript and is drawn into a cult that worships Kali through ritual murder. The city's poverty and violence steadily strip away his rational defenses.";additionalGenreTags[id("Song of Kali")]={"Horror": ["Occult", "Dark Fantasy"]};
 bookDescriptions[id("Carrion Comfort")]="A small circle of psychic predators can possess other people's bodies and have used that power to steer wars and atrocities for decades. A Holocaust survivor, a sheriff, and a young woman hunt them across America and Europe.";additionalGenreTags[id("Carrion Comfort")]={"Horror": ["Psychic", "Thriller"]};
 bookDescriptions[id("Hyperion")]="Seven pilgrims travel to the Time Tombs on Hyperion, each telling the story that brought them there, while the lethal Shrike waits at journey's end. Their tales interlock into a portrait of a far-future civilization on the brink of war.";additionalGenreTags[id("Hyperion")]={"Science Fiction": ["Space Opera", "Far Future"]};
 bookDescriptions[id("Phases of Gravity")]="A former astronaut who walked on the Moon drifts through middle age, estranged from his son and haunted by the one transcendent moment of his life. A road trip and a new relationship force him to decide what gravity he will live under now.";additionalGenreTags[id("Phases of Gravity")]={"Fiction": ["Literary", "Astronaut"]};
 bookDescriptions[id("The Fall of Hyperion")]="The pilgrims reach the Time Tombs as the Shrike attacks and an interstellar war ignites around Hyperion. A resurrected poet's link to the pilgrims reveals who has been manipulating both the Hegemony and its enemies.";additionalGenreTags[id("The Fall of Hyperion")]={"Science Fiction": ["Space Opera", "Far Future"]};
 bookDescriptions[id("Prayers to Broken Stones")]="Thirteen early stories, introduced by Harlan Ellison, ranging from a haunted sledding slope to far-future and horror tales. Several pieces later grew into Simmons's novels.";additionalGenreTags[id("Prayers to Broken Stones")]={"Horror": ["Short Stories"], "Science Fiction": ["Short Stories"]};
 bookDescriptions[id("Entropy's Bed at Midnight")]="An accident-insurance investigator whose young son died in a driveway accident watches his five-year-old daughter sled toward a road. A short, bleak meditation on love, chance, and entropy.";additionalGenreTags[id("Entropy's Bed at Midnight")]={"Horror": ["Novella", "Psychological"]};
 bookDescriptions[id("Summer of Night")]="In the summer of 1960, a group of Illinois boys discovers that something ancient and evil is using their condemned schoolhouse. Their bike-riding summer becomes a war against a force that kills children.";additionalGenreTags[id("Summer of Night")]={"Horror": ["Coming of Age", "Small Town"]};
 bookDescriptions[id("Going After the Rubber Chicken")]="Three guest-of-honor speeches from 1990-91 science fiction conventions, covering writing, teaching, and the genre community. A slim, funny piece of Simmons ephemera.";additionalGenreTags[id("Going After the Rubber Chicken")]={"Nonfiction": ["Essays", "Speeches"]};
 bookDescriptions[id("Children of the Night")]="A hematologist adopts a Romanian orphan whose blood carries a virus that may explain the vampire legend. Pursued by a centuries-old clan that wants the child back, she flees across a collapsing Eastern Europe.";additionalGenreTags[id("Children of the Night")]={"Horror": ["Vampires", "Thriller"]};
 bookDescriptions[id("The Hollow Man")]="A telepath who has heard every mind around him since childhood loses his wife and decides to end his life, but death only opens a stranger country. A Dante-haunted journey through grief and the minds of the dead.";additionalGenreTags[id("The Hollow Man")]={"Horror": ["Psychological", "Dark Fantasy"]};
 bookDescriptions[id("Summer Sketches")]="Selections from Simmons's notebooks and sketchbooks, 1976-1991, with his introduction on how the drawings fed his fiction. A visual companion to the novels rather than a story collection.";additionalGenreTags[id("Summer Sketches")]={"Nonfiction": ["Art", "Notebooks"]};
 bookDescriptions[id("Lovedeath")]="Five novellas entwining eroticism and horror, from a Bangkok vampire and a Sioux initiation rite to a WWI poet haunted by a goddess of death.";additionalGenreTags[id("Lovedeath")]={"Fiction": ["short fiction"], "Horror": ["erotic horror", "novella collection"]};
 bookDescriptions[id("Fires of Eden")]="A Hawaiian resort developer's guests keep vanishing as ancient island gods stir, in a story mirrored by an 1866 diary involving Mark Twain.";additionalGenreTags[id("Fires of Eden")]={"Fiction": ["historical fiction"], "Horror": ["supernatural horror", "mythological horror"]};
 bookDescriptions[id("Endymion")]="Raul Endymion is rescued from execution to protect Aenea, the child messiah hunted by the Pax Church and the Shrike across a far-future galaxy.";additionalGenreTags[id("Endymion")]={"Science Fiction": ["space opera", "Hyperion Cantos"]};
 bookDescriptions[id("The Rise of Endymion")]="Raul and the grown Aenea flee the Pax and the TechnoCore as her teaching about the Void Which Binds threatens the Church's cruciform immortality.";additionalGenreTags[id("The Rise of Endymion")]={"Science Fiction": ["space opera", "Hyperion Cantos"]};
 bookDescriptions[id("The Crook Factory")]="In 1942 Cuba, FBI agent Joe Lucas is sent to watch Ernest Hemingway's amateur spy ring and stumbles onto a real Nazi network.";additionalGenreTags[id("The Crook Factory")]={"Fiction": ["historical fiction", "espionage thriller"]};
 bookDescriptions[id("Negative Spaces: Two Talks")]="Two convention talks on science fiction and the writer's craft: 'Science Fiction: A Window on the Future' and 'Shapeshifters and Skinwalkers'.";additionalGenreTags[id("Negative Spaces: Two Talks")]={"Nonfiction": ["essays", "writing craft", "science fiction criticism"]};
 bookDescriptions[id("Darwin's Blade")]="Accident-reconstruction expert Darwin Minor finds a pattern of staged fatal crashes and becomes a target of the fraud network behind them.";additionalGenreTags[id("Darwin's Blade")]={"Fiction": ["suspense thriller", "crime fiction"]};
 bookDescriptions[id("Hardcase")]="Ex-PI Joe Kurtz, fresh out of Attica, is hired by a Buffalo crime boss to find a missing accountant and walks into a setup.";additionalGenreTags[id("Hardcase")]={"Fiction": ["crime fiction", "hardboiled mystery", "Joe Kurtz"]};
 bookDescriptions[id("A Winter Haunting")]="Dale Stewart returns to Elm Haven forty years after Summer of Night and finds the town's old evil waiting in a winter rental house.";additionalGenreTags[id("A Winter Haunting")]={"Horror": ["supernatural horror", "Seasons of Horror"]};
 bookDescriptions[id("Worlds Enough & Time")]="Five speculative novellas with author introductions, including a Hyperion tale of the Ousters and a mountaineering story on a lethal alien peak.";additionalGenreTags[id("Worlds Enough & Time")]={"Science Fiction": ["novella collection", "space opera"]};
 bookDescriptions[id("Hard Freeze")]="Buffalo mob heir 'Little Skag' Farino sends hit men after Joe Kurtz while the don's sister pursues her own revenge.";additionalGenreTags[id("Hard Freeze")]={"Fiction": ["crime fiction", "hardboiled mystery", "Joe Kurtz"]};
 bookDescriptions[id("Hard as Nails")]="Joe Kurtz protects a young woman targeted by a killer while Buffalo's crime families circle him again.";additionalGenreTags[id("Hard as Nails")]={"Fiction": ["crime fiction", "hardboiled mystery", "Joe Kurtz"]};
 const patch=(title,role,fields)=>{const workId=id(title);let e=editions.find(e=>e.workId===workId&&e.role===role);if(!e){e={id:workId+"::"+role,workId,role};editions.push(e);}Object.assign(e,fields,{verification:"source-reviewed"});};
 patch("Song of Kali","original-candidate",{"year": 1985, "publisher": "Bluejay Books", "format": "Hardcover", "country": "US", "isbn": "0-312-94408-X", "pages": 311, "source": "https://www.isfdb.org/cgi-bin/title.cgi?1170", "printingNote": "Nov 1985, $15.95, Jill Bauman cover; states First Bluejay Printing: November, 1985."});
 patch("Song of Kali","first-paperback",{"year": 1986, "publisher": "Tor", "format": "Mass market paperback", "country": "US", "isbn": "0-812-52566-3", "pages": 311, "source": "http://abebooks.com/9780812525663/Song-Kali-Simmons-Dan-0812525663/plp", "printingNote": "Nov 1986, $3.95; same Bauman art, red redesign. Canadian ISBN 0812525671 is a different issue."});
 patch("Carrion Comfort","original-candidate",{"year": 1989, "publisher": "Dark Harvest", "format": "Hardcover", "country": "US", "isbn": "0-913165-37-9", "pages": 636, "source": "https://www.isfdb.org/cgi-bin/title.cgi?2279", "printingNote": "Feb 1989 trade issue, $21.95. Recommend this as trade first. Also documented: Dark Harvest hardcover 1989 (0-913165-38-7) — Signed slipcased numbered limited, 450 copies, $48, plus 26 lettered; limitation leaf distinguishes it. Same edition, not a separate first."});
 patch("Carrion Comfort","first-paperback",{"year": 1990, "publisher": "Headline", "format": "Trade paperback", "country": "UK", "isbn": "0-7472-7986-1", "pages": 690, "source": "https://www.isfdb.org/cgi-bin/title.cgi?2279", "printingNote": "Apr 1990, £8.95, Karen Simmons cover; some catalogues say 704pp. UK hardcover same month 0-7472-0237-0. Also documented: Warner Books mass market paperback 1990 (0-446-35920-3) — First US paperback, Oct 1990, $5.95; ISBN reused at higher prices, check price/printing line."});
 patch("Hyperion","original-candidate",{"year": 1989, "publisher": "Doubleday Foundation", "format": "Hardcover", "country": "US", "isbn": "0-385-24949-7", "pages": 482, "source": "https://www.isfdb.org/cgi-bin/title.cgi?1749", "printingNote": "Jun 1989, $18.95; First Edition stated, full number line ending 1. Some records say 481pp."});
 patch("Hyperion","first-paperback",{"year": 1989, "publisher": "Doubleday Foundation", "format": "Trade paperback", "country": "US", "isbn": "0-385-26348-1", "pages": 482, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?17595+f", "printingNote": "Jun 1989 simultaneous with hardcover, $8.95, same Ruddell art and copyright page. Also documented: Bantam Spectra mass market paperback 1990 (0-553-28368-5) — First mass market, Mar 1990, $4.95 - not first paperback. ISBN reused for many printings/prices; later covers carry Hugo badge. Simultaneous trade paperback shares the hardcover jacket art; only the hardcover cover is shown."});
 patch("Phases of Gravity","first-hardcover",{"year": 1990, "publisher": "Headline", "format": "Hardcover", "country": "UK", "isbn": "0-7472-0257-5", "pages": 282, "source": "https://www.abebooks.com/9780747202578/Phases-Gravity-Dan-Simmons-0747202575/plp", "printingNote": "Dec 1990, £13.95. Simultaneous Headline trade paperback 0-7472-7979-9, £7.99, same art."});
 patch("Phases of Gravity","original-candidate",{"year": 1989, "publisher": "Bantam Spectra", "format": "Mass market paperback", "country": "US", "isbn": "0-553-27764-2", "pages": 278, "source": "https://www.abebooks.com/products/isbn/9780553277647?ref_=pd_offer-1-v", "printingNote": "May 1989 (some sources Apr), $4.50, Spectra Special Editions, Tony Randazzo cover, full number line ending 1. Text revised from 2nd Bantam printing (1991) under same ISBN."});
 patch("The Fall of Hyperion","original-candidate",{"year": 1990, "publisher": "Doubleday Foundation", "format": "Hardcover", "country": "US", "isbn": "0-385-24950-0", "pages": 517, "source": "https://www.isfdb.org/cgi-bin/title.cgi?1970", "printingNote": "Mar 1990, $19.95."});
 patch("The Fall of Hyperion","first-paperback",{"year": 1990, "publisher": "Doubleday Foundation", "format": "Trade paperback", "country": "US", "isbn": "0-385-26747-9", "pages": 517, "source": "https://www.downtownbrown.com/pages/books/307137/dan-simmons/the-fall-of-hyperion", "printingNote": "Mar 1990 simultaneous trade paperback, $8.95, wrappers; seller photo confirms same cover. Also documented: Bantam Spectra mass market paperback 1991 (0-553-28820-2) — First mass market, Mar 1991 - not first paperback. Simultaneous trade paperback shares the hardcover jacket art; only the hardcover cover is shown."});
 patch("Prayers to Broken Stones","original-candidate",{"year": 1991, "publisher": "Dark Harvest", "format": "Hardcover", "country": "US", "isbn": "0-913165-58-1", "pages": 322, "source": "https://www.isfdb.org/cgi-bin/title.cgi?36907+2", "printingNote": "Trade issue $21.95, Harlan Ellison introduction, Lindahn cover; dated Jan 1991 by ISFDB/Locus, 1990 elsewhere. Signed limited (500/550 reported) and lettered states share this ISBN."});
 patch("Prayers to Broken Stones","first-paperback",{"year": 1992, "publisher": "Headline", "format": "Trade paperback", "country": "UK", "isbn": "0-7472-7935-7", "pages": 311, "source": "https://www.isfdb.org/cgi-bin/title.cgi?36907+2", "printingNote": "Feb 1992, £8.99, Steve Crisp cover. Cover image GAP - see note. Also documented: Bantam Spectra mass market paperback 1992 (0-553-29665-5) — First US paperback, May 1992, $5.99, Spectra Special Editions, Gary Ruddell cover. ISBN reused for 2nd printing. Cover image not yet traced to this edition; the first US mass-market cover is not shown in its place."});
 patch("Entropy's Bed at Midnight","original-candidate",{"year": 1990, "publisher": "Lord John Press", "format": "Hardcover", "country": "US", "isbn": "0-935716-51-3", "pages": 35, "source": "https://www.isfdb.org/cgi-bin/title.cgi?14873", "printingNote": "Mar 1990, Northridge CA, vi+35pp, $50; 300 signed numbered + 100 deluxe signed specially bound/slipcased, no dust jacket as issued."});
 patch("Summer of Night","original-candidate",{"year": 1991, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "isbn": "0-399-13573-1", "pages": 555, "source": "https://www.isfdb.org/cgi-bin/title.cgi?1083", "printingNote": "Feb 1991, $22.95, Hector Garrido cover."});
 patch("Summer of Night","first-paperback",{"year": 1991, "publisher": "Headline", "format": "Trade paperback", "country": "UK", "isbn": "0-7472-7957-8", "pages": 473, "source": "https://www.abebooks.com/9780747279570/Summer-Night-Simmons-Dan-9780747273/plp", "printingNote": "Feb 1991, £8.99, simultaneous with Headline UK hardcover 0-7472-0370-9 (£14.99). Also documented: Warner Books mass market paperback 1992 (0-446-36266-2) — First US paperback, Mar 1992, $5.99 (often listed 608pp)."});
 patch("Going After the Rubber Chicken","original-candidate",{"year": 1991, "publisher": "Roadkill Press", "format": "Trade paperback", "country": "US", "isbn": null, "pages": 72, "source": "https://locusmag.com/index/b434.htm", "printingNote": "Oct 1991, Arvada CO, $8.00, no ISBN, cream pictorial wrappers with Simmons self-portrait; three convention guest-of-honor speeches."});
 patch("Children of the Night","original-candidate",{"year": 1992, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "isbn": "0-399-13717-3", "pages": 382, "source": "https://www.isfdb.org/cgi-bin/title.cgi?2246+1", "printingNote": "Jul 1992, $21.95, Hector Garrido cover, full number line. Also documented: Lord John Press hardcover 1992 (0-935716-63-7) — Signed limited, 726 total (500 numbered/200 deluxe/26 lettered), slipcased, no jacket. Post-first limited, not trade first."});
 patch("Children of the Night","first-paperback",{"year": 1992, "publisher": "Headline", "format": "Trade paperback", "country": "UK", "isbn": "0-7472-7925-X", "pages": 408, "source": "https://www.abebooks.com/9780747279259/Children-Night-Simmons-Dan-074727925X/plp", "printingNote": "Aug 1992, £8.99, Steve Crisp cover; UK hardcover simultaneous 0-7472-0562-0. Cover image GAP for exact first printing - see note. Also documented: Warner Books mass market paperback 1993 (0-446-36475-4) — First US paperback, Jun 1993, $5.99; ISBN reused 2007 (Terror-banner reissue is not first). Cover image not yet traced to this edition; the first US mass-market cover is not shown in its place."});
 patch("The Hollow Man","original-candidate",{"year": 1992, "publisher": "Bantam Spectra", "format": "Hardcover", "country": "US", "isbn": "0-553-08252-3", "pages": 293, "source": "https://www.isfdb.org/cgi-bin/title.cgi?1771", "printingNote": "Sep/Oct 1992, $20.00, John Jude Palencar cover, full number line ending 1. Also documented: Lord John Press hardcover 1992 (0-935716-64-5) — Signed limited 726 (500/200/26), slipcased, no jacket; errata card for transposed pp.1/17 in some copies. Post-first limited."});
 patch("The Hollow Man","first-paperback",{"year": 1992, "publisher": "Headline", "format": "Trade paperback", "country": "UK", "isbn": "0-7472-7940-3", "pages": 312, "source": "https://www.abebooks.co.uk/9780747279402/Hollow-Man-Simmons-Dan-0747279403/plp", "printingNote": "Nov 1992, £8.99, Adrian Chesterman cover (some records 320pp); UK hardcover simultaneous 0-7472-0449-7. Cover image GAP - see note. Also documented: Bantam Books mass market paperback 1993 (0-553-56350-5) — First US paperback, Oct 1993, $5.99, Palencar art. Cover image not yet traced to this edition; the first US mass-market cover is not shown in its place."});
 patch("Summer Sketches","original-candidate",{"year": 1992, "publisher": "Lord John Press", "format": "Hardcover", "country": "US", "isbn": "0-935716-59-9", "pages": 121, "source": "https://locusmag.com/index/t455.htm", "printingNote": "Aug 1992 trade issue, $25, x+121pp, dust jacket, Simmons cover art. Also documented: Lord John Press hardcover 1992 (0-935716-62-9) — Signed limited states: 500 numbered + 200 deluxe + 26 lettered, no jacket as issued."});
 patch("Lovedeath","original-candidate",{"year": 1993, "publisher": "Warner Books", "format": "Hardcover", "country": "United States", "isbn": "0-446-51756-9", "pages": 310, "source": "https://www.isfdb.org/cgi-bin/title.cgi?36844", "printingNote": "Nov 1993, $19.95, xxiv+310pp, cover Alexa Garbarino; simultaneous with UK editions, no priority established within the month."});
 patch("Lovedeath","first-paperback",{"year": 1993, "publisher": "Headline", "format": "Trade paperback", "country": "United Kingdom", "isbn": "0-7472-7866-0", "pages": 306, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?284854", "printingNote": "Nov 1993, £8.99, subtitled Five Tales of Love and Death, cover Chris Moore; issued alongside UK hardcover 0-7472-0950-2 (£15.99). Cover image unverified/gap. Also documented: Warner Vision mass market paperback 1994 (0-446-60077-6) — First US paperback, Nov 1994, $5.99, xxvii+354pp, cover John Jude Palencar; this is the paperback cover file supplied. Cover image not yet traced to this edition; the first US mass-market cover is not shown in its place."});
 patch("Fires of Eden","original-candidate",{"year": 1994, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "United States", "isbn": "0-399-13922-2", "pages": 399, "source": "https://isfdb.org/cgi-bin/title.cgi?1942", "printingNote": "Oct 1994, $22.95, cover Hector Garrido; full number line to 1, priced jacket."});
 patch("Fires of Eden","first-paperback",{"year": 1995, "publisher": "Headline (Feature)", "format": "Mass market paperback", "country": "United Kingdom", "isbn": "0-7472-5005-7", "pages": 503, "source": "https://isfdb.org/cgi-bin/title.cgi?1942", "printingNote": "Jul 1995, £5.99; ISBN reused for later printings (ISFDB records a 2nd printing under same ISBN), so cover traced by ISBN + Headline design, not printing. Also documented: HarperPrism mass market paperback 1995 (0-06-105614-6) — First US paperback, Sep 1995, $5.99."});
 patch("Endymion","original-candidate",{"year": 1996, "publisher": "Bantam Spectra", "format": "Hardcover", "country": "United States", "isbn": "0-553-10020-3", "pages": 468, "source": "https://www.isfdb.org/cgi-bin/title.cgi?11", "printingNote": "Jan 1996, $22.95, cover Gary Ruddell; number line to 1, orange boards/blue quarter cloth."});
 patch("Endymion","first-paperback",{"year": 1996, "publisher": "Headline Feature", "format": "Mass market paperback", "country": "United Kingdom", "isbn": "0-7472-3826-X", "pages": 600, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?12401", "printingNote": "Oct 1996, £6.99, cover Tony Stone (eclipse design); 'first published in paperback in Great Britain 1996' per copyright page. Also documented: Bantam Spectra mass market paperback 1996 (0-553-57294-6) — First US paperback, Dec 1996, $5.99, Ruddell cover reused; ISBN reused through many later printings at $6.50/$7.99."});
 patch("The Rise of Endymion","original-candidate",{"year": 1997, "publisher": "Bantam Spectra", "format": "Hardcover", "country": "United States", "isbn": "0-553-10652-X", "pages": 579, "source": "https://www.isfdb.org/cgi-bin/title.cgi?12", "printingNote": "Sep 1997, $23.95, cover Gary Ruddell; number line to 1. Some listings give 592pp including prelims. Also documented: The Easton Press hardcover 1997 (106-119) — Signed First Editions of Science Fiction #119, 900 numbered leather copies; simultaneous limited issue, not trade first. ISBN field holds Easton item number."});
 patch("The Rise of Endymion","first-paperback",{"year": 1997, "publisher": "Headline", "format": "Trade paperback", "country": "United Kingdom", "isbn": "0-7472-7666-8", "pages": 600, "source": "https://www.isfdb.org/cgi-bin/title.cgi?12", "printingNote": "Oct 1997, £9.99, blue-planet design; issued alongside UK hardcover 0-7472-2102-2. Also documented: Bantam Spectra mass market paperback 1998 (0-553-57298-9) — First US paperback, Jul 1998, $6.50, Ruddell cover; ISBN reused for later $6.99 printings."});
 patch("The Crook Factory","original-candidate",{"year": 1999, "publisher": "Avon Books / William Morrow", "format": "Hardcover", "country": "United States", "isbn": "0-380-97368-5", "pages": 436, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?37608", "printingNote": "Mar 1999, $24.00, ix+436pp (448pp in publisher data), cover Nadine Badalaty; full number line, deckled edges."});
 patch("The Crook Factory","first-paperback",{"year": 2000, "publisher": "HarperTorch", "format": "Mass market paperback", "country": "United States", "isbn": "0-380-78917-5", "pages": 576, "source": "https://www.isfdb.org/cgi-bin/title.cgi?19783", "printingNote": "Aug 2000, $6.99."});
 patch("Negative Spaces: Two Talks","original-candidate",{"year": 1999, "publisher": "Subterranean Press", "format": "Hardcover", "country": "United States", "isbn": "1-892284-39-1", "pages": 56, "source": "https://rarebooksleuth.com/collections/science-fiction/products/negative-spaces-dan-simmons-signed-first-edition-lettered-copy", "printingNote": "Lettered state, 26 signed copies, gray cloth boards, printed paper title label, $40; ISBN shown is the edition ISBN (lettered state may not carry it)."});
 patch("Negative Spaces: Two Talks","first-paperback",{"year": 1999, "publisher": "Subterranean Press", "format": "Trade paperback", "country": "United States", "isbn": "1-892284-39-1", "pages": 56, "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?342+170", "printingNote": "Numbered state, 300 signed copies in wrappers, stapled chapbook, $12, cover photo by Clee Richeson; classed Trade paperback here (pamphlet/chapbook in ISFDB)."});
 patch("Darwin's Blade","original-candidate",{"year": 2000, "publisher": "William Morrow", "format": "Hardcover", "country": "United States", "isbn": "0-380-97369-3", "pages": 368, "source": "https://www.isfdb.org/cgi-bin/title.cgi?21011", "printingNote": "Nov 2000, $25.00, stated first edition, number line to 1."});
 patch("Darwin's Blade","first-paperback",{"year": 2001, "publisher": "HarperTorch", "format": "Mass market paperback", "country": "United States", "isbn": "0-380-78918-3", "pages": 450, "source": "https://www.isfdb.org/cgi-bin/title.cgi?21011", "printingNote": "Oct 2001, $7.50."});
 patch("Hardcase","original-candidate",{"year": 2001, "publisher": "St. Martin's Minotaur", "format": "Hardcover", "country": "United States", "isbn": "0-312-27497-1", "pages": 263, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?186081", "printingNote": "Jul 2001, $23.95, 'First Edition: July 2001', number line to 1, cover Scott Levine; 288pp in publisher data."});
 patch("Hardcase","first-paperback",{"year": 2002, "publisher": "St. Martin's Press", "format": "Mass market paperback", "country": "United States", "isbn": "0-312-98016-7", "pages": 297, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?16367", "printingNote": "Aug 2002, $6.99, 1st printing per number line; 291pp in some listings."});
 patch("A Winter Haunting","original-candidate",{"year": 2002, "publisher": "William Morrow", "format": "Hardcover", "country": "United States", "isbn": "0-380-97886-5", "pages": 303, "source": "https://www.isfdb.org/cgi-bin/title.cgi?22036", "printingNote": "22 Jan 2002, $25.95, cover Thomas Tafuri, stated first edition, number line to 1; 320pp in publisher data."});
 patch("A Winter Haunting","first-paperback",{"year": 2003, "publisher": "HarperTorch", "format": "Mass market paperback", "country": "United States", "isbn": "0-380-81716-0", "pages": 371, "source": "https://www.isfdb.org/cgi-bin/title.cgi?22036", "printingNote": "Jan 2003, $7.50."});
 patch("Worlds Enough & Time","original-candidate",{"year": 2002, "publisher": "Subterranean Press", "format": "Hardcover", "country": "United States", "isbn": "1-931081-54-9", "pages": 243, "source": "https://www.isfdb.org/cgi-bin/pl.cgi?55404", "printingNote": "Mar 2002 trade hardcover, $40, fully cloth-bound, Hubble/NASA cover, no number line; signed limited (-55-7, $100) and lettered ($400) simultaneous."});
 patch("Worlds Enough & Time","first-paperback",{"year": 2002, "publisher": "Eos / HarperCollins", "format": "Trade paperback", "country": "United States", "isbn": "0-06-050604-0", "pages": 262, "source": "https://www.isfdb.org/cgi-bin/title.cgi?36908", "printingNote": "Dec 2002, $14.95, 'First Eos trade paperback printing: December 2002'; subtitled Five Tales of Speculative Fiction."});
 patch("Hard Freeze","original-candidate",{"year": 2002, "publisher": "St. Martin's Minotaur", "format": "Hardcover", "country": "United States", "isbn": "0-312-27854-3", "pages": 296, "source": "https://www.isfdb.org/cgi-bin/title.cgi?178948", "printingNote": "Aug 2002, $24.95, cover Miro Fnovcic, first edition full number line, black boards/chrome spine lettering."});
 patch("Hard Freeze","first-paperback",{"year": 2003, "publisher": "St. Martin's Minotaur", "format": "Mass market paperback", "country": "United States", "isbn": "0-312-98948-2", "pages": 295, "source": "https://www.isfdb.org/cgi-bin/title.cgi?178948", "printingNote": "Sep 2003, $6.99."});
 patch("Hard as Nails","original-candidate",{"year": 2003, "publisher": "St. Martin's Minotaur", "format": "Hardcover", "country": "United States", "isbn": "0-312-30528-1", "pages": 308, "source": "https://isfdb.stoecker.eu/cgi-bin/title.cgi?178949+0", "printingNote": "Oct 2003, $24.95, cover Sarah Delson / Tony Hutchings."});
 patch("Hard as Nails","first-paperback",{"year": 2004, "publisher": "St. Martin's Minotaur", "format": "Mass market paperback", "country": "United States", "isbn": "0-312-99468-0", "pages": 357, "source": "https://isfdb.stoecker.eu/cgi-bin/title.cgi?178949+0", "printingNote": "Sep 2004, $6.99 (St. Martin's Paperbacks)."});
}
// Dan Simmons post-2003 fiction pass: novels, novellas, chapbook. Fiction only.
// Omega Canyon was still unpublished at Simmons's death and The Final Pogrom
// exists only inside The Last Dangerous Visions anthology (2024); neither is
// a standalone book, so neither gets a catalog entry — see Collector Notes.
{
 const author="Dan Simmons", id=t=>author+"::"+t;
 const add=(year,title,note)=>{if(!data[author].some(b=>b[1]===title)){data[author].push([year,title,note]);works.push({id:id(title),author,title,year,note,verification:"source-reviewed",sources:["https://www.isfdb.org/cgi-bin/ea.cgi?170+None"]});}};
 add(2003,"Ilium","Ilium #1");
 add(2005,"Olympos","Ilium #2");
 add(2007,"The Terror","");
 add(2008,"Muse of Fire","Novella");
 add(2009,"Drood","");
 add(2010,"Black Hills","");
 add(2011,"Flashback","");
 add(2013,"The Guiding Nose of Ulfänt Banderōz","Novella");
 add(2013,"The Abominable","");
 add(2015,"The Fifth Heart","");
 add(2016,"This Year's Class Picture","Chapbook");
 data[author].sort((a,b)=>a[0]-b[0]);
 authorProfiles[author].collector+=" The later novels repeat the UK pattern: simultaneous Gollancz, Bantam Press, Quercus and Sphere trade paperbacks beat the US paperbacks, and Subterranean Press signed limiteds of Ilium, Olympos and Drood are separate states, not trade firsts. Muse of Fire, The Guiding Nose of Ulfänt Banderōz and This Year's Class Picture exist only as Subterranean Press hardcovers. Omega Canyon, the announced Little, Brown historical thriller, was still unpublished when Simmons died in 2026, and The Final Pogrom (written in the early 1980s) appeared only inside the anthology The Last Dangerous Visions in 2024 — neither is a standalone book.";
 bookDescriptions[id("Ilium")]="Posthuman 'gods' on Mars restage the Trojan War for their amusement, forcing a resurrected Homeric scholar, Thomas Hockenberry, to observe and report, while pampered remnants of humanity on Earth and sentient Moravec robots from the Jovian system are drawn toward the same crisis.";
 bookDescriptions[id("Olympos")]="The conclusion to Ilium: Hockenberry, the Moravecs, surviving humans and the rebellious posthuman Olympians converge as the gods' civil war threatens the whole solar system.";
 bookDescriptions[id("The Terror")]="Franklin's 1845 Northwest Passage expedition is trapped in Arctic ice, where cold, starvation, poisoned food and mutiny are compounded by a huge predatory creature stalking the crews of the Erebus and Terror.";
 bookDescriptions[id("Muse of Fire")]="In a far future where Earth is a mausoleum and surviving humans are a subservient species scattered among alien masters, a travelling troupe of Shakespearean actors performs for human slaves and, increasingly, for the alien Archons themselves — and humanity's fate may be judged on the quality of those performances.";
 bookDescriptions[id("Drood")]="Wilkie Collins narrates Charles Dickens's final years after the 1865 Staplehurst rail crash, portraying Dickens's obsession with the sinister figure Drood and London's underworld, feeding into his unfinished last novel.";
 bookDescriptions[id("Black Hills")]="Lakota boy Paha Sapa touches the dying George Armstrong Custer at Little Bighorn and carries Custer's ghost in his head through a long life that ends around the carving of Mount Rushmore.";
 bookDescriptions[id("Flashback")]="In a collapsed 2030s America, most people are addicted to 'flashback,' a drug that lets them relive their happiest moments; addicted ex-detective Nick Bottom is hired to investigate a politically explosive murder. Expanded from Simmons's 1993 novelette of the same name in Lovedeath.";
 bookDescriptions[id("The Guiding Nose of Ulfänt Banderōz")]="In Jack Vance's Dying Earth, the diabolist Shrue learns the ancient magus Ulfänt Banderōz has died in his fabled Ultimate Library; guided by the dead magician's severed nose, Shrue, his demon servant and the warrior Derwe Coreme quest to claim the library's secrets before rival magicians do.";
 bookDescriptions[id("The Abominable")]="After Mallory and Irvine vanish on Everest in 1924, a small party of climbers mounts its own attempt, partly to recover a missing relative's body — and something may be tracking them on the mountain.";
 bookDescriptions[id("The Fifth Heart")]="In 1893, Sherlock Holmes — troubled by the suspicion that he is fictional — travels to America with Henry James to investigate Clover Adams's death, and their inquiry expands into an anarchist assassination conspiracy around the Chicago World's Fair.";
 bookDescriptions[id("This Year's Class Picture")]="Years after a zombie plague ended civilisation, elderly fourth-grade teacher Ms. Geiss still runs her classroom, now teaching zombie children, rewarding good behaviour with bite-sized pieces of human flesh and defending the school with her rifle. First published in Still Dead: Book of the Dead 2 (1992); Bram Stoker, World Fantasy and Theodore Sturgeon award winner.";
 additionalGenreTags[id("Ilium")]={"Fiction": ["science fiction", "space opera", "Greek mythology"]};
 additionalGenreTags[id("Olympos")]={"Fiction": ["science fiction", "space opera", "Greek mythology"]};
 additionalGenreTags[id("The Terror")]={"Fiction": ["historical horror", "Arctic adventure", "Gothic horror"]};
 additionalGenreTags[id("Muse of Fire")]={"Fiction": ["science fiction", "space opera", "far future", "Shakespeare"]};
 additionalGenreTags[id("Drood")]={"Fiction": ["historical horror", "Gothic", "literary thriller"]};
 additionalGenreTags[id("Black Hills")]={"Fiction": ["historical fiction", "supernatural Western", "ghost story"]};
 additionalGenreTags[id("Flashback")]={"Fiction": ["dystopian thriller", "near-future science fiction", "noir mystery"]};
 additionalGenreTags[id("The Guiding Nose of Ulfänt Banderōz")]={"Fiction": ["fantasy", "dying Earth", "quest", "Jack Vance homage"]};
 additionalGenreTags[id("The Abominable")]={"Fiction": ["historical adventure", "mountaineering thriller", "suspense"]};
 additionalGenreTags[id("The Fifth Heart")]={"Fiction": ["historical mystery", "metafiction", "Sherlock Holmes"]};
 additionalGenreTags[id("This Year's Class Picture")]={"Fiction": ["horror", "zombies", "post-apocalypse"]};
 const patch=(title,role,fields)=>{const workId=id(title);let e=editions.find(e=>e.workId===workId&&e.role===role);if(!e){e={id:workId+"::"+role,workId,role};editions.push(e);}Object.assign(e,fields,{verification:"source-reviewed"});};
 patch("Ilium","original-candidate",{"year":2003,"publisher":"Eos / HarperCollins","format":"Hardcover","country":"United States","isbn":"0-380-97893-8","pages":576,"source":"https://www.isfdb.org/cgi-bin/title.cgi?23854","printingNote":"Jul 22, 2003, $25.95, Gary Ruddell cover, full number line. Traps: simultaneous Subterranean Press signed limited (1-931081-88-3, $75), SFBC book-club hardcover Aug 2003, and UK Gollancz hardcover Aug 2003 (0-575-07259-8, Larry Rostant art)."});
 patch("Ilium","first-paperback",{"year":2003,"publisher":"Gollancz","format":"Trade paperback","country":"United Kingdom","isbn":"0-575-07260-1","pages":576,"source":"https://www.isfdb.org/cgi-bin/title.cgi?23854","printingNote":"Aug 2003, £10.99, Larry Rostant cover, simultaneous with the UK hardcover. Also documented: HarperTorch mass market paperback 2005 (0-380-81792-6) — first US paperback, Jul 2005, $7.99, Ruddell art reused."});
 patch("Olympos","original-candidate",{"year":2005,"publisher":"Eos / HarperCollins","format":"Hardcover","country":"United States","isbn":"0-380-97894-6","pages":690,"source":"https://www.locusmag.com/index/yr2005/b48.htm","printingNote":"Jun 28, 2005, $25.95, Gary Ruddell cover. Traps: Subterranean Press signed limited Aug 2005 (1-59606-038-7, $75) and SFBC book-club hardcover Aug 2005; an announced Gollancz hardcover (0-575-07261-X) was not seen by Locus."});
 patch("Olympos","first-paperback",{"year":2005,"publisher":"Gollancz","format":"Trade paperback","country":"United Kingdom","isbn":"0-575-07262-8","pages":690,"source":"https://www.locusmag.com/index/yr2005/b48.htm","printingNote":"Jun 2005, £10.99, Larry Rostant cover, effectively simultaneous with the US hardcover. Also documented: HarperTorch mass market paperback 2006 (9780380817931) — first US paperback, Aug 2006."});
 patch("The Terror","original-candidate",{"year":2007,"publisher":"Little, Brown","format":"Hardcover","country":"United States","isbn":"9780316017442","pages":769,"source":"https://isfdb.org/cgi-bin/title.cgi?220141","printingNote":"Jan 8, 2007, $25.99. Traps: SFBC book-club hardcover Feb 2007 and UK Bantam Press hardcover Feb 2007 (9780593057629, £20)."});
 patch("The Terror","first-paperback",{"year":2007,"publisher":"Bantam Press","format":"Trade paperback","country":"United Kingdom","isbn":"9780593057636","pages":766,"source":"https://isfdb.org/cgi-bin/title.cgi?220141","printingNote":"Feb 2007, £12.99, simultaneous with the UK hardcover. Also documented: Back Bay trade paperback 2007 (9780316017459) — first US paperback, Dec 2007, $14.99; the US mass market (Jan 2009) is later."});
 patch("Muse of Fire","original-candidate",{"year":2008,"publisher":"Subterranean Press","format":"Hardcover","country":"United States","isbn":"9781596061811","pages":105,"source":"https://subterraneanpress.com/muse-of-fire/","printingNote":"Dec 2008, $35, John Picacio cover; trade state 1,500 copies in cloth, signed numbered limited 250 copies in leather at $60. First published in The New Space Opera anthology (2007). No paperback edition verified — hardcover only; a second printing followed in 2009."});
 patch("Drood","original-candidate",{"year":2009,"publisher":"Little, Brown","format":"Hardcover","country":"United States","isbn":"9780316007023","pages":777,"source":"https://www.publishersweekly.com/9780316007023","printingNote":"Feb 9, 2009, $26.99, 'First Edition: February 2009' stated. Traps: SFBC book-club hardcover Mar 2009, Subterranean Press limited hardcover (9781596062351), and a simultaneous export trade paperback."});
 patch("Drood","first-paperback",{"year":2009,"publisher":"Quercus","format":"Trade paperback","country":"United Kingdom","isbn":"9781847247957","pages":800,"source":"https://www.abebooks.com/9781847247957/Drood-Dan-Simmons-1847247954/plp","printingNote":"2009 UK trade paperback (month not firmly documented). Also documented: Back Bay trade paperback 2010 (9780316007030) — first US paperback, Feb 2010, $22.99; US mass market Jan 2011 is later."});
 patch("Black Hills","original-candidate",{"year":2010,"publisher":"Reagan Arthur / Little, Brown","format":"Hardcover","country":"United States","isbn":"9780316006989","pages":487,"source":"https://www.publishersweekly.com/9780316006989","printingNote":"Feb 24, 2010, $25.99. Traps: UK Quercus hardcover Apr 2010 (9781849160889) and simultaneous Little, Brown export trade paperbacks dated Feb 2010."});
 patch("Black Hills","first-paperback",{"year":2010,"publisher":"Quercus","format":"Trade paperback","country":"United Kingdom","isbn":"9781849160896","pages":487,"source":"https://www.isfdb.org/cgi-bin/publisheryear.cgi?23173+2010","printingNote":"Apr 1, 2010, £12.99, simultaneous with the UK hardcover. Also documented: Reagan Arthur mass market paperback 2011 (9780316186650) — first US paperback, Nov 2011, $9.99; the US trade paperback (9780316006996) did not appear until 2016 despite its early ISBN."});
 patch("Flashback","original-candidate",{"year":2011,"publisher":"Reagan Arthur / Little, Brown","format":"Hardcover","country":"United States","isbn":"9780316006965","pages":554,"source":"https://www.publishersweekly.com/9780316006965","printingNote":"Jul 1, 2011, $27.99. Traps: large-print hardcover (9780316177924) and a simultaneous export trade paperback; expanded from the 1993 novelette in Lovedeath."});
 patch("Flashback","first-paperback",{"year":2012,"publisher":"Quercus","format":"Trade paperback","country":"United Kingdom","isbn":"9781780870953","pages":560,"source":"https://uk.bookshop.org/p/books/flashback-dan-simmons/bd640bf9a25b5bd2?ean=9781780870953","printingNote":"Apr 26, 2012 UK trade paperback. Also documented: Back Bay trade paperback 2012 (9780316101981) — first US paperback, Jun 2012; US mass market Apr 2013 is later."});
 patch("The Guiding Nose of Ulfänt Banderōz","original-candidate",{"year":2013,"publisher":"Subterranean Press","format":"Hardcover","country":"United States","isbn":"9781596065413","pages":120,"source":"https://subterraneanpress.com/guiding-nose-of-ulfant-banderoz","printingNote":"Jun 2013, $35, Tom Kidd cover and illustrations, with Simmons afterword on Jack Vance. First published in Songs of the Dying Earth (2009); an ebook preceded the hardcover, which is why some databases date it 2012. No paperback edition verified — hardcover only."});
 patch("The Abominable","original-candidate",{"year":2013,"publisher":"Sphere","format":"Hardcover","country":"United Kingdom","isbn":"9780751550283","pages":663,"source":"https://www.hachette.co.uk/thecrimevault-posts/thecrimevault-news/2013/05/29/abominable/","printingNote":"Oct 10, 2013 UK hardcover, twelve days before the US Little, Brown hardcover (Oct 22, 2013, 9780316198837, $28) — US 'first edition' statements mean first US edition. Large-print hardcover (9780316239912) is a trap."});
 patch("The Abominable","first-paperback",{"year":2014,"publisher":"Sphere","format":"Trade paperback","country":"United Kingdom","isbn":"9780751548709","pages":736,"source":"https://www.theportobellobookshop.com/9780751548709","printingNote":"Jan 2014 UK trade paperback; a separate export trade paperback ISBN (9781847445568) also circulates. Also documented: Back Bay trade paperback 2014 (9780316198844) — first US paperback, Dec 2014, $22.99."});
 patch("The Fifth Heart","original-candidate",{"year":2015,"publisher":"Sphere / Little, Brown","format":"Hardcover","country":"UK","isbn":"9780751560954","pages":624,"source":"https://www.waterstones.com/book/the-fifth-heart/dan-simmons/9780751560954","printingNote":"True first hardcover: UK Sphere / Little, Brown, 5 March 2015, £18.99, 624 pp., arches jacket with Sherlock Holmes and Henry James silhouettes. The US Little, Brown hardcover (9780316198820, $28, Allison J. Warner cover) followed on Mar 24, 2015. Subterranean Press signed limited 2015 is a separate state."});
 patch("The Fifth Heart","first-paperback",{"year":2015,"publisher":"Back Bay Books","format":"Trade paperback","country":"United States","isbn":"9780316198790","pages":624,"source":"https://www.google.co.uk/books/edition/The_Fifth_Heart/j-02rgEACAAJ?hl=en&newbks=1","printingNote":"Dec 8, 2015 US trade paperback. Also documented: UK paperback Jan 2016 (9780751548754); a simultaneous export trade paperback record also circulates."});
 patch("This Year's Class Picture","original-candidate",{"year":2016,"publisher":"Subterranean Press","format":"Hardcover","country":"United States","isbn":"9781596067646","pages":54,"source":"https://www.isfdb.org/cgi-bin/title.cgi?48351","printingNote":"Mar 31, 2016, $20, David Palumbo cover; signed numbered leather limited of 250 copies at $50 shares the trade ISBN. Story first published 1992; the ebook (Oct 2015) is why ISFDB dates the chapbook 2015. No paperback edition verified — hardcover only."});
}

/* Scott's edition rule (2026-12-20): show only the first hardcover and the
   first paperback per title — no second/third/later editions, retitled
   reprints, or additional-standard records. The original-candidate record is
   the first edition overall; keep the first-hardcover/first-paperback record
   only when it is the first in the other format. Trap notes from removed
   records are merged into the kept record first. Sole exception:
   The Blackstone Chronicles, whose true first paperback is six serialized
   1997 installments (original-candidate) while the cover shown is the first
   collected paperback (1998, first-paperback), so both paperback records
   stay. Owned shelfId aliases live in index.html and are untouched. */
{
 const isPB=e=>/paperback/i.test(e?.format||''),isHC=e=>/hardcover|hardback/i.test(e?.format||'');
 const rec=(workId,role)=>editions.find(e=>e.workId===workId&&e.role===role);
 const appendNote=(e,text)=>{if(e&&!(e.printingNote||'').includes(text))e.printingNote=(e.printingNote?e.printingNote+' ':'')+text};
 appendNote(rec('Alfred Bester::Tiger! Tiger!','first-paperback'),'The 1996 Vintage Books paperback is a re-edited text (Alex and Phyllis Eisenstein), not the first paperback.');
 appendNote(rec('Alfred Bester::The Deceivers','original-candidate'),'First mass-market printing: Tor Books, 1982, $2.50; the trade paperback above is the true first paperback.');
 appendNote(rec('Alfred Bester::The Computer Connection','original-candidate'),'UK hardcover retitled Extro (Eyre Methuen, 1975) is not the first hardcover.');
 appendNote(rec('Stephen King::The Eyes of the Dragon','original-candidate'),'Limited first hardcover; first trade hardcover Viking, 1987, ISBN 9780670814589.');
 appendNote(rec('Frank Herbert::Dune','first-paperback'),'The Illustrated Dune (Berkley, 1978) is a later illustrated edition, not the first paperback.');
 appendNote(rec('Frank Herbert::Destination: Void','original-candidate'),'The 1978 Berkley paperback is the revised text, not the first paperback.');
 appendNote(rec('Frank Herbert::The Worlds of Frank Herbert','original-candidate'),'Ace Books 1971 is the expanded US paperback, not the first paperback.');
 appendNote(rec('Frank Herbert::The Book of Frank Herbert','original-candidate'),'The 1981 Berkley paperback is expanded, not the first paperback.');
 appendNote(rec('Frank Herbert::The Heaven Makers','original-candidate'),'The 1977 Ballantine paperback is the revised text, not the first paperback.');
 appendNote(rec('Frank Herbert::The Best of Frank Herbert','first-paperback'),'Split volumes titled The Best of Frank Herbert: 1952-1964 and The Best of Frank Herbert 1965-1970; neither is a complete reprint.');
 appendNote(rec('Robin Cook::Invasion','original-candidate'),'Paperback original; the 2007 Putnam mass-market issue is a reprint, not the first paperback.');
 const naturalESP=rec('Ingo Swann::The Natural ESP','original-candidate');
 if(naturalESP?.printingNote)naturalESP.printingNote=naturalESP.printingNote.replace('The verified 1991 Tarcher cover is documented at the linked alternate-title edition record; only the 1987 first-edition cover is shown because the cover system allows one paperback per work.','Only the 1987 first-edition cover is shown because the cover system allows one paperback per work.');
 const keep=new Set();
 for(const workId of new Set(editions.map(e=>e.workId))){
  const records=editions.filter(e=>e.workId===workId);
  const original=records.find(e=>e.role==='original-candidate');
  if(original)keep.add(original);
  for(const e of records){
   if(e.role==='first-hardcover'&&!isHC(original))keep.add(e);
   if(e.role==='first-paperback'&&(!isPB(original)||workId==='John Saul::The Blackstone Chronicles'))keep.add(e);
  }
 }
 for(let i=editions.length-1;i>=0;i--)if(!keep.has(editions[i]))editions.splice(i,1);
}

/* Scott's site-wide policy fixes (2026-12-20):
   1. Fiction only — nonfiction titles (memoir, essay, quotation, how-to,
      billiards, ESP, true crime, art/reference) are removed from the
      catalog, works, editions, descriptions and genre tags. Fiction
      collections, novellas, screenplays, poetry and the mixed
      Redemolished stay. Owned shelfId aliases in index.html are harmless
      and untouched.
   2. No trade paperbacks where a US mass-market edition exists — the
      paperback record shown is the first US mass-market edition. Trade
      paperbacks remain only where no mass-market edition ever existed,
      noted in the printing notes. */
{
 const removedNonfiction = {
 "Michael Crichton": [
  "Five Patients",
  "Jasper Johns",
  "Electronic Life",
  "Travels"
 ],
 "Arthur Herzog III": [
  "Smoking and the Public Interest",
  "The War-Peace Establishment",
  "The Church Trap",
  "McCarthy for President",
  "The B.S. Factor",
  "Vesco",
  "How to Write Almost Anything Better",
  "The Woodchipper Murder",
  "17 Days: The Katie Beers Story",
  "A Murder in Our Town"
 ],
 "Stephen King": [
  "Danse Macabre",
  "On Writing",
  "Faithful",
  "Guns"
 ],
 "Ingo Swann": [
  "To Kiss Earth Good-Bye",
  "Cosmic Art",
  "What Will Happen to You When the Soviets Take Over",
  "The Natural ESP",
  "Your Nostradamus Factor",
  "The Great Apparitions of Mary",
  "Penetration: The Question of Extraterrestrial and Human Telepathy",
  "Psychic Sexuality",
  "Secrets of Power, Volume I",
  "Secrets of Power, Volume II",
  "Reality Boxes and Other Black Holes in Human Consciousness",
  "The Wisdom Category",
  "Psychic Literacy: & the Coming Psychic Renaissance",
  "Preserving the Psychic Child",
  "Resurrecting the Mysterious: Ingo Swann's 'Great Lost Work'",
  "Stardust Highways: Ingo Swann's Art of Entertaining",
  "Why Do We Feel There Is More to Us Than We, or Anyone, Knows?"
 ],
 "Hank Searls": [
  "The Lost Prince: Young Joe, the Forgotten Kennedy"
 ],
 "Robert Byrne": [
  "Writing Rackets",
  "McGoorty: The Story of a Billiard Bum",
  "Mrs. Byrne's Dictionary of Unusual, Obscure, and Preposterous Words",
  "Byrne's Standard Book of Pool and Billiards",
  "Byrne's Treasury of Trick Shots in Pool and Billiards",
  "The 637 Best Things Anybody Ever Said",
  "Cat Scan",
  "The Other 637 Best Things Anybody Ever Said",
  "The Third 637 Best Things Anybody Ever Said",
  "Every Day Is Father's Day",
  "The Fourth 637 Best Things Anybody Ever Said",
  "Byrne's Advanced Technique in Pool and Billiards",
  "The Fifth 637 Best Things Anybody Ever Said",
  "Byrne's Wonderful World of Pool and Billiards",
  "Byrne's New Standard Book of Pool and Billiards",
  "Byrne's Complete Book of Pool Shots",
  "Behold My Shorts",
  "The 2,548 Wittiest Things Anybody Ever Said"
 ],
 "Alfred Bester": [
  "The Life and Death of a Satellite"
 ],
 "Dan Simmons": [
  "Going After the Rubber Chicken",
  "Summer Sketches",
  "Negative Spaces: Two Talks"
 ]
};
 const removedIds = new Set();
 for (const [author, titles] of Object.entries(removedNonfiction)) {
  for (const title of titles) removedIds.add(author + '::' + title);
  if (data[author]) data[author] = data[author].filter(b => !titles.includes(b[1]));
 }
 for (let i = works.length - 1; i >= 0; i--) if (removedIds.has(works[i].id)) works.splice(i, 1);
 for (let i = editions.length - 1; i >= 0; i--) if (removedIds.has(editions[i].workId)) editions.splice(i, 1);
 if (typeof bookDescriptions !== 'undefined') for (const id of removedIds) delete bookDescriptions[id];
 if (typeof additionalGenreTags !== 'undefined') {
  for (const id of removedIds) delete additionalGenreTags[id];
  const pool = additionalGenreTags["Robert Byrne::Byrne's Book of Great Pool Stories"];
  if (pool) delete pool.Nonfiction;
 }
 const setPaperback = (workId, fields) => {
  let e = editions.find(e => e.workId === workId && e.role === 'first-paperback')
       || editions.find(e => e.workId === workId && /paperback/i.test(e.format || ''));
  if (!e) { e = {id: workId + '::first-paperback', workId, role: 'first-paperback'}; editions.push(e); }
  Object.assign(e, fields, {format: 'Mass market paperback', country: 'United States', verification: 'source-reviewed'});
 };
 const swaps = {
 "Dan Simmons::Carrion Comfort": {
  "year": 1990,
  "publisher": "Warner Books",
  "isbn": "0-446-35920-3",
  "pages": 884,
  "source": "https://www.isfdb.org/cgi-bin/title.cgi?2279",
  "printingNote": "Oct 1990, $5.95, Don Brautigam skeleton cover. First US mass market; the UK Headline trade paperback (1990) is not shown per Scott\u2019s mass-market rule. The '1990 Bram Stoker Award Winner' line is correct on the first printing — the 1989 award was presented in 1990, before this October paperback."
 },
 "Dan Simmons::Hyperion": {
  "year": 1990,
  "publisher": "Bantam Spectra",
  "isbn": "0-553-28368-5",
  "pages": 482,
  "source": "https://www.isfdb.org/cgi-bin/title.cgi?1749",
  "printingNote": "Mar 1990, $4.95, Gary Ruddell cover. First US mass market; the simultaneous Doubleday Foundation trade paperback (1989) shared the hardcover art and is not shown. First-printing cover carries an Isaac Asimov's Science Fiction Magazine quote and no Hugo seal — the Hugo was won later in 1990, so seal copies are later printings under the same ISBN."
 },
 "Dan Simmons::The Fall of Hyperion": {
  "year": 1991,
  "publisher": "Bantam Spectra",
  "isbn": "0-553-28820-2",
  "pages": 517,
  "source": "https://isfdb.org/cgi-bin/title.cgi?1970",
  "printingNote": "Mar 1991, $5.95, Gary Ruddell cover. First US mass market; the Doubleday trade paperback (1990) is not shown. Mass-market cover reads 'The sequel to the Hugo Award-winning Hyperion' with white lettering — the grey-lettered 'sequel to Hyperion' design is the Doubleday hardcover/trade jacket."
 },
 "Dan Simmons::Prayers to Broken Stones": {
  "year": 1992,
  "publisher": "Bantam Spectra",
  "isbn": "0-553-29665-5",
  "pages": 403,
  "source": "https://www.isfdb.org/cgi-bin/title.cgi?36907",
  "printingNote": "May 1992, $5.99, Spectra Special Editions mass-market-size paperback, Gary Ruddell cover. First US mass market; UK Headline trade (1992) and later Bantam trade (1997) are not shown."
 },
 "Dan Simmons::Summer of Night": {
  "year": 1992,
  "publisher": "Warner Books",
  "isbn": "0-446-36266-2",
  "pages": 600,
  "source": "https://www.isfdb.org/cgi-bin/title.cgi?1083",
  "printingNote": "Mar 1992, $5.99, Peter Mueller cover (boys on bicycles seen through a curtained window; 'Award-winning author of Carrion Comfort'). First US mass market; the UK Headline trade paperback (1991) is not shown. Later printings reuse the ISBN with updated banners — the schoolhouse cover citing A Winter Haunting is the 2002 Aspect redesign, not the first."
 },
 "Dan Simmons::Children of the Night": {
  "year": 1993,
  "publisher": "Warner Books",
  "isbn": "0-446-36475-4",
  "pages": 453,
  "source": "https://www.isfdb.org/cgi-bin/title.cgi?2246",
  "printingNote": "Jun 1993, $5.99. First US mass market; the UK Headline trade paperback (1992) is not shown."
 },
 "Dan Simmons::The Hollow Man": {
  "year": 1993,
  "publisher": "Bantam Books",
  "isbn": "0-553-56350-5",
  "pages": 341,
  "source": "https://www.isfdb.org/cgi-bin/title.cgi?1771",
  "printingNote": "Oct 1993, $5.99, John Jude Palencar cover. First US mass market; the UK Headline trade paperback (1992) is not shown. First-printing banner reads 'Award-winning author of Hyperion and Summer of Night' — copies citing Endymion are later printings."
 },
 "Dan Simmons::Lovedeath": {
  "year": 1994,
  "publisher": "Warner Vision",
  "isbn": "0-446-60077-6",
  "pages": 354,
  "source": "https://www.isfdb.org/cgi-bin/pubs_not_in_series.cgi?1883+1",
  "printingNote": "Nov 1994, $5.99, John Jude Palencar cracked-statue cover. First US mass market; the UK Headline trade paperback (1993, neon-green lettering) is not shown."
 },
 "Dan Simmons::Fires of Eden": {
  "year": 1995,
  "publisher": "HarperPrism",
  "isbn": "0-06-105614-6",
  "pages": 408,
  "source": "https://www.isfdb.org/cgi-bin/pl.cgi?13733",
  "printingNote": "Sep 1995, $5.99, Rick Lieder cover. First US mass market; the UK Headline paperback (1995) is not shown."
 },
 "Dan Simmons::Endymion": {
  "year": 1996,
  "publisher": "Bantam Spectra",
  "isbn": "0-553-57294-6",
  "pages": 563,
  "source": "https://www.isfdb.org/cgi-bin/title.cgi?11",
  "printingNote": "Dec 1996, $5.99, Gary Ruddell cover. First US mass market; the UK Headline paperback (1996) is not shown. ISBN reused for later $6.50/$7.99 printings."
 },
 "Dan Simmons::The Rise of Endymion": {
  "year": 1998,
  "publisher": "Bantam Spectra",
  "isbn": "0-553-57298-9",
  "pages": 709,
  "source": "http://www.isfdb.org/cgi-bin/title.cgi?12",
  "printingNote": "Jul 1998, $6.50, Gary Ruddell cover. First US mass market; the UK Headline trade paperback (1997) is not shown."
 },
 "Dan Simmons::Ilium": {
  "year": 2005,
  "publisher": "HarperTorch",
  "isbn": "0-380-81792-6",
  "pages": 731,
  "source": "https://www.isfdb.org/cgi-bin/title.cgi?23854",
  "printingNote": "Jul 2005, $7.99, Gary Ruddell cover. First US mass market; the UK Gollancz trade paperback (2003) is not shown."
 },
 "Dan Simmons::Olympos": {
  "year": 2006,
  "publisher": "HarperTorch",
  "isbn": "0-380-81793-4",
  "pages": 891,
  "source": "https://www.publishersweekly.com/9780380978946",
  "printingNote": "Jul 2006. First US mass market; the UK Gollancz trade paperback (2005) is not shown."
 },
 "Dan Simmons::The Terror": {
  "year": 2009,
  "publisher": "Little, Brown",
  "isbn": "978-0-316-00807-5",
  "pages": 960,
  "source": "https://isfdb.org/cgi-bin/title.cgi?220141",
  "printingNote": "Jan 2009, $7.99. First US mass market; the Back Bay trade paperback (2007) and UK Bantam Press trade are not shown. Cover touts Drood, published the following month by the same publisher; no variant first-printing cover traced."
 },
 "Dan Simmons::Drood": {
  "year": 2011,
  "publisher": "Little, Brown",
  "isbn": "978-0-316-12061-6",
  "pages": 976,
  "source": "https://www.abebooks.com/book-search/isbn/9780316120616/",
  "printingNote": "Jan 2011, $9.99, silhouetted top-hat cover. First US mass market; the UK Quercus trade paperback (2009) and US trade paperback (2010) are not shown."
 },
 "Dan Simmons::Black Hills": {
  "year": 2011,
  "publisher": "Reagan Arthur / Little, Brown",
  "isbn": "978-0-316-18665-0",
  "pages": 640,
  "source": "https://www.abebooks.com/book-search/isbn/9780316186650/",
  "printingNote": "Dec 1, 2011, $9.99, block-letter BLACK HILLS cover. First US mass market; the UK Quercus trade paperback (2010) and the US trade paperback (red-script cover, reading-group guide) are not shown."
 },
 "Dan Simmons::Flashback": {
  "year": 2013,
  "publisher": "Reagan Arthur / Little, Brown",
  "isbn": "978-0-316-00697-2",
  "pages": 720,
  "source": "https://www.publishersweekly.com/978-0-316-00696-5",
  "printingNote": "Apr 30, 2013, $9.99. First US mass market; the UK Quercus trade paperback (2012) and US trade paperback (2012) are not shown."
 },
 "Michael Crichton::Twister": {
  "year": 1996,
  "publisher": "Ballantine Books",
  "isbn": "0345408330",
  "pages": 188,
  "source": "https://www.abebooks.com/first-edition/Twister-Original-Screenplay-Michael-Crichton-Anne-Marie/32200402416/bd",
  "printingNote": "Jul 1996 film-tie-in screenplay paperback; mass-market format (previously mislabeled trade)."
 },
 "Stephen King::Joyland": {
  "year": 2014,
  "publisher": "Hard Case Crime / Titan Books",
  "isbn": "9781781167694",
  "pages": 320,
  "source": "https://www.abebooks.com/book-search/isbn/9781781167694/",
  "printingNote": "May 2014 mass-market edition; the 2013 Hard Case Crime first issue was trade format and is not shown per Scott\u2019s mass-market rule."
 },
 "Stephen King::Later": {
  "year": 2026,
  "publisher": "Hard Case Crime / Titan Books",
  "isbn": "9781789098761",
  "pages": 272,
  "source": "https://www.abebooks.com/book-search/isbn/9781789098761/",
  "printingNote": "Jun 2026 mass-market edition, $8.99; the 2021 Hard Case Crime first issue was trade format and is not shown per Scott\u2019s mass-market rule."
 },
 "Hank Searls::Sounding": {
  "cover": null,
  "coverLabel": null,
  "year": 1985,
  "publisher": "Ballantine Books",
  "isbn": "0345325265",
  "pages": 280,
  "source": "https://www.abebooks.com/book-search/isbn/9780345325266/",
  "printingNote": "1985 mass-market edition; the 1982 Ballantine paperback (0345298667) was larger-format/trade and is not shown."
 },
 "Alfred Bester::The Deceivers": {
  "year": 1982,
  "publisher": "Tor Books",
  "isbn": "0523485247",
  "pages": 304,
  "source": "https://www.abebooks.com/book-search/isbn/0523485247/",
  "printingNote": "Apr 1982, $2.50, cover states \u201cFirst Mass-Market Publication!\u201d The Wallaby trade paperback original (1981) is not shown per Scott\u2019s mass-market rule."
 },
 "Alfred Bester::Golem100": {
  "year": 1981,
  "publisher": "Pocket Books / Timescape",
  "isbn": "0671820478",
  "pages": 392,
  "source": "https://www.isfdb.org/cgi-bin/title.cgi?1008",
  "printingNote": "Feb 1981 first US mass market; the Pan paperback shown previously was the UK edition."
 },
 "Frank Herbert::God Emperor of Dune": {
  "year": 1983,
  "publisher": "Berkley Books",
  "isbn": "0425062333",
  "pages": 423,
  "source": "https://www.abebooks.com/book-search/isbn/9780425062333/",
  "printingNote": "May 1983, $3.95, Vincent Di Fate cover. First domestic US mass market; Berkley international (1981) and trade paperback (1982) issues are not shown."
 },
 "Frank Herbert::Heretics of Dune": {
  "year": 1986,
  "publisher": "Berkley Books",
  "isbn": "0425087328",
  "pages": 471,
  "source": "https://isfdb.org/cgi-bin/title.cgi?1790",
  "printingNote": "Apr 1986, $4.50, John Schoenherr cover. First US mass market; the Berkley trade paperback (1985) is not shown."
 },
 "Frank Herbert::Direct Descent": {
  "year": 1981,
  "publisher": "Ace Books",
  "isbn": "0441149030",
  "pages": 186,
  "source": "https://www.abebooks.com/book-search/isbn/0441149030/",
  "printingNote": "Oct 1981, $1.95 mass-market edition; the 1980 Ace illustrated paperback was trade format and is not shown."
 },
 "Frank Herbert::Eye": {
  "year": 1987,
  "publisher": "Ace Books",
  "isbn": "0441223745",
  "pages": 328,
  "source": "https://www.abebooks.com/book-search/isbn/0441223745/",
  "printingNote": "Nov 1987 mass-market edition; the 1985 Berkley illustrated paperback was trade format and is not shown."
 }
};
 for (const [workId, fields] of Object.entries(swaps)) setPaperback(workId, fields);
 const keptTrade = [
 "Michael Crichton::Eruption",
 "Michael Crichton::A Murder in Hollywood",
 "Robin Cook::Night Shift",
 "Robin Cook::Manner of Death",
 "Robin Cook::Bellevue",
 "John Saul::The Blackstone Chronicles",
 "Arthur Herzog III::Make Us Happy",
 "Arthur Herzog III::Glad to Be Here",
 "Arthur Herzog III::The Village Buyers",
 "Arthur Herzog III::Icetopia",
 "Arthur Herzog III::Imortalon",
 "Arthur Herzog III::The Town That Moved to Mexico",
 "Arthur Herzog III::Body Parts",
 "Arthur Herzog III::The Third State",
 "Arthur Herzog III::Beyond Sci-Fi",
 "Arthur Herzog III::Polar Swap",
 "Arthur Herzog III::The Edge of Reality",
 "Stephen King::Cycle of the Werewolf",
 "Ingo Swann::Purple Fables: Quartet",
 "Ingo Swann::The Windy Song",
 "Ingo Swann::Master of Harmlessness",
 "Hank Searls::The Adventures of Mike Blair",
 "Hank Searls::The Complete Cases of Mike Blair",
 "Robert Byrne::Byrne's Book of Great Pool Stories",
 "Alfred Bester::Virtual Unrealities: The Short Fiction of Alfred Bester",
 "Alfred Bester::Psychoshop",
 "Alfred Bester::Redemolished",
 "Frank Herbert::Songs of Muad'Dib",
 "Frank Herbert::High-Opp",
 "Frank Herbert::A Game of Authors",
 "Frank Herbert::Angel's Fall",
 "Frank Herbert::A Thorn in the Bush",
 "Frank Herbert::Unpublished Stories",
 "Frank Herbert::The Collected Stories of Frank Herbert",
 "Dan Simmons::Worlds Enough & Time",
 "Dan Simmons::The Abominable",
 "Dan Simmons::The Fifth Heart"
];
 for (const workId of keptTrade) {
  const e = editions.find(e => e.workId === workId && e.role === 'first-paperback')
         || editions.find(e => e.workId === workId && /paperback/i.test(e.format || ''));
  if (e && !(e.printingNote || '').includes('No mass-market edition'))
   e.printingNote = ((e.printingNote ? e.printingNote + ' ' : '') + 'No mass-market edition; trade paperback shown.').trim();
 }
 for (const workId of keptTrade) {
  const e = editions.find(e => e.workId === workId && /paperback/i.test(e.format || ''));
  if (e && e.format === 'Paperback') e.format = 'Trade paperback';
 }
 const abominable = editions.find(e => e.workId === 'Dan Simmons::The Abominable' && e.role === 'first-paperback');
 if (abominable) Object.assign(abominable, {year: 2014, publisher: 'Back Bay Books', format: 'Trade paperback', country: 'United States', isbn: '978-0-316-19884-4', pages: 688, source: 'https://www.hachettebookgroup.com/products/meta/9780316198844/', printingNote: 'Dec 2, 2014, first US paperback (Back Bay trade). The UK Sphere trade paperback (Jan 2014, 9780751548709) is not shown. No mass-market edition; trade paperback shown.'});
 const bloodSong = editions.find(e => e.workId === 'Hank Searls::Blood Song' && /paperback/i.test(e.format || ''));
 if (bloodSong && !(bloodSong.printingNote || '').includes('unverified'))
  bloodSong.printingNote = ((bloodSong.printingNote ? bloodSong.printingNote + ' ' : '') + 'Ballantine paperback record unverified online; no mass-market edition confirmed.').trim();
 if (authorProfiles['Ingo Swann']) authorProfiles['Ingo Swann'].collector =
  "Star Fire is Swann's only SF novel: Dell mass-market paperback, May 1978, John Berkey cover, with a Souvenir Press hardcover and Sphere paperback the same year in the UK. Earlier he published three Olympia Press erotic novels (1971) as Defence Eakens and Hero Haubold. His fiction is rounded out by the fable collection Purple Fables: Quartet (1994) and two posthumous estate publications, the 1976-written novel The Windy Song (2020) and the novella Master of Harmlessness (2021), both trade paperbacks with no mass-market edition. Novelography lists his fiction only; his ESP/remote-viewing nonfiction is not catalogued here.";
 if (authorProfiles['Robert Byrne']) {
  authorProfiles['Robert Byrne'].bio = authorProfiles['Robert Byrne'].bio.replace(
   ' — alongside five 637 quotation collections, anthologies, and the billiards books that made him the best-known pool and carom teacher in English and a Billiard Congress of America Hall of Famer.',
   '. He also wrote quotation collections and the billiards books that made him the best-known pool and carom teacher in English and a Billiard Congress of America Hall of Famer; Novelography lists his fiction only.');
  authorProfiles['Robert Byrne'].collector = authorProfiles['Robert Byrne'].collector.replace(
   " Byrne's Standard Book of Pool and Billiards (1978) reused its paperback ISBN for the 1987 Updated Edition, so check for the banner. The 1,911 and 2,548 Best Things volumes are omnibuses of the 637 collections, not separate works.",
   " Byrne's Book of Great Pool Stories (1995), which he edited, collects thirty-one pool short stories from Pushkin and Tolstoy to Walter Tevis and Andrew Vachss; it is a trade paperback with no mass-market edition.");
 }
 if (authorProfiles['Arthur Herzog III']) authorProfiles['Arthur Herzog III'].bio =
  authorProfiles['Arthur Herzog III'].bio.replace(
   'A Stanford graduate and freelance magazine writer, he was also an early Eugene McCarthy campaign recruit, chronicled in McCarthy for President (1969).',
   'A Stanford graduate and freelance magazine writer, he was also an early Eugene McCarthy campaign recruit.').replace(
   'Later came computer-rule satire, true-crime books, and a final run of iUniverse novels and collections;',
   'Later came computer-rule satire and a final run of iUniverse novels and collections;');
 if (authorProfiles['Frank Herbert']) authorProfiles['Frank Herbert'].collector =
  authorProfiles['Frank Herbert'].collector.replace(
   'Berkley trade paperbacks of God Emperor and Heretics are scarcer than the mass markets.',
   'God Emperor and Heretics reached US mass market from Berkley in 1983 and 1986 after earlier trade paperbacks; the mass markets are the ones shown here.');
 if (authorProfiles['Dan Simmons']) authorProfiles['Dan Simmons'].collector =
  authorProfiles['Dan Simmons'].collector
   .replace('Doubleday Foundation hardcovers of Hyperion and The Fall of Hyperion, issued simultaneously with trade paperbacks — the Bantam mass markets are later.',
            'Doubleday Foundation hardcovers of Hyperion and The Fall of Hyperion; the Bantam Spectra mass markets followed in 1990 and 1991.')
   .replace('Several first paperbacks are UK Headline trade editions that beat the US mass markets, and limited editions',
            'UK Headline trade paperbacks often beat the US mass markets to print, but the US mass markets are the paperbacks shown here; limited editions')
   .replace('The later novels repeat the UK pattern: simultaneous Gollancz, Bantam Press, Quercus and Sphere trade paperbacks beat the US paperbacks, and Subterranean Press',
            'The later novels repeat the UK pattern — Gollancz, Bantam Press, Quercus and Sphere trade paperbacks beat the US mass markets, which are shown here where they exist (Worlds Enough & Time, The Abominable and The Fifth Heart never had one) — and Subterranean Press');
}

// Robin Cook reference-standard pass: complete fiction bibliography (43 novels), profile,
// descriptions, genres, first hardcover + first paperback records. Invasion and Abduction
// are US paperback originals whose first trade hardcovers are the UK Macmillan editions
// (Invasion 1997, Abduction 2002); earlier US book-club hardcovers are noted, not counted.
// Spasm/Bleed paperbacks
// not yet published; Night Shift onward trade-only (no mass market).
{
 const author="Robin Cook", id=t=>author+"::"+t;
 authorProfiles[author]={"years": "1940–", "location": "Naples, Florida, USA", "bio": "Born Robert Brian Cook on May 4, 1940, in Brooklyn and raised in Queens and Leonia, New Jersey, Cook studied chemistry at Wesleyan University, earned his medical degree from Columbia in 1966, and served as a Navy diving medical officer aboard USS Kamehameha, where he wrote The Year of the Intern underwater. After a Harvard ophthalmology residency he wrote Coma (1977) at night, the novel that created the modern medical thriller. Across more than forty novels — including the Jack Stapleton and Laurie Montgomery series — he has used suspense plots to press on the ethics and economics of medicine: organ supply, managed care, genetics, food safety, and profit over patients.", "collector": "The vintage trail runs Signet to Berkley to Putnam: Harcourt hardcover for The Year of the Intern, Little, Brown for Coma, then G. P. Putnam's Sons hardcovers from Sphinx onward. Early paperbacks are Signet mass markets with letter catalog numbers (Coma E7881, Sphinx E9194, Brain AE1260); from Outbreak the mass markets are Berkley's 0-425 ISBN block, though Penguin Random House now lists Putnam for many Berkley-era ISBNs — check the printed title page. Invasion and Abduction were US paperback originals; their first trade hardcovers are the UK Macmillan editions (Invasion 1997, Abduction 2002) — earlier US book-club, large-print, and omnibus hardcovers are not firsts. The same ISBN often carries redesigned covers and new banners, so check price, banner, and number line, not the number alone. Cook's mass markets run through Viral (2022); Night Shift onward are trade paperbacks with no mass-market edition. Sphinx was revised as Sphinx: Movie Edition (1981), not a separate novel.", "links": [["Official site — books", "https://robincook.com/books"], ["Official biography", "https://robincook.com/author"], ["Contemporary Authors biography and bibliography", "https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940"], ["Fantastic Fiction bibliography", "https://www.fantasticfiction.com/c/robin-cook/"], ["Wikipedia bibliography", "https://en.wikipedia.org/wiki/Robin_Cook_(novelist)"]]};
 const patch=(title,role,fields)=>{const workId=id(title);let e=editions.find(e=>e.workId===workId&&e.role===role);if(!e){e={id:workId+"::"+role,workId,role};editions.push(e);}Object.assign(e,fields,{verification:"source-reviewed"});};
 {const b=data[author].find(b=>b[1]==="The Year of the Intern");if(b)b[0]=1972;const w=works.find(w=>w.id===id("The Year of the Intern"));if(w)w.year=1972;}
 {const b=data[author].find(b=>b[1]==="Coma");if(b)b[0]=1977;const w=works.find(w=>w.id===id("Coma"));if(w)w.year=1977;}
 {const b=data[author].find(b=>b[1]==="Sphinx");if(b)b[0]=1979;const w=works.find(w=>w.id===id("Sphinx"));if(w)w.year=1979;}
 {const b=data[author].find(b=>b[1]==="Brain");if(b)b[0]=1981;const w=works.find(w=>w.id===id("Brain"));if(w)w.year=1981;}
 {const b=data[author].find(b=>b[1]==="Fever");if(b)b[0]=1982;const w=works.find(w=>w.id===id("Fever"));if(w)w.year=1982;}
 {const b=data[author].find(b=>b[1]==="Godplayer");if(b)b[0]=1983;const w=works.find(w=>w.id===id("Godplayer"));if(w)w.year=1983;}
 {const b=data[author].find(b=>b[1]==="Mindbend");if(b)b[0]=1985;const w=works.find(w=>w.id===id("Mindbend"));if(w)w.year=1985;}
 {const b=data[author].find(b=>b[1]==="Outbreak");if(b)b[0]=1987;const w=works.find(w=>w.id===id("Outbreak"));if(w)w.year=1987;}
 {const b=data[author].find(b=>b[1]==="Mortal Fear");if(b)b[0]=1988;const w=works.find(w=>w.id===id("Mortal Fear"));if(w)w.year=1988;}
 {const b=data[author].find(b=>b[1]==="Mutation");if(b)b[0]=1989;const w=works.find(w=>w.id===id("Mutation"));if(w)w.year=1989;}
 {const b=data[author].find(b=>b[1]==="Harmful Intent");if(b)b[0]=1990;const w=works.find(w=>w.id===id("Harmful Intent"));if(w)w.year=1990;}
 {const b=data[author].find(b=>b[1]==="Vital Signs");if(b)b[0]=1991;const w=works.find(w=>w.id===id("Vital Signs"));if(w)w.year=1991;}
 {const b=data[author].find(b=>b[1]==="Blindsight");if(b)b[0]=1992;const w=works.find(w=>w.id===id("Blindsight"));if(w)w.year=1992;}
 {const b=data[author].find(b=>b[1]==="Terminal");if(b)b[0]=1993;const w=works.find(w=>w.id===id("Terminal"));if(w)w.year=1993;}
 {const b=data[author].find(b=>b[1]==="Fatal Cure");if(b)b[0]=1994;const w=works.find(w=>w.id===id("Fatal Cure"));if(w)w.year=1994;}
 {const b=data[author].find(b=>b[1]==="Acceptable Risk");if(b)b[0]=1995;const w=works.find(w=>w.id===id("Acceptable Risk"));if(w)w.year=1995;}
 {const b=data[author].find(b=>b[1]==="Contagion");if(b)b[0]=1996;const w=works.find(w=>w.id===id("Contagion"));if(w)w.year=1996;}
 {const b=data[author].find(b=>b[1]==="Chromosome 6");if(b)b[0]=1997;const w=works.find(w=>w.id===id("Chromosome 6"));if(w)w.year=1997;}
 {const b=data[author].find(b=>b[1]==="Invasion");if(b)b[0]=1997;const w=works.find(w=>w.id===id("Invasion"));if(w)w.year=1997;}
 {const b=data[author].find(b=>b[1]==="Toxin");if(b)b[0]=1998;const w=works.find(w=>w.id===id("Toxin"));if(w)w.year=1998;}
 {const b=data[author].find(b=>b[1]==="Vector");if(b)b[0]=1999;const w=works.find(w=>w.id===id("Vector"));if(w)w.year=1999;}
 {const b=data[author].find(b=>b[1]==="Abduction");if(b)b[0]=2000;const w=works.find(w=>w.id===id("Abduction"));if(w)w.year=2000;}
 {const b=data[author].find(b=>b[1]==="Shock");if(b)b[0]=2001;const w=works.find(w=>w.id===id("Shock"));if(w)w.year=2001;}
 {const b=data[author].find(b=>b[1]==="Seizure");if(b)b[0]=2003;const w=works.find(w=>w.id===id("Seizure"));if(w)w.year=2003;}
 {const b=data[author].find(b=>b[1]==="Marker");if(b)b[0]=2005;const w=works.find(w=>w.id===id("Marker"));if(w)w.year=2005;}
 {const b=data[author].find(b=>b[1]==="Crisis");if(b)b[0]=2006;const w=works.find(w=>w.id===id("Crisis"));if(w)w.year=2006;}
 {const b=data[author].find(b=>b[1]==="Critical");if(b)b[0]=2007;const w=works.find(w=>w.id===id("Critical"));if(w)w.year=2007;}
 {const b=data[author].find(b=>b[1]==="Foreign Body");if(b)b[0]=2008;const w=works.find(w=>w.id===id("Foreign Body"));if(w)w.year=2008;}
 {const b=data[author].find(b=>b[1]==="Intervention");if(b)b[0]=2009;const w=works.find(w=>w.id===id("Intervention"));if(w)w.year=2009;}
 {const b=data[author].find(b=>b[1]==="Cure");if(b)b[0]=2010;const w=works.find(w=>w.id===id("Cure"));if(w)w.year=2010;}
 {const b=data[author].find(b=>b[1]==="Death Benefit");if(b)b[0]=2011;const w=works.find(w=>w.id===id("Death Benefit"));if(w)w.year=2011;}
 {const b=data[author].find(b=>b[1]==="Nano");if(b)b[0]=2012;const w=works.find(w=>w.id===id("Nano"));if(w)w.year=2012;}
 {const b=data[author].find(b=>b[1]==="Cell");if(b)b[0]=2014;const w=works.find(w=>w.id===id("Cell"));if(w)w.year=2014;}
 {const b=data[author].find(b=>b[1]==="Host");if(b)b[0]=2015;const w=works.find(w=>w.id===id("Host"));if(w)w.year=2015;}
 {const b=data[author].find(b=>b[1]==="Charlatans");if(b)b[0]=2017;const w=works.find(w=>w.id===id("Charlatans"));if(w)w.year=2017;}
 {const b=data[author].find(b=>b[1]==="Pandemic");if(b)b[0]=2018;const w=works.find(w=>w.id===id("Pandemic"));if(w)w.year=2018;}
 {const b=data[author].find(b=>b[1]==="Genesis");if(b)b[0]=2019;const w=works.find(w=>w.id===id("Genesis"));if(w)w.year=2019;}
 {const b=data[author].find(b=>b[1]==="Viral");if(b)b[0]=2021;const w=works.find(w=>w.id===id("Viral"));if(w)w.year=2021;}
 {const b=data[author].find(b=>b[1]==="Night Shift");if(b)b[0]=2022;const w=works.find(w=>w.id===id("Night Shift"));if(w)w.year=2022;}
 {const b=data[author].find(b=>b[1]==="Manner of Death");if(b)b[0]=2023;const w=works.find(w=>w.id===id("Manner of Death"));if(w)w.year=2023;}
 {const b=data[author].find(b=>b[1]==="Bellevue");if(b)b[0]=2024;const w=works.find(w=>w.id===id("Bellevue"));if(w)w.year=2024;}
 {const b=data[author].find(b=>b[1]==="Spasm");if(b)b[0]=2025;const w=works.find(w=>w.id===id("Spasm"));if(w)w.year=2025;}
 {const b=data[author].find(b=>b[1]==="Bleed");if(b)b[0]=2026;const w=works.find(w=>w.id===id("Bleed"));if(w)w.year=2026;}
 {const b=data[author].find(b=>b[1]==="Outbreak");if(b&&!b[2])b[2]="Marissa Blumenthal #1";const b2=data[author].find(b=>b[1]==="Vital Signs");if(b2&&!b2[2])b2[2]="Marissa Blumenthal #2";}
 Object.assign(bookDescriptions,Object.fromEntries(Object.entries({"The Year of the Intern": "Young Dr. Peters endures a brutal first year of hospital internship, ground down by exhaustion, hierarchy, and the suffering around him. Cook's semi-autobiographical first novel about the making of a doctor.", "Coma": "Medical student Susan Wheeler investigates why healthy patients at Boston Memorial are left comatose after routine surgery. Her trail leads to a black-market organ-harvesting conspiracy.", "Sphinx": "Archaeologist Erica Baron stumbles on clues to an unplundered pharaoh's tomb in Egypt. Antiquities traffickers will kill to keep the treasure — and her discovery — to themselves.", "Brain": "Two doctors at a huge medical center uncover patients whose brains are being harvested for computer-linked experiments. The conspiracy reaches into the institution's own leadership.", "Fever": "Cancer researcher Charles Martel traces his daughter Michelle's leukemia to benzene dumping by the corporation that owns his institute. His fight to expose it turns deadly.", "Godplayer": "Pathology resident Cassandra Cassidy investigates eighteen cardiac patients who died after surgery by her husband's team. Someone is killing them with lethal IVs — and framing the surgeon.", "Mindbend": "Medical student Adam Schonberg takes a sales job at Arolen Pharmaceuticals and finds doctors being brainwashed through its Julian Clinic. His pregnant wife Jennifer becomes the next target.", "Outbreak": "CDC epidemiologist Marissa Blumenthal tracks Ebola outbreaks erupting at HMO clinics across the country. The trail leads to doctors conspiring to destroy prepaid health care.", "Mortal Fear": "Dr. Jason Howard investigates middle-aged patients dying of rapid aging at a Boston clinic. Genetic aging research and the economics of euthanasia collide.", "Mutation": "Dr. Victor Frank genetically engineers a 'perfect' son and has him carried by a surrogate. The child grows into something brilliant and dangerous.", "Harmful Intent": "Anesthesiologist Jeffrey Rhodes is framed after a mother dies in childbirth under his care. A fugitive, he must expose a lethal drug-tampering plot to clear himself.", "Vital Signs": "Marissa Blumenthal investigates an infertility clinic whose IVF successes hide a sterilization conspiracy. The trail runs from Boston to Australia, Hong Kong, and China.", "Blindsight": "New York forensic pathologist Laurie Montgomery, in her series debut alongside Jack Stapleton, probes a string of yuppie cocaine-overdose deaths. The trail leads toward the mob and a compromised ophthalmologist.", "Terminal": "Medical student Sean Murphy interns at Miami's Forbes Clinic, famed for brain-cancer remissions, and with nurse Janet Reardon uncovers faked research and the sinister backers hunting them.", "Fatal Cure": "Married doctors David and Angela Wilson join a Vermont hospital where managed-care pressure, suspicious deaths, harassment and a killer close in on them.", "Acceptable Risk": "Neuroscientist Edward Armstrong, investigating a Salem-linked mold theory, develops a designer antidepressant and tests it on his own team, with dangerous behavioral effects.", "Contagion": "Forensic pathologist Jack Stapleton investigates lethal infections striking costly HMO subscribers and uncovers a managed-care conspiracy spreading disease.", "Chromosome 6": "A mob boss's corpse vanishes and reappears mutilated and missing its liver; Jack Stapleton and Laurie Montgomery trace a genetic-engineering organ operation involving bonobos in Africa.", "Invasion": "Black discs falling from the sky sting people and switch on latent alien DNA, transforming them into a telepathic collective while a few uninfected people hunt for a cure.", "Toxin": "Cardiac surgeon Kim Reggis loses his daughter to E. coli-contaminated fast-food beef and traces slaughterhouse and regulatory complicity while becoming a target himself.", "Vector": "A former Soviet bioweapons technician tests anthrax attacks in New York while Jack Stapleton and Laurie Montgomery race to stop a far larger release.", "Abduction": "An oceanographer's submersible expedition reaches Saranta, a hidden undersea colony beneath the Atlantic whose inhabitants are not quite human.", "Shock": "Graduate students Deborah Cochrane and Joanna Meissner donate eggs to an exclusive fertility clinic, infiltrate it, and uncover stem-cell and cloning research endangering the donors.", "Seizure": "Stem-cell researcher Daniel Lowell clashes with an anti-cloning senator who secretly seeks a Parkinson's treatment derived from Shroud of Turin material, with seizure-inducing fallout.", "Marker": "Laurie Montgomery and Jack Stapleton investigate deaths of young, healthy patients after routine surgery while Laurie learns she carries a breast-cancer gene marker.", "Crisis": "Boston concierge doctor Craig Bowman is sued for malpractice after a patient's death; his brother-in-law Jack Stapleton pushes for exhumation and uncovers a dangerous truth.", "Critical": "Laurie Montgomery investigates drug-resistant staph deaths at three for-profit Angels Healthcare hospitals just as the company prepares to go public and Jack faces surgery there.", "Foreign Body": "UCLA medical student Jennifer Hernandez flies to New Delhi after her grandmother dies following hip surgery there, and finds a pattern of unexplained deaths among medical tourists. Laurie Montgomery and Jack Stapleton help her untangle Indian hospital cover-ups from an American insurer happy to see the foreign competition discredited.", "Intervention": "With his infant son facing neuroblastoma, Jack Stapleton investigates a death linked to chiropractic treatment and the world of alternative medicine. Meanwhile two college friends — an archaeologist and the archbishop of New York — fight over skeletal remains that could rewrite church history.", "Cure": "Laurie Montgomery returns to the medical examiner's office and draws the death of a CIA agent tied to a patent on pluripotent stem cells. Rival biotech firms and organized crime close in, and her young son is kidnapped to force her hand.", "Death Benefit": "Columbia medical student Pia Grazdani joins a Nobel laureate's lab growing replacement organs from stem cells. A firm that securitizes life-insurance policies sees cheap organs as a threat to its business and moves to stop the research.", "Nano": "Pia Grazdani takes a job at a Colorado nanotechnology institute building microscopic medical robots. Secret funding and signs of human experimentation suggest the institute's real backers have plans beyond curing disease.", "Cell": "Radiology resident George Wilson watches his fiancee and several patients die while beta-testing a smartphone physician app. He suspects the software was hacked — and that someone official wants the deaths buried.", "Host": "Fourth-year medical student Lynn Pierce investigates after her boyfriend is left brain-dead by routine surgery at a for-profit hospital chain. A pattern of anesthetic disasters points to patients being used for something far worse than cost-cutting.", "Charlatans": "Boston Memorial chief resident Noah Rothauser probes a run of anesthesia deaths that pit a star surgeon against an anesthesiologist with a hidden online life. The deeper he digs, the more the hospital's own politics look like the disease.", "Pandemic": "A young woman collapses on a New York subway and Jack Stapleton finds she carries a transplanted heart whose DNA matches the heart itself. The trail leads into CRISPR gene editing and an underground market in organs.", "Genesis": "A pregnant social worker's apparent overdose does not add up, and Laurie Montgomery and resident Aria Nichols turn to an ancestry DNA database to identify the baby's father. The search becomes a fight over genetic privacy — and a hunt for a killer.", "Viral": "On Cape Cod in the COVID era, Brian and Emma Murphy's marriage is already strained when Emma is bitten by an Asian tiger mosquito carrying a rare, deadly virus. Getting her treated means fighting a profit-driven healthcare system at every step.", "Night Shift": "Laurie's friend Dr. Sue Passero is found dead in a hospital parking garage, and Jack Stapleton investigates against the rules. The killer seems to be working inside the hospital — and watching the investigation.", "Manner of Death": "Recovering from a near-death confrontation, Jack Stapleton mentors pathology resident Ryan Sullivan through a string of apparent suicides that look staged. The deaths trace back toward a cancer-diagnostics company with much to hide.", "Bellevue": "First-year surgical resident Michael 'Mitt' Fuller starts at Bellevue, where his family has generations of history, and begins seeing a girl in a bloodstained dress no one else can see. Patient deaths and the abandoned psychopathic hospital next door pull him into the institution's buried sins.", "Spasm": "With Laurie temporarily stepped down as chief medical examiner, Jack is pulled to the Adirondack town of Essex Falls by an old classmate. A pest-control worker's death and cases of rapidly progressive dementia suggest something engineered — and a body disappears before it can be examined.", "Bleed": "Jack Stapleton helps a former ophthalmology colleague sued over a sepsis death after cataract surgery, at a hospital just bought by a private-equity firm run by the man who ruined Jack's own practice. Dozens of other infectious deaths say the lawsuit is the least of it."}).map(([t,d])=>[id(t),d])));
 Object.assign(additionalGenreTags,Object.fromEntries(Object.entries({"The Year of the Intern": {"Medical Fiction": []}, "Coma": {"Science Thriller": ["Medical"]}, "Sphinx": {"Adventure": ["Archaeological"], "Thriller": []}, "Brain": {"Science Thriller": ["Medical", "Technological"]}, "Fever": {"Science Thriller": ["Medical", "Ecological"]}, "Godplayer": {"Science Thriller": ["Medical"]}, "Mindbend": {"Science Thriller": ["Medical", "Pharmaceutical"]}, "Outbreak": {"Science Thriller": ["Medical", "Biological"]}, "Mortal Fear": {"Science Thriller": ["Medical"]}, "Mutation": {"Science Thriller": ["Medical", "Genetic Engineering"]}, "Harmful Intent": {"Science Thriller": ["Medical"]}, "Vital Signs": {"Science Thriller": ["Medical"]}, "Blindsight": {"Mystery": [], "Science Thriller": ["Medical"]}, "Terminal": {"Science Thriller": ["Medical"]}, "Fatal Cure": {"Science Thriller": ["Medical"]}, "Acceptable Risk": {"Science Thriller": ["Medical", "Pharmaceutical"]}, "Contagion": {"Disaster Thriller": ["Biological"], "Science Thriller": ["Medical", "Biological"]}, "Chromosome 6": {"Science Thriller": ["Medical", "Genetic Engineering"]}, "Invasion": {"Science Fiction": [], "Science Thriller": ["Biological"]}, "Toxin": {"Science Thriller": ["Medical", "Ecological"]}, "Vector": {"Science Thriller": ["Medical", "Biological"]}, "Abduction": {"Adventure": [], "Science Fiction": []}, "Shock": {"Science Thriller": ["Medical", "Genetic Engineering"]}, "Seizure": {"Science Thriller": ["Medical", "Genetic Engineering"]}, "Marker": {"Science Thriller": ["Medical", "Genetic Engineering"]}, "Crisis": {"Science Thriller": ["Medical"]}, "Critical": {"Science Thriller": ["Medical", "Biological"]}, "Foreign Body": {"Science Thriller": ["Medical"], "Thriller": []}, "Intervention": {"Science Thriller": ["Medical"], "Thriller": [], "Mystery": []}, "Cure": {"Science Thriller": ["Medical", "Genetic Engineering"], "Thriller": []}, "Death Benefit": {"Science Thriller": ["Medical", "Genetic Engineering"], "Thriller": []}, "Nano": {"Science Thriller": ["Medical", "Technological"], "Thriller": []}, "Cell": {"Science Thriller": ["Medical", "Technological"], "Thriller": []}, "Host": {"Science Thriller": ["Medical"], "Thriller": []}, "Charlatans": {"Science Thriller": ["Medical", "Technological"], "Thriller": [], "Mystery": []}, "Pandemic": {"Science Thriller": ["Medical", "Biological", "Genetic Engineering"], "Disaster Thriller": ["Biological"]}, "Genesis": {"Science Thriller": ["Medical", "Genetic Engineering"], "Thriller": [], "Mystery": []}, "Viral": {"Science Thriller": ["Medical", "Biological"], "Disaster Thriller": ["Biological"]}, "Night Shift": {"Science Thriller": ["Medical"], "Thriller": [], "Mystery": []}, "Manner of Death": {"Science Thriller": ["Medical"], "Thriller": [], "Mystery": []}, "Bellevue": {"Science Thriller": ["Medical"], "Horror": ["Supernatural"]}, "Spasm": {"Science Thriller": ["Medical", "Biological"], "Disaster Thriller": ["Biological"], "Thriller": []}, "Bleed": {"Science Thriller": ["Medical"], "Thriller": []}}).map(([t,g])=>[id(t),g])));
 patch("The Year of the Intern","original-candidate",{"year": 1972, "publisher": "Harcourt Brace Jovanovich", "format": "Hardcover", "country": "US", "pages": 246, "printingNote": "First edition.", "source": "https://www.encyclopedia.com/arts/educational-magazines/cook-robin-1940", "isbn": "0-15-199740-3"});
 patch("The Year of the Intern","first-paperback",{"year": 1973, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": null, "printingNote": "First Signet printing September 1973 (Biblio seller). Cover price unverified. Later Signet ISBNs 0-451-07674-5, 0-451-13133-9, 0-451-14981-5 and the 320pp reset 0-451-16555-1 are reprints; PRH backdates the reset ISBN to Sept 1973.", "source": "https://www.abebooks.com/9780451055996/Year-Intern-Cook-Robin-0451055993/plp", "isbn": "0-451-05599-3"});
 patch("Coma","original-candidate",{"year": 1977, "publisher": "Little, Brown", "format": "Hardcover", "country": "US", "pages": 306, "printingNote": "March 1977, $8.95, cover by Paul Bacon.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?430931", "isbn": "0-316-15510-1"});
 patch("Coma","first-paperback",{"year": 1977, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 309, "printingNote": "December 1977, cover price $2.50 (ISFDB; visible on cover). Movie tie-in ISBN 0-451-08202-8 is a separate later issue.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?9+1510", "isbn": "0-451-07881-0", "catalogNumber": "E7881"});
 patch("Sphinx","original-candidate",{"year": 1979, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 323, "printingNote": "May 23, 1979, $10.95.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510", "isbn": "0-399-12328-8"});
 patch("Sphinx","first-paperback",{"year": 1980, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 313, "printingNote": "May 1980, cover price $2.95, cover by Ron Walotsky (ISFDB). Revised 'Sphinx: Movie Edition' (NAL, 1981) and Signet 0-451-15949-7 are later.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?9+1510", "isbn": "0-451-09194-9", "catalogNumber": "E9194"});
 patch("Brain","original-candidate",{"year": 1981, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 283, "printingNote": "February 1981, cover by Gillian Hills (ISFDB). Some bibliographies list 1980; ISFDB/Encyclopedia.com/SFE support 1981.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510", "isbn": "0-399-12563-9"});
 patch("Brain","first-paperback",{"year": 1982, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 307, "printingNote": "January 1982, cover price $3.95 (visible on cover). Existing catalog ISBN 9780451157973 (0-451-15797-4) is a later reissue with redesigned cover.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?9+1510", "isbn": "0-451-11260-1", "catalogNumber": "AE1260"});
 patch("Fever","original-candidate",{"year": 1982, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 365, "printingNote": "February 1982, $13.95, cover by Janet Watt (ISFDB). Existing catalog record lacked the ISBN.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510", "isbn": "0-399-12637-6"});
 patch("Fever","first-paperback",{"year": 1983, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 310, "printingNote": "January 1983, cover price $3.95 (ISFDB; visible on cover).", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?9+1510", "isbn": "0-451-11993-2", "catalogNumber": "AE1993"});
 patch("Godplayer","original-candidate",{"year": 1983, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 368, "printingNote": "1983, $14.95. A junk-site claim of 'Signet paperback original, no hardcover' is false.", "source": "https://www.kaliber38.de/autoren/robin_cook/robin_cook_godplayer.htm", "isbn": "0-399-12764-X"});
 patch("Godplayer","first-paperback",{"year": 1984, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 319, "printingNote": "June 1984, cover price U.S. $4.50 / Canada $4.95 (visible on cover). Existing catalog ISBN 0-451-15728-1 is a later printing.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?9+1510", "isbn": "0-451-12950-4", "catalogNumber": "AE2950"});
 patch("Mindbend","original-candidate",{"year": 1985, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 368, "printingNote": "March 20, 1985, $15.95, cover by Norman Walker.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510", "isbn": "0-399-12966-9"});
 patch("Mindbend","first-paperback",{"year": 1986, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 351, "printingNote": "'First Signet Printing, January, 1986', cover price U.S. $4.95 / Canada $5.95 (ISFDB publication record 580408).", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?580408+c", "isbn": "0-451-14108-3", "catalogNumber": "AE4108"});
 patch("Outbreak","original-candidate",{"year": 1987, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 366, "printingNote": "January 1987, $17.95, cover by Don Brautigam.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510", "isbn": "0-399-13187-6"});
 patch("Outbreak","first-paperback",{"year": 1988, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 352, "printingNote": "February 1, 1988 (PRH; imprint is Berkley though PRH metadata says Putnam). First-printing cover price unverified — not asserted.", "source": "https://www.penguinrandomhouse.com/books/334619/outbreak-by-robin-cook/", "isbn": "0-425-10687-X"});
 patch("Mortal Fear","original-candidate",{"year": 1988, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 364, "printingNote": "January 1988, $17.95, cover by Don Brautigam; number line 1–10, date code 8801 (ISFDB pl 453139). Wikipedia article's 1989/UK ISBN data is wrong for the US first.", "source": "http://isfdb.org/cgi-bin/pl.cgi?453139", "isbn": "0-399-13318-6"});
 patch("Mortal Fear","first-paperback",{"year": 1989, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 364, "printingNote": "February 1989, cover price $4.95 (ISFDB).", "source": "https://www.isfdb.org/cgi-bin/title.cgi?19263+1", "isbn": "0-425-11388-4"});
 patch("Mutation","original-candidate",{"year": 1989, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 367, "printingNote": "January 1989, $18.95, cover by Don Brautigam.", "source": "https://www.publishersweekly.com/9780399134029", "isbn": "0-399-13402-6"});
 patch("Mutation","first-paperback",{"year": 1990, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 352, "printingNote": "US first paperback February 1990 (1st printing confirmed by seller listing). ISFDB's Oct 1989 Berkley 0-425-11999-8 ($4.95, 338pp) is the International Edition, earlier but not the US first — do not substitute. US cover price unverified.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?92+1510", "isbn": "0-425-11965-3"});
 patch("Harmful Intent","original-candidate",{"year": 1990, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 400, "printingNote": "January 1990, $18.95, cover by Don Brautigam.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510", "isbn": "0-399-13481-6"});
 patch("Harmful Intent","first-paperback",{"year": 1991, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 368, "printingNote": "February 1991, $5.95 U.S. ($7.50 Canada), first printing \u2014 number line 10\u20131 on Scott\u2019s copy; cover illustration copyright 1989 by Dan Brautigam (as printed). Banner: \u2018The terrifying New York Times bestseller! By the author of Mutation and Vital Signs.\u2019 Cover photo: Scott\u2019s copy.", "source": "https://www.biblio.com/book/harmful-intent-robin-cook/d/1522928547", "isbn": "0-425-12546-7"});
 patch("Vital Signs","original-candidate",{"year": 1991, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 396, "printingNote": "January 1991, $21.95, cover by Don Brautigam (ISFDB/PW; Encyclopedia.com's 1990 is superseded).", "source": "https://www.publishersweekly.com/9780399135750", "isbn": "0-399-13575-8"});
 patch("Vital Signs","first-paperback",{"year": 1992, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 352, "printingNote": "February 1, 1992; seller: 'First Paperback Edition, First Printing February 1992… Published by Berkley Books… Variant cover from reprint.' Existing catalog publisher 'G. P. Putnam's Sons' is PRH metadata error — correct to Berkley.", "source": "https://www.biblio.com/book/vital-signs-mass-market-paperback-cook/d/1523179566", "isbn": "0-425-13176-9"});
 patch("Blindsight","original-candidate",{"year": 1992, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 429, "printingNote": "January 6, 1992, $21.95, cover by Don Brautigam. Existing catalog year 1991 is the copyright year — correct to 1992.", "source": "https://www.publishersweekly.com/9780399136450", "isbn": "0-399-13645-2"});
 patch("Blindsight","first-paperback",{"year": 1993, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 352, "printingNote": "February 1, 1993. Cover price unverified.", "source": "https://www.penguinrandomhouse.com/books/334975/blindsight-by-robin-cook/", "isbn": "0-425-13619-1"});
 patch("Terminal","original-candidate",{"year": 1993, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 445, "printingNote": "First edition, $21.95; pub date Jan 4, 1993 (Kirkus/LOC c1993), some sellers list Dec 1992 shipping. Catalog year 1992 should be corrected to 1993. ISFDB 321pp is book-club contamination.", "source": "https://www.kirkusreviews.com/book-reviews/robin-cook/terminal/", "isbn": "0399137718"});
 patch("Terminal","first-paperback",{"year": 1994, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 370, "printingNote": "First paperback, Feb 1994, $5.99, cover by Don Brautigam. Catalog's 1996 ISBN 9780425140949 is a later reprint, not first.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?92+1510", "isbn": "0425140946"});
 patch("Fatal Cure","original-candidate",{"year": 1994, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 447, "printingNote": "First edition Jan 1994, $22.95, full number line on signed copies; copyright 1993 and a UK Macmillan 1993 hardcover explain 1993 dates elsewhere.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?990798", "isbn": "039913879X"});
 patch("Fatal Cure","first-paperback",{"year": 1995, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 449, "printingNote": "First paperback Feb 1995, $6.99; retail records sometimes say 464pp.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?92+1510", "isbn": "0425145638"});
 patch("Acceptable Risk","original-candidate",{"year": 1995, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 406, "printingNote": "First edition Jan 1995, $23.95.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510", "isbn": "0399139710"});
 patch("Acceptable Risk","first-paperback",{"year": 1996, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 388, "printingNote": "First paperback Feb 1996; Biblio seller quotes number line ending '3 2 1 First Paperback Edition, First Printing February 1996'. Alternate ISBN 0425153967 in retail data treated as duplicate/export record. Cover price unverified.", "source": "https://www.biblio.com/book/acceptable-risk-medical-thriller-cook-robin/d/1615656345", "isbn": "0425151867"});
 patch("Contagion","original-candidate",{"year": 1996, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 434, "printingNote": "First edition Jan 1996, $24.95, full number line (signed copy dated Jan 18, 1996). Catalog year 1995 (copyright year) should be corrected to 1996.", "source": "https://www.abebooks.com/signed-first-edition/Contagion-Robin-Cook-Putnam-Adult-January/32334359066/bd", "isbn": "0399141065"});
 patch("Contagion","first-paperback",{"year": 1996, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 496, "printingNote": "First paperback Dec 1996; cover price unverified. Some retail records mislabel it reissue.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?92+1510", "isbn": "0425155943"});
 patch("Chromosome 6","original-candidate",{"year": 1997, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 461, "printingNote": "First edition Mar 1997.", "source": "https://www.abebooks.com/first-edition/Chromosome-6-Robin-Cook-Putnam-Sons/14781997234/bd", "isbn": "039914207X"});
 patch("Chromosome 6","first-paperback",{"year": 1998, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 460, "printingNote": "First paperback Apr 1998; page counts vary 456-484 across sources, cover price unverified.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?92+1510", "isbn": "0425161242"});
 patch("Invasion","original-candidate",{"year": 1997, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 338, "printingNote": "Paperback original, first printing Apr 1997 (number line quoted by Biblio seller), $6.99 per ISFDB (PW lists $7.99/352pp). Later printing history confirms Berkley mass-market Apr 1997, premium reprint Nov 2007.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?574257", "isbn": "0425155404"});
 patch("Invasion","first-hardcover",{"year": 1997, "publisher": "Macmillan", "format": "Hardcover", "country": "UK", "pages": 393, "printingNote": "First trade hardcover, Macmillan UK, 7 Nov 1997; cover price unverified. The US edition was a Berkley paperback original (Apr 1997); the earlier US hardcover was the SFBC book-club edition, Aug 1997, ISBN 1-56865-286-0 — not a trade first. Retail data often mis-credits this ISBN to Berkley. Jacket not yet traced: the one AbeBooks seller photo under this ISBN shows the US Berkley/SFBC jacket ('First time in print!' / NBC banner), not the Macmillan jacket, so no cover is shown rather than the wrong one.", "source": "https://www.abebooks.co.uk/Invasion-Cook-Robin-Macmillan/32539867932/bd", "isbn": "0333733819", "date": "1997-11-07"});
 patch("Toxin","original-candidate",{"year": 1998, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 357, "printingNote": "First edition Mar 1998, $24.95 (some records 356pp).", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510", "isbn": "0399143165"});
 patch("Toxin","first-paperback",{"year": 1999, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 432, "printingNote": "First paperback Feb 1999, $7.99 (author site says 448pp).", "source": "https://robincook.com/product/toxin", "isbn": "0425166619"});
 patch("Vector","original-candidate",{"year": 1999, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 404, "printingNote": "First edition Mar 1999, $24.95; PW lists 416pp.", "source": "https://www.publishersweekly.com/9780399144714", "isbn": "0399144714"});
 patch("Vector","first-paperback",{"year": 2000, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 395, "printingNote": "First paperback Jan 2000; author site lists 416pp, cover price unverified.", "source": "https://robincook.com/product/vector", "isbn": "0425172996"});
 patch("Abduction","original-candidate",{"year": 2000, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 404, "printingNote": "Paperback original Nov 2000, $7.99, cover by Danilo Ducak (author site 416pp).", "source": "https://www.publishersweekly.com/978-0-425-17736-5", "isbn": "042517736X"});
 patch("Abduction","first-hardcover",{"year": 2002, "publisher": "Macmillan", "format": "Hardcover", "country": "UK", "pages": 409, "printingNote": "First trade hardcover, Macmillan UK, 24 May 2002, £16.99 (Locus: first UK edition). The US edition was a Berkley paperback original (Nov 2000); the earlier US hardcover was the book-club edition, 2000, ISBN 0-7394-1374-6 — not a trade first. Jacket design verified against an AbeBooks seller photo of the Macmillan hardcover.", "source": "https://www.locusmag.com/index/yr2002/b11.htm", "isbn": "0333738845", "date": "2002-05-24"});
 patch("Shock","original-candidate",{"year": 2001, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 370, "printingNote": "First edition Aug 2001, $24.95; PW lists 368pp.", "source": "https://www.publishersweekly.com/9780399146008", "isbn": "0399146008"});
 patch("Shock","first-paperback",{"year": 2002, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 352, "printingNote": "First paperback Sep 2002, $7.99. Catalog publisher 'Putnam' is wrong; Berkley. Later ISBN 9780307348104 is a reprint.", "source": "https://www.publishersweekly.com/9780399146008", "isbn": "042518286X"});
 patch("Seizure","original-candidate",{"year": 2003, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 454, "printingNote": "First edition Jul 2003, $24.95; page counts vary (retail 464, PW 480).", "source": "https://www.publishersweekly.com/9780399148767", "isbn": "0399148760"});
 patch("Seizure","first-paperback",{"year": 2004, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 448, "printingNote": "First paperback Oct 5, 2004, $7.99 (PW paperback bestseller debut Oct 18, 2004 at $7.99). Catalog publisher 'Putnam' wrong. Alternate ISBN 042518966X dated Jan 2004 in retail data treated as unused/duplicate record.", "source": "https://www.penguinrandomhouse.com/books/286684/seizure-by-robin-cook/", "isbn": "0425197948"});
 patch("Marker","original-candidate",{"year": 2005, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 544, "printingNote": "First edition May 24, 2005, $25.95; some records list 406pp.", "source": "https://www.publishersweekly.com/9780399152931", "isbn": "0399152938"});
 patch("Marker","first-paperback",{"year": 2006, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 658, "printingNote": "First paperback Jul 25, 2006, $9.99; Berkley 'premium' taller mass-market format (c.7.5in), the first/only US paperback format, so counted as Mass Market, not trade. Pages also listed 672.", "source": "https://www.penguinrandomhouse.com/books/291321/marker-by-robin-cook/", "isbn": "042520734X"});
 patch("Crisis","original-candidate",{"year": 2006, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 468, "printingNote": "First edition Jul/Aug 2006, $25.95, viii+468pp.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?715049", "isbn": "0399153578"});
 patch("Crisis","first-paperback",{"year": 2007, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 560, "printingNote": "First paperback Aug 7, 2007, $9.99, viii+560pp; Berkley premium taller mass-market (ISFDB classes by height as trade; counted Mass Market as with Marker/Critical). UK Pan paperback Jul 2007 not used.", "source": "https://www.penguinrandomhouse.com/books/298208/crisis-by-robin-cook/", "isbn": "0425216578"});
 patch("Critical","original-candidate",{"year": 2007, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 452, "printingNote": "First edition Aug 7, 2007, $25.95; PW/retail list 464pp.", "source": "https://publishersweekly.com/9780399154232", "isbn": "039915423X"});
 patch("Critical","first-paperback",{"year": 2008, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 544, "printingNote": "First paperback Aug 26, 2008, $9.99; PRH explicitly Mass Market Paperback, premium dimensions. Catalog publisher 'Putnam' wrong.", "source": "https://www.penguinrandomhouse.com/books/298209/critical-by-robin-cook/paperback/", "isbn": "0425222888"});
 patch("Foreign Body","original-candidate",{"year": 2008, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 448, "printingNote": "AbeBooks edition details: Putnam Adult, edition number 1, 448 pp; library description viii + 436 pp. First-edition listings on AbeBooks (BooksRun; signed 1st, Herb Riessen).", "source": "https://images1.penguinrandomhouse.com/cover/9780399155024", "isbn": "9780399155024", "date": "2008-08-05"});
 patch("Foreign Body","first-paperback",{"year": 2009, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 528, "printingNote": "0425 ISBN block is Berkley; PRH now lists the imprint as G. P. Putnam's Sons, but the printed title page reads Berkley Books (verified on Cure) and contemporary listings name Berkley. ISBN alone does not prove first printing; check number line.", "source": "https://images1.penguinrandomhouse.com/cover/9780425228951", "isbn": "9780425228951", "date": "2009-07-28"});
 patch("Intervention","original-candidate",{"year": 2009, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 400, "printingNote": "AbeBooks: G.P. Putnam's Sons, 2009, 400 pp; Publishers Weekly listed 387 pp. First Edition listings on AbeBooks.", "source": "https://images1.penguinrandomhouse.com/cover/9780399155703", "isbn": "9780399155703", "date": "2009-08-11"});
 patch("Intervention","first-paperback",{"year": 2010, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 448, "printingNote": "0425 ISBN block is Berkley; PRH now lists the imprint as G. P. Putnam's Sons, but the printed title page reads Berkley Books (verified on Cure) and contemporary listings name Berkley. ISBN alone does not prove first printing; check number line.", "source": "https://images1.penguinrandomhouse.com/cover/9780425235386", "isbn": "9780425235386", "date": "2010-06-29"});
 patch("Cure","original-candidate",{"year": 2010, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 416, "printingNote": "Publishers Weekly: Putnam, 416 pp; library description xv + 396 pp.", "source": "https://images1.penguinrandomhouse.com/cover/9780399156625", "isbn": "9780399156625", "date": "2010-08-10"});
 patch("Cure","first-paperback",{"year": 2011, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 528, "printingNote": "0425 ISBN block is Berkley; PRH now lists the imprint as G. P. Putnam's Sons, but the printed title page reads Berkley Books (verified on Cure) and contemporary listings name Berkley. ISBN alone does not prove first printing; check number line. Title-page scan (Open Library, this ISBN) reads 'BERKLEY BOOKS / NEW YORK'. Bookreporter and Goodreads also name Berkley for this ISBN.", "source": "https://images1.penguinrandomhouse.com/cover/9780425242605", "isbn": "9780425242605", "date": "2011-07-26"});
 patch("Death Benefit","original-candidate",{"year": 2011, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 420, "printingNote": "Publishers Weekly 420 pp; Biblio/AbeBooks 418-432 pp; Biblio lists First Edition.", "source": "https://images1.penguinrandomhouse.com/cover/9780399157462", "isbn": "9780399157462", "date": "2011-12-27"});
 patch("Death Benefit","first-paperback",{"year": 2012, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 544, "printingNote": "0425 ISBN block is Berkley; PRH now lists the imprint as G. P. Putnam's Sons, but the printed title page reads Berkley Books (verified on Cure) and contemporary listings name Berkley. ISBN alone does not prove first printing; check number line.", "source": "https://images1.penguinrandomhouse.com/cover/9780425250365", "isbn": "9780425250365", "date": "2012-08-07"});
 patch("Nano","original-candidate",{"year": 2012, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 448, "printingNote": "Publishers Weekly 448 pp; some listings 436 pp.", "source": "https://images1.penguinrandomhouse.com/cover/9780399160820", "isbn": "9780399160820", "date": "2012-12-04"});
 patch("Nano","first-paperback",{"year": 2013, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 544, "printingNote": "0425 ISBN block is Berkley; PRH now lists the imprint as G. P. Putnam's Sons, but the printed title page reads Berkley Books (verified on Cure) and contemporary listings name Berkley. ISBN alone does not prove first printing; check number line.", "source": "https://images1.penguinrandomhouse.com/cover/9780425261347", "isbn": "9780425261347", "date": "2013-07-02"});
 patch("Cell","original-candidate",{"year": 2014, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 416, "printingNote": "Biblio/AbeBooks/BNC CataList: First Edition, 416 pp, on sale 2014-02-04; library description 402 pp. PRH ebook page count (464) is not the hardcover count.", "source": "https://images1.penguinrandomhouse.com/cover/9780399166303", "isbn": "9780399166303", "date": "2014-02-04"});
 patch("Cell","first-paperback",{"year": 2014, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 480, "printingNote": "0425 ISBN block is Berkley; PRH now lists the imprint as G. P. Putnam's Sons, but the printed title page reads Berkley Books (verified on Cure) and contemporary listings name Berkley. ISBN alone does not prove first printing; check number line.", "source": "https://images1.penguinrandomhouse.com/cover/9780425273852", "isbn": "9780425273852", "date": "2014-12-02"});
 patch("Host","original-candidate",{"year": 2015, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 416, "printingNote": "Publisher page count; library physical descriptions often count fewer (front matter excluded).", "source": "https://images1.penguinrandomhouse.com/cover/9780399172144", "isbn": "9780399172144", "date": "2015-10-20"});
 patch("Host","first-paperback",{"year": 2016, "publisher": "Berkley Books", "format": "Mass market paperback", "country": "US", "pages": 464, "printingNote": "0425 ISBN block is Berkley; PRH now lists the imprint as G. P. Putnam's Sons, but the printed title page reads Berkley Books (verified on Cure) and contemporary listings name Berkley. ISBN alone does not prove first printing; check number line.", "source": "https://images1.penguinrandomhouse.com/cover/9780425279687", "isbn": "9780425279687", "date": "2016-07-05"});
 patch("Charlatans","original-candidate",{"year": 2017, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 448, "printingNote": "BNC CataList/Kirkus/Fresh Fiction: on sale 2017-08-22, 448 pp; Biblio First Edition/First Printing listings; library count 435 pp. Official site wrongly pairs the paperback ISBN with 2017-08-08.", "source": "https://images1.penguinrandomhouse.com/cover/9780735212480", "isbn": "9780735212480", "date": "2017-08-22"});
 patch("Charlatans","first-paperback",{"year": 2018, "publisher": "G. P. Putnam's Sons", "format": "Mass market paperback", "country": "US", "pages": 512, "printingNote": "Mass market (approx. 4-3/16 x 7-1/2 in) despite the new 0735 ISBN block; PRH lists Putnam as imprint from here on.", "source": "https://images1.penguinrandomhouse.com/cover/9780735212503", "isbn": "9780735212503", "date": "2018-08-07"});
 patch("Pandemic","original-candidate",{"year": 2018, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 400, "printingNote": "Publisher/Publishers Weekly 400 pp; library/Google Books 386 pp.", "source": "https://images1.penguinrandomhouse.com/cover/9780525535331", "isbn": "9780525535331", "date": "2018-12-11"});
 patch("Pandemic","first-paperback",{"year": 2019, "publisher": "G. P. Putnam's Sons", "format": "Mass market paperback", "country": "US", "pages": 544, "printingNote": "Mass market. 9780525535348 is the ebook ISBN — used as the SKU on robincook.com and in Wikipedia's list; not a print edition.", "source": "https://images1.penguinrandomhouse.com/cover/9780525535355", "isbn": "9780525535355", "date": "2019-08-27"});
 patch("Genesis","original-candidate",{"year": 2019, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 400, "printingNote": "Publisher 400 pp; some listings 389 pp. 9780525542162 is the ebook.", "source": "https://images1.penguinrandomhouse.com/cover/9780525542155", "isbn": "9780525542155", "date": "2019-12-03"});
 patch("Genesis","first-paperback",{"year": 2020, "publisher": "G. P. Putnam's Sons", "format": "Mass market paperback", "country": "US", "pages": 512, "printingNote": "Mass market.", "source": "https://images1.penguinrandomhouse.com/cover/9780525542179", "isbn": "9780525542179", "date": "2020-08-04"});
 patch("Viral","original-candidate",{"year": 2021, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 432, "printingNote": "Publisher 432 pp; library x + 418 pp. Official site wrongly pairs the hardcover description with paperback ISBN 9780593328316.", "source": "https://images1.penguinrandomhouse.com/cover/9780593328293", "isbn": "9780593328293", "date": "2021-08-17"});
 patch("Viral","first-paperback",{"year": 2022, "publisher": "G. P. Putnam's Sons", "format": "Mass market paperback", "country": "US", "pages": 512, "printingNote": "Mass market — Cook's LAST US mass-market paperback. From Night Shift on, US paperbacks are trade format.", "source": "https://images1.penguinrandomhouse.com/cover/9780593328316", "isbn": "9780593328316", "date": "2022-06-28"});
 patch("Night Shift","original-candidate",{"year": 2022, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 352, "printingNote": "Kirkus/PRH date 2022-12-06. Wikipedia's ISBN 9781529098778 is the UK/Pan-side edition, not the US Putnam hardcover.", "source": "https://images1.penguinrandomhouse.com/cover/9780593540183", "isbn": "9780593540183", "date": "2022-12-06"});
 patch("Night Shift","first-paperback",{"year": 2023, "publisher": "G. P. Putnam's Sons", "format": "Trade paperback", "country": "US", "pages": 368, "printingNote": "TRADE paperback (approx. 5-3/16 x 8 in); NO US mass market exists for this title, so trade is the first paperback under Scott's rule. First title in Cook's trade-paperback track (BNC marketing calls Manner of Death the 'second trade publication (versus mass market)' and Bellevue the third). Fresh Fiction mislabels this 'Mass Market'; PRH/BNC form detail and dimensions say Trade.", "source": "https://images1.penguinrandomhouse.com/cover/9780593717189", "isbn": "9780593717189", "date": "2023-09-26"});
 patch("Manner of Death","original-candidate",{"year": 2023, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 352, "printingNote": "Publisher 352 pp; one library record 337 pp.", "source": "https://images1.penguinrandomhouse.com/cover/9780593713891", "isbn": "9780593713891", "date": "2023-12-05"});
 patch("Manner of Death","first-paperback",{"year": 2024, "publisher": "G. P. Putnam's Sons", "format": "Trade paperback", "country": "US", "pages": 368, "printingNote": "TRADE paperback (approx. 5-3/16 x 8 in); NO US mass market exists for this title, so trade is the first paperback under Scott's rule. BNC/PRH marketing: 'second trade publication (versus mass market)'. Contains a teaser excerpt for Bellevue inside (not a cover banner).", "source": "https://images1.penguinrandomhouse.com/cover/9780593713921", "isbn": "9780593713921", "date": "2024-09-17"});
 patch("Bellevue","original-candidate",{"year": 2024, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 352, "printingNote": "Publisher page count; library physical descriptions often count fewer (front matter excluded).", "source": "https://images1.penguinrandomhouse.com/cover/9780593718834", "isbn": "9780593718834", "date": "2024-12-03"});
 patch("Bellevue","first-paperback",{"year": 2025, "publisher": "G. P. Putnam's Sons", "format": "Trade paperback", "country": "US", "pages": 384, "printingNote": "TRADE paperback (approx. 5-3/16 x 8 in); NO US mass market exists for this title, so trade is the first paperback under Scott's rule. BNC: 'third trade publication (versus mass market)'; includes a planned excerpt/teaser for Spasm.", "source": "https://images1.penguinrandomhouse.com/cover/9780593718841", "isbn": "9780593718841", "date": "2025-09-09"});
 patch("Spasm","original-candidate",{"year": 2025, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 352, "printingNote": "Published 2025-12-09 (verified). PRH lists 352 pp; Publishers Weekly and robincook.com say 368 pp — discrepancy preserved. Note the 9798 ISBN prefix (new PRH block).", "source": "https://images1.penguinrandomhouse.com/cover/9798217044931", "isbn": "9798217044931", "date": "2025-12-09"});
 patch("Bleed","original-candidate",{"year": 2026, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 368, "printingNote": "PUBLISHED 2026-12-01 (verified 2026-12-20: robincook.com 'Now Available', Kirkus pub date 2026-12-01, retailers showing stock mid-December) — not merely announced. 9798 ISBN prefix.", "source": "https://images1.penguinrandomhouse.com/cover/9798217184125", "isbn": "9798217184125", "date": "2026-12-01"});
}

// Stephen King reference-standard pass: profile, descriptions, genres, first hardcover + first paperback records.
{
 const author="Stephen King", id=t=>author+"::"+t;
 authorProfiles[author]={"years": "1947\u2013", "location": "Bangor, Maine, USA", "bio": "Stephen Edwin King was born September 21, 1947, in Portland, Maine, and raised in Durham, Maine. He graduated from the University of Maine at Orono in 1970, married fellow student and novelist Tabitha Spruce in 1971, and taught English at Hampden Academy while selling short stories to men's magazines. Doubleday published his first novel, Carrie, in 1974, and its paperback sale let him write full time. From 'Salem's Lot and The Shining through It, Misery, The Green Mile, 11/22/63 and the eight Dark Tower books, his Maine-set horror, fantasy, crime and science fiction \u2014 including seven novels as Richard Bachman \u2014 made him the best-selling American novelist of his generation. He lives in Bangor and Center Lovell, Maine, and winters in Florida.", "collector": "King is three collecting trails at once. Hardcovers run Doubleday (Carrie through The Stand, plus Pet Sematary \u2014 'First Edition' stated, gutter code on the last text page, priced jacket; book-club copies drop the statement and the jacket price and run smaller), Viking/Putnam from The Dead Zone through the 1990s ('First published in [year]' line, number line with its 1 from 1989), then Scribner from Bag of Bones on (number line, rarely an edition statement; Black House is the number-line exception). The Bachman trail is paperback-original: Signet Rage ($1.50, 1977), The Long Walk ($1.95, 1979), Roadwork ($2.25, 1981) and The Running Man ($2.50, 1982) \u2014 check 'First Signet Printing' month, full number line, cover price and banner, since later printings reuse the art with new prices and 'Stephen King writing as Richard Bachman' banners; Thinner (1984) is the NAL hardcover that exposed the pseudonym, and The Bachman Books omnibus (1985) is a reprint, with Rage later removed. Dark Tower firsts are Donald M. Grant illustrated hardcovers (Gunslinger 1982 trade issue of 10,000 alongside the 500-copy signed limited \u2014 limited and trade are separate states, and Grant ISBNs repeat across printings, so read the stated edition line), with Scribner joining Grant for the final volumes; the first mass markets lag years behind (Gunslinger Plume trade paperback 1988, no true mass market until Signet). Limited-first titles \u2014 The Eyes of the Dragon (Philtrum 1984, Viking trade 1987), Cycle of the Werewolf (Land of Enchantment 1983) \u2014 must not be confused with their trade editions, and signed limiteds from Grant, Cemetery Dance, Philtrum and Subterranean are never the trade first. Not catalogued as separate books: Gwendy's Magic Feather (2019, Richard Chizmar alone, King foreword only), the Creepshow graphic novel and Dark Tower comics, the picture/illustrated books Charlie the Choo-Choo, Hansel and Gretel and My Pretty Pony (Whitney 1988 limited, Knopf trade 1989 \u2014 excluded by the same picture-book precedent), the unfinished limited-only The Plant, Six Stories and The Little Sisters of Eluria Grant limited, ebook-only novellas (Riding the Bullet, Mile 81), standalone extractions of collected novellas (The Life of Chuck, 1922, The Mist), anthologies King only edited, and the nonfiction \u2014 Danse Macabre, On Writing, Secret Windows, Faithful, Hearts in Suspension.", "links": [["Official site \u2014 bibliography", "https://stephenking.com/works/novel/grid.html"], ["Official first trade edition identification guide (Bev Vincent)", "https://stephenking.com/other/identifying_first_editions.pdf"], ["Official author biography", "https://stephenking.com/promo/utd_widget/author_bio/bio.html"], ["ISFDB bibliography", "https://www.isfdb.org/cgi-bin/ae.cgi?70+None"], ["Encyclopedia of Science Fiction", "https://sf-encyclopedia.com/entry/king_stephen"], ["Fantastic Fiction bibliography", "https://www.fantasticfiction.com/k/stephen-king/"], ["Britannica biography", "https://www.britannica.com/biography/Stephen-King"]]};
 const patch=(title,role,fields)=>{const workId=id(title);let e=editions.find(e=>e.workId===workId&&e.role===role);if(!e){e={id:workId+"::"+role,workId,role};editions.push(e);}Object.assign(e,fields,{verification:"source-reviewed"});};
 {const b=data[author].find(b=>b[1]==="Carrie");if(b){b[0]=1974;}const w=works.find(w=>w.id===id("Carrie"));if(w)w.year=1974;}
 {const b=data[author].find(b=>b[1]==="'Salem's Lot");if(b){b[0]=1975;}const w=works.find(w=>w.id===id("'Salem's Lot"));if(w)w.year=1975;}
 {const b=data[author].find(b=>b[1]==="The Shining");if(b){b[0]=1977;}const w=works.find(w=>w.id===id("The Shining"));if(w)w.year=1977;}
 {const b=data[author].find(b=>b[1]==="Rage");if(b){b[0]=1977;}const w=works.find(w=>w.id===id("Rage"));if(w)w.year=1977;}
 {const b=data[author].find(b=>b[1]==="The Stand");if(b){b[0]=1978;}const w=works.find(w=>w.id===id("The Stand"));if(w)w.year=1978;}
 {const b=data[author].find(b=>b[1]==="Night Shift");if(b){b[0]=1978;}const w=works.find(w=>w.id===id("Night Shift"));if(w)w.year=1978;}
 {const b=data[author].find(b=>b[1]==="The Long Walk");if(b){b[0]=1979;}const w=works.find(w=>w.id===id("The Long Walk"));if(w)w.year=1979;}
 {const b=data[author].find(b=>b[1]==="The Dead Zone");if(b){b[0]=1979;}const w=works.find(w=>w.id===id("The Dead Zone"));if(w)w.year=1979;}
 {const b=data[author].find(b=>b[1]==="Firestarter");if(b){b[0]=1980;}const w=works.find(w=>w.id===id("Firestarter"));if(w)w.year=1980;}
 {const b=data[author].find(b=>b[1]==="Cujo");if(b){b[0]=1981;}const w=works.find(w=>w.id===id("Cujo"));if(w)w.year=1981;}
 {const b=data[author].find(b=>b[1]==="Roadwork");if(b){b[0]=1981;}const w=works.find(w=>w.id===id("Roadwork"));if(w)w.year=1981;}
 {const b=data[author].find(b=>b[1]==="The Running Man");if(b){b[0]=1982;}const w=works.find(w=>w.id===id("The Running Man"));if(w)w.year=1982;}
 {const b=data[author].find(b=>b[1]==="The Dark Tower: The Gunslinger");if(b){b[0]=1982;}const w=works.find(w=>w.id===id("The Dark Tower: The Gunslinger"));if(w)w.year=1982;}
 {const b=data[author].find(b=>b[1]==="Different Seasons");if(b){b[0]=1982;}const w=works.find(w=>w.id===id("Different Seasons"));if(w)w.year=1982;}
 {const b=data[author].find(b=>b[1]==="Christine");if(b){b[0]=1983;}const w=works.find(w=>w.id===id("Christine"));if(w)w.year=1983;}
 {const b=data[author].find(b=>b[1]==="Pet Sematary");if(b){b[0]=1983;}const w=works.find(w=>w.id===id("Pet Sematary"));if(w)w.year=1983;}
 {const b=data[author].find(b=>b[1]==="Cycle of the Werewolf");if(b){b[0]=1983;}const w=works.find(w=>w.id===id("Cycle of the Werewolf"));if(w)w.year=1983;}
 {const b=data[author].find(b=>b[1]==="The Talisman");if(b){b[0]=1984;}const w=works.find(w=>w.id===id("The Talisman"));if(w)w.year=1984;}
 {const b=data[author].find(b=>b[1]==="Thinner");if(b){b[0]=1984;}const w=works.find(w=>w.id===id("Thinner"));if(w)w.year=1984;}
 {const b=data[author].find(b=>b[1]==="The Eyes of the Dragon");if(b){b[0]=1984;}const w=works.find(w=>w.id===id("The Eyes of the Dragon"));if(w)w.year=1984;}
 {const b=data[author].find(b=>b[1]==="Skeleton Crew");if(b){b[0]=1985;}const w=works.find(w=>w.id===id("Skeleton Crew"));if(w)w.year=1985;}
 {const b=data[author].find(b=>b[1]==="It");if(b){b[0]=1986;}const w=works.find(w=>w.id===id("It"));if(w)w.year=1986;}
 {const b=data[author].find(b=>b[1]==="The Dark Tower: The Drawing of the Three");if(b){b[0]=1987;}const w=works.find(w=>w.id===id("The Dark Tower: The Drawing of the Three"));if(w)w.year=1987;}
 {const b=data[author].find(b=>b[1]==="Misery");if(b){b[0]=1987;}const w=works.find(w=>w.id===id("Misery"));if(w)w.year=1987;}
 {const b=data[author].find(b=>b[1]==="The Tommyknockers");if(b){b[0]=1987;}const w=works.find(w=>w.id===id("The Tommyknockers"));if(w)w.year=1987;}
 {const b=data[author].find(b=>b[1]==="The Dark Half");if(b){b[0]=1989;}const w=works.find(w=>w.id===id("The Dark Half"));if(w)w.year=1989;}
 {const b=data[author].find(b=>b[1]==="Four Past Midnight");if(b){b[0]=1990;}const w=works.find(w=>w.id===id("Four Past Midnight"));if(w)w.year=1990;}
 {const b=data[author].find(b=>b[1]==="The Dark Tower: The Waste Lands");if(b){b[0]=1991;}const w=works.find(w=>w.id===id("The Dark Tower: The Waste Lands"));if(w)w.year=1991;}
 {const b=data[author].find(b=>b[1]==="Needful Things");if(b){b[0]=1991;}const w=works.find(w=>w.id===id("Needful Things"));if(w)w.year=1991;}
 {const b=data[author].find(b=>b[1]==="Gerald's Game");if(b){b[0]=1992;}const w=works.find(w=>w.id===id("Gerald's Game"));if(w)w.year=1992;}
 {const b=data[author].find(b=>b[1]==="Dolores Claiborne");if(b){b[0]=1993;}const w=works.find(w=>w.id===id("Dolores Claiborne"));if(w)w.year=1993;}
 {const b=data[author].find(b=>b[1]==="Nightmares & Dreamscapes");if(b){b[0]=1993;}const w=works.find(w=>w.id===id("Nightmares & Dreamscapes"));if(w)w.year=1993;}
 {const b=data[author].find(b=>b[1]==="Insomnia");if(b){b[0]=1994;}const w=works.find(w=>w.id===id("Insomnia"));if(w)w.year=1994;}
 {const b=data[author].find(b=>b[1]==="Rose Madder");if(b){b[0]=1995;}const w=works.find(w=>w.id===id("Rose Madder"));if(w)w.year=1995;}
 {const b=data[author].find(b=>b[1]==="The Green Mile");if(b){b[0]=1996;}const w=works.find(w=>w.id===id("The Green Mile"));if(w)w.year=1996;}
 {const b=data[author].find(b=>b[1]==="Desperation");if(b){b[0]=1996;}const w=works.find(w=>w.id===id("Desperation"));if(w)w.year=1996;}
 {const b=data[author].find(b=>b[1]==="The Regulators");if(b){b[0]=1996;}const w=works.find(w=>w.id===id("The Regulators"));if(w)w.year=1996;}
 {const b=data[author].find(b=>b[1]==="The Dark Tower: Wizard and Glass");if(b){b[0]=1997;}const w=works.find(w=>w.id===id("The Dark Tower: Wizard and Glass"));if(w)w.year=1997;}
 {const b=data[author].find(b=>b[1]==="Bag of Bones");if(b){b[0]=1998;}const w=works.find(w=>w.id===id("Bag of Bones"));if(w)w.year=1998;}
 {const b=data[author].find(b=>b[1]==="The Girl Who Loved Tom Gordon");if(b){b[0]=1999;}const w=works.find(w=>w.id===id("The Girl Who Loved Tom Gordon"));if(w)w.year=1999;}
 {const b=data[author].find(b=>b[1]==="Hearts in Atlantis");if(b){b[0]=1999;}const w=works.find(w=>w.id===id("Hearts in Atlantis"));if(w)w.year=1999;}
 {const b=data[author].find(b=>b[1]==="Dreamcatcher");if(b){b[0]=2001;}const w=works.find(w=>w.id===id("Dreamcatcher"));if(w)w.year=2001;}
 {const b=data[author].find(b=>b[1]==="Black House");if(b){b[0]=2001;}const w=works.find(w=>w.id===id("Black House"));if(w)w.year=2001;}
 {const b=data[author].find(b=>b[1]==="From a Buick 8");if(b){b[0]=2002;}const w=works.find(w=>w.id===id("From a Buick 8"));if(w)w.year=2002;}
 {const b=data[author].find(b=>b[1]==="Everything's Eventual");if(b){b[0]=2002;}const w=works.find(w=>w.id===id("Everything's Eventual"));if(w)w.year=2002;}
 {const b=data[author].find(b=>b[1]==="The Dark Tower: Wolves of the Calla");if(b){b[0]=2003;}const w=works.find(w=>w.id===id("The Dark Tower: Wolves of the Calla"));if(w)w.year=2003;}
 {const b=data[author].find(b=>b[1]==="The Dark Tower: Song of Susannah");if(b){b[0]=2004;}const w=works.find(w=>w.id===id("The Dark Tower: Song of Susannah"));if(w)w.year=2004;}
 {const b=data[author].find(b=>b[1]==="The Dark Tower");if(b){b[0]=2004;}const w=works.find(w=>w.id===id("The Dark Tower"));if(w)w.year=2004;}
 {const b=data[author].find(b=>b[1]==="The Colorado Kid");if(b){b[0]=2005;}const w=works.find(w=>w.id===id("The Colorado Kid"));if(w)w.year=2005;}
 {const b=data[author].find(b=>b[1]==="Cell");if(b){b[0]=2006;}const w=works.find(w=>w.id===id("Cell"));if(w)w.year=2006;}
 {const b=data[author].find(b=>b[1]==="Lisey's Story");if(b){b[0]=2006;}const w=works.find(w=>w.id===id("Lisey's Story"));if(w)w.year=2006;}
 {const b=data[author].find(b=>b[1]==="Blaze");if(b){b[0]=2007;}const w=works.find(w=>w.id===id("Blaze"));if(w)w.year=2007;}
 {const b=data[author].find(b=>b[1]==="Duma Key");if(b){b[0]=2008;}const w=works.find(w=>w.id===id("Duma Key"));if(w)w.year=2008;}
 {const b=data[author].find(b=>b[1]==="Just After Sunset");if(b){b[0]=2008;}const w=works.find(w=>w.id===id("Just After Sunset"));if(w)w.year=2008;}
 {const b=data[author].find(b=>b[1]==="Under the Dome");if(b){b[0]=2009;}const w=works.find(w=>w.id===id("Under the Dome"));if(w)w.year=2009;}
 {const b=data[author].find(b=>b[1]==="UR");if(b){b[0]=2009;}const w=works.find(w=>w.id===id("UR"));if(w)w.year=2009;}
 {const b=data[author].find(b=>b[1]==="Blockade Billy");if(b){b[0]=2010;}const w=works.find(w=>w.id===id("Blockade Billy"));if(w)w.year=2010;}
 {const b=data[author].find(b=>b[1]==="Full Dark, No Stars");if(b){b[0]=2010;}const w=works.find(w=>w.id===id("Full Dark, No Stars"));if(w)w.year=2010;}
 {const b=data[author].find(b=>b[1]==="11/22/63");if(b){b[0]=2011;}const w=works.find(w=>w.id===id("11/22/63"));if(w)w.year=2011;}
 {const b=data[author].find(b=>b[1]==="The Dark Tower: The Wind Through the Keyhole");if(b){b[0]=2012;}const w=works.find(w=>w.id===id("The Dark Tower: The Wind Through the Keyhole"));if(w)w.year=2012;}
 {const b=data[author].find(b=>b[1]==="Joyland");if(b){b[0]=2013;}const w=works.find(w=>w.id===id("Joyland"));if(w)w.year=2013;}
 {const b=data[author].find(b=>b[1]==="Doctor Sleep");if(b){b[0]=2013;}const w=works.find(w=>w.id===id("Doctor Sleep"));if(w)w.year=2013;}
 {const b=data[author].find(b=>b[1]==="The Dark Man");if(b){b[0]=2013;}const w=works.find(w=>w.id===id("The Dark Man"));if(w)w.year=2013;}
 {const b=data[author].find(b=>b[1]==="Mr. Mercedes");if(b){b[0]=2014;}const w=works.find(w=>w.id===id("Mr. Mercedes"));if(w)w.year=2014;}
 {const b=data[author].find(b=>b[1]==="Revival");if(b){b[0]=2014;}const w=works.find(w=>w.id===id("Revival"));if(w)w.year=2014;}
 {const b=data[author].find(b=>b[1]==="Finders Keepers");if(b){b[0]=2015;}const w=works.find(w=>w.id===id("Finders Keepers"));if(w)w.year=2015;}
 {const b=data[author].find(b=>b[1]==="The Bazaar of Bad Dreams");if(b){b[0]=2015;}const w=works.find(w=>w.id===id("The Bazaar of Bad Dreams"));if(w)w.year=2015;}
 {const b=data[author].find(b=>b[1]==="End of Watch");if(b){b[0]=2016;}const w=works.find(w=>w.id===id("End of Watch"));if(w)w.year=2016;}
 {const b=data[author].find(b=>b[1]==="Sleeping Beauties");if(b){b[0]=2017;}const w=works.find(w=>w.id===id("Sleeping Beauties"));if(w)w.year=2017;}
 {const b=data[author].find(b=>b[1]==="Gwendy's Button Box");if(b){b[0]=2017;}const w=works.find(w=>w.id===id("Gwendy's Button Box"));if(w)w.year=2017;}
 {const b=data[author].find(b=>b[1]==="The Outsider");if(b){b[0]=2018;}const w=works.find(w=>w.id===id("The Outsider"));if(w)w.year=2018;}
 {const b=data[author].find(b=>b[1]==="Elevation");if(b){b[0]=2018;}const w=works.find(w=>w.id===id("Elevation"));if(w)w.year=2018;}
 {const b=data[author].find(b=>b[1]==="The Institute");if(b){b[0]=2019;}const w=works.find(w=>w.id===id("The Institute"));if(w)w.year=2019;}
 {const b=data[author].find(b=>b[1]==="If It Bleeds");if(b){b[0]=2020;}const w=works.find(w=>w.id===id("If It Bleeds"));if(w)w.year=2020;}
 {const b=data[author].find(b=>b[1]==="Later");if(b){b[0]=2021;}const w=works.find(w=>w.id===id("Later"));if(w)w.year=2021;}
 {const b=data[author].find(b=>b[1]==="Billy Summers");if(b){b[0]=2021;}const w=works.find(w=>w.id===id("Billy Summers"));if(w)w.year=2021;}
 {const b=data[author].find(b=>b[1]==="Gwendy's Final Task");if(b){b[0]=2022;}const w=works.find(w=>w.id===id("Gwendy's Final Task"));if(w)w.year=2022;}
 {const b=data[author].find(b=>b[1]==="Fairy Tale");if(b){b[0]=2022;}const w=works.find(w=>w.id===id("Fairy Tale"));if(w)w.year=2022;}
 {const b=data[author].find(b=>b[1]==="Holly");if(b){b[0]=2023;}const w=works.find(w=>w.id===id("Holly"));if(w)w.year=2023;}
 {const b=data[author].find(b=>b[1]==="You Like It Darker");if(b){b[0]=2024;}const w=works.find(w=>w.id===id("You Like It Darker"));if(w)w.year=2024;}
 {const b=data[author].find(b=>b[1]==="Never Flinch");if(b){b[0]=2025;}const w=works.find(w=>w.id===id("Never Flinch"));if(w)w.year=2025;}
 {const b=data[author].find(b=>b[1]==="Other Worlds Than These");if(b){b[0]=2026;}const w=works.find(w=>w.id===id("Other Worlds Than These"));if(w)w.year=2026;}
 {const b=data[author].find(b=>b[1]==="Other Worlds Than These");if(b)b[2]="With Peter Straub; The Talisman #3";const w=works.find(w=>w.id===id("Other Worlds Than These"));if(w)w.note="With Peter Straub; The Talisman #3";}
 Object.assign(bookDescriptions,Object.fromEntries(Object.entries({"Carrie": "Carrie White, a bullied Maine teenager raised by a fanatically religious mother, discovers she can move objects with her mind. When a cruel prank humiliates her at the senior prom, her telekinetic power erupts and destroys much of her town.", "'Salem's Lot": "Writer Ben Mears returns to his Maine hometown and finds the old Marsten House occupied by a sinister newcomer. As residents begin vanishing and turning, Mears and a small band of allies fight a spreading vampire infestation.", "The Shining": "Jack Torrance takes a winter caretaker job at the isolated Overlook Hotel, bringing his wife Wendy and psychic son Danny. The hotel's malevolent presence works on Jack's alcoholism and temper until he turns on his family.", "Rage": "Charlie Decker, a troubled Maine high-school senior, brings a pistol to class, shoots two teachers, and holds his classmates hostage. Over the standoff he forces the students to confess their own secrets and cruelties.", "The Stand": "A weaponized flu escapes a government lab and kills nearly everyone in America. The survivors are drawn to two camps: Mother Abigail's community in Boulder and Randall Flagg's regime in Las Vegas, heading for a final confrontation.", "Night Shift": "King's first story collection gathers twenty tales of horror, including a factory infested with giant rats, a haunted laundry press, and children menaced by a figure in a cornfield. Several stories later became films.", "The Long Walk": "In a dystopian America, one hundred teenage boys compete in an annual walking contest overseen by soldiers. Any boy who slows below four miles per hour is shot; the last one walking wins whatever he wants.", "The Dead Zone": "After a car crash and a long coma, schoolteacher Johnny Smith wakes with the ability to see a person's past and future by touching them. A handshake with an ambitious politician shows him a catastrophic future he feels bound to prevent.", "Firestarter": "Charlie McGee, a little girl who can start fires with her mind, is hunted by a secret government agency that experimented on her parents. Her father Andy tries to keep her hidden while her power grows beyond her control.", "Cujo": "A rabid St. Bernard terrorizes a small Maine town, eventually trapping Donna Trenton and her young son in their broken-down car in the summer heat. Around them, two families' marriages are quietly coming apart.", "Roadwork": "Bart Dawes, a laundry executive whose son has died and whose marriage is failing, refuses to move when a highway extension condemns his home and workplace. His quiet resistance escalates into armed defiance.", "The Running Man": "In a polluted, authoritarian 2025, desperate father Ben Richards enters a televised manhunt show where professional hunters chase him across the country. Every hour he survives earns money for his sick daughter.", "The Dark Tower: The Gunslinger": "Roland, the last gunslinger of a world that has moved on, crosses a desert in pursuit of the man in black. Along the way he takes in a boy named Jake and pieces together the quest for the Dark Tower.", "Different Seasons": "Four novellas, one per season: a prisoner's long game for freedom, a boy's dangerous bond with a former Nazi, four friends' hike to see a dead body, and a club where members tell disturbing stories. Two became the films The Shawshank Redemption and Stand by Me.", "Christine": "Teenager Arnie Cunningham buys a battered 1958 Plymouth Fury named Christine and restores her obsessively. The car has a jealous, murderous will of its own, and Arnie's friends watch him change as Christine's enemies start dying.", "Pet Sematary": "Louis Creed moves his family to rural Maine, next to a busy highway and an old pet burial ground with disturbing powers. After a series of losses, he uses the ground's secret and learns that what comes back is not what was buried.", "Cycle of the Werewolf": "In the small town of Tarker's Mills, something kills on every full moon for a year. Wheelchair-bound Marty Coslaw pieces together the pattern and finally faces the creature on the Fourth of July.", "The Talisman": "Twelve-year-old Jack Sawyer sets out across America to find a talisman that can save his dying mother. His journey flips between the real world and the Territories, a parallel land where his mother's counterpart, a queen, is also dying.", "Thinner": "Lawyer Billy Halleck, acquitted after running down an old Romani woman, is cursed by her father with a single word: thinner. As the pounds fall away unstoppably, Halleck hunts for the man who can lift the curse.", "The Eyes of the Dragon": "In the kingdom of Delain, the wizard Flagg frames Prince Peter for the murder of his father the king, clearing the way for Peter's weak younger brother Thomas to take the throne. Imprisoned in a high tower, Peter plots a slow escape.", "Skeleton Crew": "King's second story collection ranges from a supermarket siege in thick mist to a wind-up monkey that heralds death and a man stranded on a desert island. It also includes the novella 'The Mist' and early Dark Tower material in poem form.", "It": "Seven childhood friends in Derry, Maine, confront a shape-shifting evil that most often appears as Pennywise the clown. Twenty-seven years later, the survivors return as adults to finish what they started.", "The Dark Tower: The Drawing of the Three": "Roland draws three companions through doorways into 1980s New York: a junkie, a woman with a split personality, and a killer.", "Misery": "Novelist Paul Sheldon crashes in the snow and wakes captive to Annie Wilkes, his self-declared number one fan, who wants her favourite character brought back to life.", "The Tommyknockers": "A buried alien ship in the Maine woods slowly transforms the townspeople of Haven into something else.", "The Dark Half": "Writer Thad Beaumont buries his violent pseudonym George Stark - who climbs out of the grave and starts killing.", "Four Past Midnight": "Four novellas: a plane slips through a rip in time, a writer is stalked over a stolen story, a librarian guards a terrible secret, and a Polaroid camera shows a dog coming closer.", "The Dark Tower: The Waste Lands": "Roland's ka-tet crosses the waste lands toward a ruined city and a riddle-obsessed monorail, while Jake is drawn back into Mid-World.", "Needful Things": "Leland Gaunt opens a shop in Castle Rock selling everyone their heart's desire - for a price paid in pranks that turn the town on itself.", "Gerald's Game": "Jessie Burlingame, handcuffed to a bed in a remote lake house after her husband dies of a heart attack, must escape her bonds and her past.", "Dolores Claiborne": "Dolores Claiborne, accused of murdering her employer, tells the police the whole story - including what happened to her husband during the eclipse thirty years before.", "Nightmares & Dreamscapes": "Twenty-three stories and a poem, from a finger growing out of a drain to a vampire pilot and a very bad day for a baseball team of the dead.", "Insomnia": "Widower Ralph Roberts stops sleeping and begins seeing auras, little bald doctors, and a plot converging on Derry.", "Rose Madder": "Rosie Daniels flees her abusive husband and finds a painting of a woman in a madder-red dress that opens into another world - while Norman hunts her down.", "The Green Mile": "Death-row guard Paul Edgecombe tells of John Coffey, a gentle giant with a healing gift, and the walk down the green mile.", "Desperation": "Travelers detained in the Nevada mining town of Desperation face a possessed sheriff and the ancient evil Tak.", "The Regulators": "On Poplar Street in Wentworth, Ohio, a boy's imagination turns toy vans and cartoon gunslingers into a real siege.", "The Dark Tower: Wizard and Glass": "Roland tells his ka-tet of his first love, Susan Delgado, and the wizard's glass that destroyed it.", "Bag of Bones": "Blocked novelist Mike Noonan retreats to his lake house in the TR-90 and is drawn into a custody fight and a century-old haunting.", "The Girl Who Loved Tom Gordon": "Nine-year-old Trisha McFarland is lost in the Maine woods with only her Walkman, baseball broadcasts, and Tom Gordon to keep her going.", "Hearts in Atlantis": "Five linked pieces from 1960 to 1999, beginning with Bobby Garfield, a mysterious lodger, and the low men in yellow coats.", "Dreamcatcher": "Four friends on a Maine hunting trip encounter an alien invasion tied to a childhood rescue in Derry.", "Black House": "Retired detective Jack Sawyer hunts a child-killer in Wisconsin while the Territories bleed through.", "From a Buick 8": "Pennsylvania troopers guard a vintage Buick that is not a car and occasionally produces horrors.", "Everything's Eventual": "Fourteen dark tales, from a haunted hotel room to a man paid to kill with a thought.", "The Dark Tower: Wolves of the Calla": "Roland's ka-tet defends a farming village from raiders who steal its children.", "The Dark Tower: Song of Susannah": "The ka-tet splits across worlds as Susannah, possessed by Mia, seeks a place to give birth.", "The Dark Tower": "Roland and his ka-tet make the last push to the Tower against the Crimson King.", "The Colorado Kid": "Two Maine newspapermen tell an intern the unsolved story of a body found on a beach in 1980.", "Cell": "A pulse through cell phones turns most of humanity into violent, flocking 'phone-crazies'.", "Lisey's Story": "Widow Lisey Landon sorts her novelist husband's papers and faces his demons, literal and otherwise.", "Blaze": "Blaze, a gentle giant with a damaged brain, kidnaps a rich family's baby following his dead partner's plan.", "Duma Key": "Edgar Freemantle, maimed in an accident, paints on a Florida key where the paintings reach into the past.", "Just After Sunset": "Thirteen stories, including 'N.' and 'The Gingerbread Girl'.", "Under the Dome": "An invisible dome seals Chester's Mill, Maine, and the town tears itself apart in a week.", "UR": "A teacher's pink Kindle accesses books from alternate worlds, and the Low Men notice.", "Blockade Billy": "A catcher who never existed in the record books, and the horror behind his perfect season.", "Full Dark, No Stars": "Four tales of ordinary people crossing into darkness: a murder confession, a rape revenge, a devil's bargain.", "11/22/63": "A teacher steps through a portal to 1958 to stop the Kennedy assassination, and the past pushes back.", "The Dark Tower: The Wind Through the Keyhole": "Roland tells a nested tale of a young gunslinger, a shapeshifter, and a boy who saw too much.", "Joyland": "Devin Jones works a North Carolina amusement park in 1973 and investigates a murdered girl's ghost.", "Doctor Sleep": "Adult Dan Torrance, sober and working in a hospice, protects a girl with a stronger shine from the True Knot.", "The Dark Man": "King's early poem of a faceless wanderer on the roads, illustrated throughout by Chadbourne.", "Mr. Mercedes": "Retired detective Bill Hodges is taunted by the killer who drove a stolen Mercedes into a job-fair crowd, and hunts him before he strikes again.", "Revival": "Jamie Morton's lifelong entanglement with minister-turned-showman Charles Jacobs, whose experiments with secret electricity end in cosmic horror.", "Finders Keepers": "A teenager finds a murdered writer's notebooks and buried money; the killer, just out of prison, wants them back, and Hodges's agency is drawn in.", "The Bazaar of Bad Dreams": "Twenty-one stories, several previously uncollected, each introduced by King, ranging from 'Mile 81' to 'Summer Thunder'.", "End of Watch": "Brady Hartsfield, comatose since Mr. Mercedes, reaches out psychically through a gaming console to drive victims to suicide; Hodges's last case.", "Sleeping Beauties": "A sleeping sickness wraps women in cocoons; the one woman immune, Evie Black, becomes the focus of a small Appalachian town's unraveling.", "Gwendy's Button Box": "In Castle Rock, a stranger entrusts twelve-year-old Gwendy Peterson with a box whose buttons can dispense gifts - or destruction.", "The Outsider": "A beloved coach is arrested for a child's murder with DNA evidence against him - and an airtight alibi placing him elsewhere.", "Elevation": "Scott Carey is steadily losing weight without changing appearance, and uses his remaining time to mend fences in Castle Rock.", "The Institute": "Kidnapped children with psychic talents are held and experimented on in a Maine facility; Luke Ellis plots escape.", "If It Bleeds": "Four novellas: 'Mr. Harrigan's Phone', 'The Life of Chuck', the Holly Gibney title story, and 'Rat'.", "Later": "Jamie Conklin can see the dead and must answer their questions truthfully - a gift a desperate detective exploits.", "Billy Summers": "A hitman who only kills bad people takes one last job that is a setup, then hides out writing his life story.", "Gwendy's Final Task": "Adult Gwendy, now a senator, must carry the button box to a space station to dispose of it beyond evil's reach.", "Fairy Tale": "Charlie Reade inherits a house with a shed that opens onto Empis, a dark fairy-tale kingdom, and quests to save it with his dog Radar.", "Holly": "Holly Gibney investigates a disappearance that leads to a pair of respectable, elderly serial killers.", "You Like It Darker": "Twelve stories including 'Danny Coughlin's Bad Dream', 'Rattlesnakes' (a Cujo sequel), and 'The Answer Man'.", "Never Flinch": "Holly Gibney bodyguards a feminist activist targeted by a stalker while a killer murders innocents to balance a wrongful conviction.", "Other Worlds Than These": "Jack Sawyer returns to the Territories to stop an infected gang and the Gullet at the edge of Mid-World, completing the Talisman trilogy King began with Straub."}).map(([t,d])=>[id(t),d])));
 Object.assign(additionalGenreTags,Object.fromEntries(Object.entries({"Carrie": {"Horror": [], "Supernatural thriller": []}, "'Salem's Lot": {"Horror": [], "Vampire fiction": []}, "The Shining": {"Horror": [], "Psychological horror": [], "Supernatural thriller": []}, "Rage": {"Psychological thriller": [], "Crime fiction": []}, "The Stand": {"Post-apocalyptic horror": [], "Dark fantasy": [], "Epic fiction": []}, "Night Shift": {"Horror": [], "Short stories": []}, "The Long Walk": {"Dystopian thriller": [], "Science fiction": []}, "The Dead Zone": {"Supernatural thriller": [], "Horror": []}, "Firestarter": {"Science fiction thriller": [], "Horror": []}, "Cujo": {"Horror": [], "Thriller": []}, "Roadwork": {"Psychological thriller": [], "Crime fiction": []}, "The Running Man": {"Dystopian thriller": [], "Science fiction": []}, "The Dark Tower: The Gunslinger": {"Dark fantasy": [], "Western": [], "Science fiction": []}, "Different Seasons": {"Drama": [], "Horror": [], "Novellas": []}, "Christine": {"Horror": [], "Supernatural thriller": []}, "Pet Sematary": {"Horror": [], "Supernatural thriller": []}, "Cycle of the Werewolf": {"Horror": [], "Werewolf fiction": [], "Illustrated novella": []}, "The Talisman": {"Fantasy": [], "Horror": [], "Quest fiction": []}, "Thinner": {"Horror": [], "Supernatural thriller": []}, "The Eyes of the Dragon": {"Fantasy": [], "Fairy tale": []}, "Skeleton Crew": {"Horror": [], "Short stories": []}, "It": {"Horror": [], "Supernatural thriller": [], "Coming-of-age": []}, "The Dark Tower: The Drawing of the Three": {"Dark fantasy": [], "Horror": []}, "Misery": {"Horror": [], "Psychological thriller": []}, "The Tommyknockers": {"Horror": [], "Science fiction": []}, "The Dark Half": {"Horror": []}, "Four Past Midnight": {"Horror": [], "Novella collection": []}, "The Dark Tower: The Waste Lands": {"Dark fantasy": [], "Horror": []}, "Needful Things": {"Horror": []}, "Gerald's Game": {"Horror": [], "Psychological thriller": []}, "Dolores Claiborne": {"Psychological thriller": [], "Crime": []}, "Nightmares & Dreamscapes": {"Horror": [], "Short story collection": []}, "Insomnia": {"Horror": [], "Dark fantasy": []}, "Rose Madder": {"Horror": [], "Dark fantasy": []}, "The Green Mile": {"Horror": [], "Historical fiction": [], "Serial novel": []}, "Desperation": {"Horror": []}, "The Regulators": {"Horror": []}, "The Dark Tower: Wizard and Glass": {"Dark fantasy": [], "Horror": []}, "Bag of Bones": {"Horror": [], "Ghost story": []}, "The Girl Who Loved Tom Gordon": {"Horror": [], "Survival": []}, "Hearts in Atlantis": {"Horror": [], "Novella collection": []}, "Dreamcatcher": {"Horror": [], "Science fiction": []}, "Black House": {"Horror": [], "Fantasy": []}, "From a Buick 8": {"Horror": []}, "Everything's Eventual": {"Horror": [], "Short stories": []}, "The Dark Tower: Wolves of the Calla": {"Fantasy": [], "Western": []}, "The Dark Tower: Song of Susannah": {"Fantasy": [], "Western": []}, "The Dark Tower": {"Fantasy": [], "Western": []}, "The Colorado Kid": {"Crime": [], "Mystery": []}, "Cell": {"Horror": [], "Science fiction": []}, "Lisey's Story": {"Horror": [], "Romance": []}, "Blaze": {"Crime": []}, "Duma Key": {"Horror": []}, "Just After Sunset": {"Horror": [], "Short stories": []}, "Under the Dome": {"Science fiction": [], "Thriller": []}, "UR": {"Science fiction": [], "Novella": []}, "Blockade Billy": {"Horror": [], "Novella": [], "Sports": []}, "Full Dark, No Stars": {"Horror": [], "Novellas": []}, "11/22/63": {"Science fiction": [], "Historical": []}, "The Dark Tower: The Wind Through the Keyhole": {"Fantasy": [], "Western": []}, "Joyland": {"Crime": [], "Horror": []}, "Doctor Sleep": {"Horror": []}, "The Dark Man": {"Poetry": [], "Horror": []}, "Mr. Mercedes": {"Crime": [], "Thriller": []}, "Revival": {"Horror": [], "Supernatural thriller": []}, "Finders Keepers": {"Crime": [], "Thriller": []}, "The Bazaar of Bad Dreams": {"Horror": [], "Short stories": [], "Collection": []}, "End of Watch": {"Crime": [], "Supernatural thriller": []}, "Sleeping Beauties": {"Horror": [], "Fantasy": [], "Dystopian": []}, "Gwendy's Button Box": {"Horror": [], "Novella": [], "Fantasy": []}, "The Outsider": {"Horror": [], "Crime": [], "Supernatural thriller": []}, "Elevation": {"Fantasy": [], "Novella": [], "Drama": []}, "The Institute": {"Horror": [], "Science fiction": [], "Thriller": []}, "If It Bleeds": {"Horror": [], "Novella collection": []}, "Later": {"Crime": [], "Horror": [], "Hard Case Crime": []}, "Billy Summers": {"Crime": [], "Thriller": []}, "Gwendy's Final Task": {"Horror": [], "Science fiction": [], "Fantasy": []}, "Fairy Tale": {"Fantasy": [], "Horror": []}, "Holly": {"Crime": [], "Horror": [], "Thriller": []}, "You Like It Darker": {"Horror": [], "Short stories": [], "Collection": []}, "Never Flinch": {"Crime": [], "Thriller": []}, "Other Worlds Than These": {"Fantasy": [], "Horror": [], "Adventure": []}}).map(([t,g])=>[id(t),g])));
 patch("Carrie","original-candidate",{"year": 1974, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 199, "printingNote": "First edition 1974-04-05, $5.95, 'First Edition' stated, P6 gutter code p.199. Trap: Aug 1975 book-club edition (cat. 1191). Sources: https://www.isfdb.org/cgi-bin/title.cgi?766 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-385-08695-4"});
 patch("Carrie","first-paperback",{"year": 1975, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 245, "printingNote": "Apr 1975, $1.75; early copies carry no ISBN; cover art has no title/author text; first-printing number line runs 1-9. Source: https://www.isfdb.org/cgi-bin/title.cgi?766", "catalogNumber": "E6410"});
 patch("'Salem's Lot","original-candidate",{"year": 1975, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 439, "printingNote": "Sep 1975, Q37 gutter code p.439. Three jacket states: $8.95 with 'Father Cody' error (25 in-house copies, rare), price-clipped/$7.95 Father Cody, $7.95 Father Callahan. Trap: Dec 1975 BCE (405pp). Sources: https://www.isfdb.org/cgi-bin/title.cgi?1272 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-385-00751-5"});
 patch("'Salem's Lot","first-paperback",{"year": 1976, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 427, "printingNote": "Aug 1976, $1.95; black embossed face with red blood drop, no title/author text, cover art Jim Plumeri. Source: https://www.isfdb.org/cgi-bin/title.cgi?1272", "catalogNumber": "J7112"});
 patch("The Shining","original-candidate",{"year": 1977, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 447, "printingNote": "1977-01-28, $8.95, R49 gutter code. Sources: https://www.isfdb.org/cgi-bin/title.cgi?1234 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-385-12167-9"});
 patch("The Shining","first-paperback",{"year": 1978, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 447, "printingNote": "Jan 1978, $2.50, silver-foil/mirror cover, 'Author of Carrie and 'Salem's Lot'. Traps: $2.95 1980 printing (ISBN 0-451-09216-3) and movie-era printings. Source: https://www.isfdb.org/cgi-bin/title.cgi?1234", "isbn": "0-451-07872-1", "catalogNumber": "E7872"});
 patch("Rage","original-candidate",{"year": 1985, "publisher": "NAL Books (The Bachman Books omnibus)", "format": "Hardcover", "country": "US", "pages": "x+692", "printingNote": "First hardcover appearance of Rage, in the four-novel Bachman omnibus (Oct 1985, $19.95, 'First (Omnibus) Printing'). No standalone first hardcover exists; jacket not staged (same omnibus jacket would repeat across four titles) - decision for Scott. Source: https://skcollector.com/OtherEditions/bachmanbooks.html", "isbn": "0-453-00507-1"});
 patch("Rage","first-paperback",{"year": 1977, "publisher": "Signet / New American Library", "format": "Mass market paperback (original)", "country": "US", "pages": 211, "printingNote": "Paperback original as Richard Bachman, Sep 1977, $1.50; the only standalone edition. Source: https://www.isfdb.org/cgi-bin/title.cgi?517", "isbn": "0-451-07645-1", "catalogNumber": "W7645"});
 patch("The Stand","original-candidate",{"year": 1978, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 823, "printingNote": "Nov 1978, $12.95, 'First Edition' stated, T39 gutter code p.823, cover art John Cayea. Trap: BCE cat. 2138. Later revised text: Complete & Uncut, Doubleday 1990, ISBN 0-385-19957-0. Sources: https://www.isfdb.org/cgi-bin/title.cgi?1148 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-385-12168-7"});
 patch("The Stand","first-paperback",{"year": 1980, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 817, "printingNote": "Jan 1980, $2.95, cover art Don Brautigam (black cover, crow/face with glowing red-orange eyes, 'From the author of The Shining & The Dead Zone', 'A Novel of Ultimate Horror'). Same ISBN reused at higher prices ($4.50 state ISBN 0-451-12159-7) - stock images unverifiable. Source: https://www.isfdb.org/cgi-bin/title.cgi?1148", "isbn": "0-451-09013-6"});
 patch("Night Shift","original-candidate",{"year": 1978, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": "xxii+336", "printingNote": "1978-02-17, $8.95, S52 gutter code p.336. Sources: https://www.isfdb.org/cgi-bin/title.cgi?36906 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-385-12991-2"});
 patch("Night Shift","first-paperback",{"year": 1979, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": "xxii+327", "printingNote": "Feb 1979, $2.50. Source: https://www.isfdb.org/cgi-bin/title.cgi?36906", "isbn": "0-451-08510-8", "catalogNumber": "E8510"});
 patch("The Long Walk","original-candidate",{"year": 1985, "publisher": "NAL Books (The Bachman Books omnibus)", "format": "Hardcover", "country": "US", "pages": "x+692", "printingNote": "First hardcover appearance of The Long Walk, in the four-novel Bachman omnibus (Oct 1985, $19.95, 'First (Omnibus) Printing'). No standalone first hardcover exists; jacket not staged (same omnibus jacket would repeat across four titles) - decision for Scott. Source: https://skcollector.com/OtherEditions/bachmanbooks.html", "isbn": "0-453-00507-1"});
 patch("The Long Walk","first-paperback",{"year": 1979, "publisher": "Signet / New American Library", "format": "Mass market paperback (original)", "country": "US", "pages": 245, "printingNote": "Paperback original as Richard Bachman, Jul 1979, $1.95 (Canadian $2.25); some sources give 244pp. Source: https://www.isfdb.org/cgi-bin/title.cgi?516", "isbn": "0-451-08754-2", "catalogNumber": "J8754"});
 patch("The Dead Zone","original-candidate",{"year": 1979, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": 426, "printingNote": "1979-08-16, $11.95. Sources: https://www.isfdb.org/cgi-bin/title.cgi?2136 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-670-26077-0"});
 patch("The Dead Zone","first-paperback",{"year": 1980, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 402, "printingNote": "Aug 1980, $3.50. Source: https://www.isfdb.org/cgi-bin/title.cgi?2136", "isbn": "0-451-09338-0", "catalogNumber": "E9338"});
 patch("Firestarter","original-candidate",{"year": 1980, "publisher": "Phantasia Press", "format": "Hardcover (limited)", "country": "US", "pages": 428, "printingNote": "Signed limited edition, Jul 1980, $35, preceding the trade edition by about a month; not the counted first hardcover. Source: https://www.isfdb.org/cgi-bin/title.cgi?1940 Also: first-hardcover Viking 1980 hardcover. Aug 1980, $13.95. Sources: https://www.isfdb.org/cgi-bin/title.cgi?1940 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-932096-05-0"});
 patch("Firestarter","first-paperback",{"year": 1981, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 404, "printingNote": "Aug 1981, $3.95, '#1 From the Author of The Dead Zone'. First-printing cover background is white/cream (verified from a full-number-line-to-1 copy); black background is a later printing state. Traps: F9964 state naming Cujo, 1984 ISBN 0-451-13234-3, movie tie-ins. Note: ISFDB lists ISBN 0-451-15031-7 for Aug 1981; seller listings tie E9964/0-451-09964-8 to the first printing. Source: https://www.isfdb.org/cgi-bin/title.cgi?1940", "isbn": "0-451-09964-8", "catalogNumber": "E9964"});
 patch("Cujo","original-candidate",{"year": 1981, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": 319, "printingNote": "Sep 1981, $13.95. Sources: https://www.isfdb.org/cgi-bin/title.cgi?2292 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-670-45193-2"});
 patch("Cujo","first-paperback",{"year": 1982, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 304, "printingNote": "Aug 1982, $3.95. Source: https://www.isfdb.org/cgi-bin/title.cgi?2292", "isbn": "0-451-11729-8", "catalogNumber": "AE1729"});
 patch("Roadwork","original-candidate",{"year": 1985, "publisher": "NAL Books (The Bachman Books omnibus)", "format": "Hardcover", "country": "US", "pages": "x+692", "printingNote": "First hardcover appearance of Roadwork, in the four-novel Bachman omnibus (Oct 1985, $19.95, 'First (Omnibus) Printing'). No standalone first hardcover exists; jacket not staged (same omnibus jacket would repeat across four titles) - decision for Scott. Source: https://skcollector.com/OtherEditions/bachmanbooks.html", "isbn": "0-453-00507-1"});
 patch("Roadwork","first-paperback",{"year": 1981, "publisher": "Signet / New American Library", "format": "Mass market paperback (original)", "country": "US", "pages": 247, "printingNote": "Paperback original as Richard Bachman, Mar 1981, $2.25. Source: https://www.isfdb.org/cgi-bin/title.cgi?515", "isbn": "0-451-09668-1", "catalogNumber": "451-E9668"});
 patch("The Running Man","original-candidate",{"year": 1985, "publisher": "NAL Books (The Bachman Books omnibus)", "format": "Hardcover", "country": "US", "pages": "x+692", "printingNote": "First hardcover appearance of The Running Man, in the four-novel Bachman omnibus (Oct 1985, $19.95, 'First (Omnibus) Printing'). No standalone first hardcover exists; jacket not staged (same omnibus jacket would repeat across four titles) - decision for Scott. Source: https://skcollector.com/OtherEditions/bachmanbooks.html", "isbn": "0-453-00507-1"});
 patch("The Running Man","first-paperback",{"year": 1982, "publisher": "Signet / New American Library", "format": "Mass market paperback (original)", "country": "US", "pages": 219, "printingNote": "Paperback original as Richard Bachman, May 1982, $2.50. Source: https://www.isfdb.org/cgi-bin/title.cgi?514", "isbn": "0-451-11508-2", "catalogNumber": "451-AE1508"});
 patch("The Dark Tower: The Gunslinger","original-candidate",{"year": 1982, "publisher": "Donald M. Grant", "format": "Hardcover", "country": "US", "pages": 224, "printingNote": "Jun 1982 trade issue, $20, 10,000 copies, illustrated by Michael Whelan; signed limited ISBN 0-937986-51-8, $60, 500 numbered. First-issue jacket carries dual $20/$60 pricing; 1984 second trade printing jacket shows single $20. Source: https://www.isfdb.org/cgi-bin/title.cgi?2165", "isbn": "0-937986-50-X"});
 patch("The Dark Tower: The Gunslinger","first-paperback",{"year": 1989, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 315, "printingNote": "First US mass market, Jul 1989, $4.95 (AbeBooks ISBN page gives 320pp; seller states $4.95 rear cover, full number line). Source: https://www.isfdb.org/cgi-bin/title.cgi?2165 Also: original-candidate Plume 1988 trade paperback. First paperback of any kind, Sep 1988, $10.95 - but a trade paperback; superseded for the catalog by the 1989 mass market per the no-trade-if-MM rule. Source: https://www.isfdb.org/cgi-bin/title.cgi?2165", "isbn": "0-451-16052-5"});
 patch("Different Seasons","original-candidate",{"year": 1982, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": 527, "printingNote": "Aug 1982, $16.95, cover art Kinuko Y. Craft. Sources: https://www.isfdb.org/cgi-bin/title.cgi?36905 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-670-27266-3"});
 patch("Different Seasons","first-paperback",{"year": 1983, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 507, "printingNote": "Aug 1983, $3.95 (Canada $4.95). Issued in four simultaneous color variants (blue/yellow/orange/green); staged cover is the blue variant. Source: https://www.isfdb.org/cgi-bin/title.cgi?36905", "isbn": "0-451-12434-0", "catalogNumber": "AE2434"});
 patch("Christine","original-candidate",{"year": 1983, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": 526, "printingNote": "Apr 1983, $16.95; first-issue jacket flap code 04163083. (Grant signed limited, Jul 1983, $65, also exists.) Sources: https://www.isfdb.org/cgi-bin/title.cgi?2241 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-670-22026-4"});
 patch("Christine","first-paperback",{"year": 1983, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": "xvi+503", "printingNote": "Dec 1983, $3.95. Trap: AE2838 (Jan 1984) is the movie-photo-insert variant. Sources: https://www.isfdb.org/cgi-bin/title.cgi?2241 ; ISFDB pub https://www.isfdb.org/cgi-bin/pl.cgi?223945", "isbn": "0-451-12837-0", "catalogNumber": "AE2837"});
 patch("Pet Sematary","original-candidate",{"year": 1983, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 374, "printingNote": "1983-11-04, $15.95; first-issue jacket $15.95 with 1183 code on rear flap, Tabitha King 'Caretakers' listing dated 1982 (second state 1983); Y38 gutter code p.374. Sources: https://www.isfdb.org/cgi-bin/title.cgi?1396 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-385-18244-9"});
 patch("Pet Sematary","first-paperback",{"year": 1984, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 411, "printingNote": "Nov 1984, $4.50 (Canada $4.95), cover art Linda Fennimore; Canadian first printing number line starts at 2, simultaneous with US. Source: https://www.isfdb.org/cgi-bin/title.cgi?1396", "isbn": "0-451-13237-8", "catalogNumber": "AE3237"});
 patch("Cycle of the Werewolf","original-candidate",{"year": 1983, "publisher": "Land of Enchantment", "format": "Hardcover", "country": "US", "pages": 114, "printingNote": "Nov 1983 trade issue, $28.95, quarto (8.75x11.25 in), illustrated by Berni Wrightson, orange jacket; signed limited ISBN 0-9603828-1-X, $100. Source: https://www.isfdb.org/cgi-bin/title.cgi?765", "isbn": "0-9603828-2-8"});
 patch("Cycle of the Werewolf","first-paperback",{"year": 1985, "publisher": "Signet / New American Library", "format": "Trade paperback", "country": "US", "pages": 128, "printingNote": "Apr 1985, $8.95 (Canada $9.95). No mass market exists (illustrated large format), so the trade paperback is the counted paperback. Trap: some first-printing copies carry a publisher-applied 'Silver Bullet' movie tie-in sticker. Source: https://www.isfdb.org/cgi-bin/title.cgi?765", "isbn": "0-451-82111-4", "catalogNumber": "451-XE211"});
 patch("The Talisman","original-candidate",{"year": 1984, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": 646, "printingNote": "Nov 1984, $18.95; two simultaneous jacket states (author name in red / in gold). (Grant signed limited, Feb 1985, ISBN 0-937986-65-8, $120, also exists.) Sources: https://www.isfdb.org/cgi-bin/title.cgi?1050 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-670-69199-2"});
 patch("The Talisman","first-paperback",{"year": 1985, "publisher": "Berkley", "format": "Mass market paperback", "country": "US", "pages": 770, "printingNote": "Nov 1985, $4.95 (Canada $6.50); black cover, red STEPHEN KING / pale THE TALISMAN / red PETER STRAUB, shattered-glass graphic, 'Sensational #1 Bestseller'. AbeBooks gives 768pp. Sources: https://www.isfdb.org/cgi-bin/title.cgi?1050 ; ISFDB pub https://www.isfdb.org/cgi-bin/pl.cgi?48334", "isbn": "0-425-08181-8"});
 patch("Thinner","original-candidate",{"year": 1984, "publisher": "NAL Books", "format": "Hardcover", "country": "US", "pages": 309, "printingNote": "Nov 1984 (pub. Nov 19; ISFDB says Dec), $12.95, credited to Richard Bachman only. Trap: book-club jacket has no price (BCE cat. 6494). Sources: https://www.isfdb.org/cgi-bin/title.cgi?513 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-453-00468-7"});
 patch("Thinner","first-paperback",{"year": 1985, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 318, "printingNote": "Sep 1985, $4.50 (Canada $4.95). First PB cover already credits 'STEPHEN KING writing as RICHARD BACHMAN' with '#1 Nationwide Bestseller' and red handprint (Bachman identity revealed Feb 1985, before the PB); Bachman-only credit is the HC state. Canadian first printing number line starts at 2. Later ISBN 0-451-16134-3 is a reprint state. Sources: https://www.isfdb.org/cgi-bin/title.cgi?513 ; ISFDB pub https://www.isfdb.org/cgi-bin/pl.cgi?625307", "isbn": "0-451-13796-5", "catalogNumber": "AE3796"});
 patch("The Eyes of the Dragon","original-candidate",{"year": 1987, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": 326, "printingNote": "First trade edition, Jan/Feb 1987, $18.95, illustrated by David Palladini, green embossed dragon-scale jacket (first-printing point), text slightly revised. True first publication was the Philtrum Press limited edition, 1984, $120, 1,250 signed slipcased copies, no dust jacket — limited state noted, not counted as trade first; Scott decision flagged.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?764", "isbn": "0-670-81458-X"});
 patch("The Eyes of the Dragon","first-paperback",{"year": 1988, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 380, "printingNote": "Jan 1988, $4.50 (Canada $5.95), dark teal/green dragon cover. Source: https://www.isfdb.org/cgi-bin/title.cgi?764", "isbn": "0-451-15125-9", "catalogNumber": "AE5125"});
 patch("Skeleton Crew","original-candidate",{"year": 1985, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 512, "printingNote": "1985-06-21, $18.95. (Scream/Press signed limited, Oct 1985, also exists.) Sources: https://www.isfdb.org/cgi-bin/title.cgi?36904 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-399-13039-X"});
 patch("Skeleton Crew","first-paperback",{"year": 1986, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 573, "printingNote": "Jun 1986, $4.95 (Canada $5.95), monkey cover, 'Nationwide Bestseller'. Trap: stock image under later ISBN 9780451223296. Source: https://www.isfdb.org/cgi-bin/title.cgi?36904", "isbn": "0-451-14293-4", "catalogNumber": "AE4293"});
 patch("It","original-candidate",{"year": 1986, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": 1138, "printingNote": "1986-09-15, $22.95. Sources: https://www.isfdb.org/cgi-bin/title.cgi?1695 ; https://stephenking.com/other/identifying_first_editions.pdf", "isbn": "0-670-81302-8"});
 patch("It","first-paperback",{"year": 1987, "publisher": "Signet / New American Library", "format": "Mass market paperback", "country": "US", "pages": 1093, "printingNote": "Aug/Sep 1987, $4.95. Source: https://www.isfdb.org/cgi-bin/title.cgi?1695", "isbn": "0-451-14951-3", "catalogNumber": "AE4951"});
 patch("The Dark Tower: The Drawing of the Three","original-candidate",{"year": 1987, "publisher": "Donald M. Grant", "format": "Hardcover", "country": "US", "pages": 400, "printingNote": "Trade first edition, $35.00; jacket by Phil Hale. Simultaneous signed limited 0-937986-90-9, $100.", "source": "https://www.stephenkingcollector.com/limited/dt2.html", "isbn": "0-937986-91-7"});
 patch("The Dark Tower: The Drawing of the Three","first-paperback",{"year": 1990, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 463, "printingNote": "First Signet Printing, Jan 1990, $5.95 (C$6.95). Also: first-paperback-trade Plume 1989 Trade paperback. First paperback of any kind, Mar 1989, $12.95; superseded in catalog by mass market.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?8984", "isbn": "0-451-16352-4", "catalogNumber": "AE6352"});
 patch("Misery","original-candidate",{"year": 1987, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": 310, "printingNote": "First published 1987 by Viking Penguin, $18.95; jacket by Bob Giusti.", "source": "https://www.stephenkingcollector.com/1st/misery.html", "isbn": "978-0-670-81364-3"});
 patch("Misery","first-paperback",{"year": 1988, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 338, "printingNote": "First Signet Printing, June 1988, $4.95 (C$6.95); early printings carry step-back Misery's Return insert.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?425813", "isbn": "0-451-15355-3", "catalogNumber": "AE5355"});
 patch("The Tommyknockers","original-candidate",{"year": 1987, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 558, "printingNote": "First edition, $19.95; number line to 1; red/gold author-name jacket states.", "source": "https://www.stephenkingcollector.com/1st/tommyknockers.html", "isbn": "978-0-399-13314-5"});
 patch("The Tommyknockers","first-paperback",{"year": 1988, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 747, "printingNote": "First Signet Printing, Nov 1988, $5.95 (C$6.95). ISFDB also lists 0-451-15981-0 same date/price as international edition; domestic ISBN used.", "source": "https://isfdb.org/cgi-bin/title.cgi?987", "isbn": "0-451-15660-9", "catalogNumber": "AE5660"});
 patch("The Dark Half","original-candidate",{"year": 1989, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": 431, "printingNote": "First edition, $21.95.", "source": "https://www.stephenkingcollector.com/1st/darkhalf.html", "isbn": "0-670-82982-X"});
 patch("The Dark Half","first-paperback",{"year": 1990, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 484, "printingNote": "First Signet Printing, Oct 1990, $5.95 (C$7.95); cover by Don Brautigam.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?625279", "isbn": "0-451-16731-7"});
 patch("Four Past Midnight","original-candidate",{"year": 1990, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": "xvi+763", "printingNote": "First edition, Sep 1990, $22.95; jacket by Rob Wood.", "source": "https://www.stephenkingcollector.com/1st/fourpastmidnight.html", "isbn": "0-670-83538-2"});
 patch("Four Past Midnight","first-paperback",{"year": 1991, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": "xvi+744", "printingNote": "First Signet Printing, Sep 1991, $6.99 (C$7.99); ISFDB notes first printing by number line.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?432099", "isbn": "0-451-17038-5"});
 patch("The Dark Tower: The Waste Lands","original-candidate",{"year": 1991, "publisher": "Donald M. Grant", "format": "Hardcover", "country": "US", "pages": 512, "printingNote": "Trade first edition, Sep 1991, $38.00; jacket by Ned Dameron, red cloth. Signed limited 0-937986-16-X simultaneous.", "source": "https://www.stephenkingcollector.com/limited/dt3.html", "isbn": "0-937986-17-8"});
 patch("The Dark Tower: The Waste Lands","first-paperback",{"year": 1993, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 590, "printingNote": "First Signet Printing, Jan 1993, $6.99. Undated 0-451-17475-5 at $5.99 also listed; not used, unverified. Also: first-paperback-trade Plume 1992 Trade paperback. First paperback of any kind, Jan 1992, $15.00; superseded in catalog by mass market.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2163", "isbn": "0-451-17331-7"});
 patch("Needful Things","original-candidate",{"year": 1991, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": 690, "printingNote": "First edition, Oct 1991, $24.95 (C$29.99); jacket by Rob Wood, foil front element in first state.", "source": "https://www.stephenkingcollector.com/1st/needfulthings.html", "isbn": "0-670-83953-1"});
 patch("Needful Things","first-paperback",{"year": 1992, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 736, "printingNote": "First Signet Printing, July 1992, $6.99 (C$7.99); metallic embossed lettering.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1481", "isbn": "0-451-17281-7", "catalogNumber": "AE7281"});
 patch("Gerald's Game","original-candidate",{"year": 1992, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": 332, "printingNote": "First edition, Sep 1992, $23.50; jacket by Rob Wood.", "source": "https://www.stephenkingcollector.com/1st/geraldsgame.html", "isbn": "0-670-84650-3"});
 patch("Gerald's Game","first-paperback",{"year": 1993, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 445, "printingNote": "First Signet Printing, July 1993, $6.99; red cover, gold embossed title, handcuff/bedpost art by Rob Wood. ISFDB's 0-451-17811-4 dated 1993-07 appears erroneous/secondary; 17646 copies carry the First Signet Printing statement.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?425837", "isbn": "0-451-17646-4"});
 patch("Dolores Claiborne","original-candidate",{"year": 1993, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": "[14]+305", "printingNote": "First edition, Jan 1993, $23.50; jacket by Rob Wood.", "source": "https://www.stephenkingcollector.com/1st/doloresclaiborne.html", "isbn": "0-670-84452-7"});
 patch("Dolores Claiborne","first-paperback",{"year": 1993, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": "xvii+372", "printingNote": "First Signet Printing, Dec 1993, $6.99 (C$7.99); cover by Don Brautigam; new King foreword exclusive to this edition.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?10528", "isbn": "0-451-17709-6", "catalogNumber": "AE7709"});
 patch("Nightmares & Dreamscapes","original-candidate",{"year": 1993, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": 593, "printingNote": "First edition, Sep 1993, $27.50; jacket by Rob Wood.", "source": "https://www.stephenkingcollector.com/1st/nightmares.html", "isbn": "0-670-85108-6"});
 patch("Nightmares & Dreamscapes","first-paperback",{"year": 1994, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": "x+692", "printingNote": "First Signet Printing, Sep 1994, $6.99 (C$8.99); number line 10 to 1.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?425840+c", "isbn": "0-451-18023-2"});
 patch("Insomnia","original-candidate",{"year": 1994, "publisher": "Mark V. Ziesing", "format": "Hardcover", "country": "US", "printingNote": "Signed limited, June 1994, $75.00; precedes trade edition. Also: first-hardcover Viking 1994 Hardcover. Trade first edition, Oct 1994, $27.95; design Neil Stuart, illustration David Johnson; two jacket states. Book club edition carries same number line - priced jacket distinguishes.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1710", "isbn": "0-929480-37-6"});
 patch("Insomnia","first-paperback",{"year": 1995, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 663, "printingNote": "First Signet Printing, Sep 1995, $7.50 (C$8.99); full number line.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?18311+c", "isbn": "0-451-18496-3", "catalogNumber": "AE8496"});
 patch("Rose Madder","original-candidate",{"year": 1995, "publisher": "Viking", "format": "Hardcover", "country": "US", "pages": "[10]+420", "printingNote": "First edition, July 1995, $25.95; jacket by George Kerrigan, jacket code 0795.", "source": "https://www.stephenkingcollector.com/1st/rosemadder.html", "isbn": "0-670-85869-2"});
 patch("Rose Madder","first-paperback",{"year": 1996, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 479, "printingNote": "First Signet Printing, June 1996, $7.50; first printing by number line; frontispiece by Mark Geyer.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?28512", "isbn": "0-451-18636-2"});
 patch("The Green Mile","original-candidate",{"year": 2000, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 399, "printingNote": "First hardcover edition, Oct 2000, $25.00; jacket by John Fontana.", "source": "https://stephenkingcollector.com/1st/greenmile.html", "isbn": "0-7432-1089-1"});
 patch("The Green Mile","first-paperback",{"year": 1996, "publisher": "Signet", "format": "Mass market paperback (6 installments)", "country": "US", "pages": 92, "printingNote": "Part 1 The Two Dead Girls, 28 Mar 1996, $2.99. Pt2 The Mouse on the Mile 9780451190529, 25 Apr; Pt3 Coffey's Hands 9780451190543, 30 May; Pt4 The Bad Death of Eduard Delacroix 9780451190550, 27 June; Pt5 Night Journey 9780451190567, 25 July; Pt6 Coffey on the Mile 9780451190574, 29 Aug, $3.99. Also: collected-paperback Signet 1996 Mass market paperback boxed set. Boxed set of six installments, Sep 1996, $18.94; not a first. Also: collected-paperback-trade Plume 1997 Trade paperback. First collected one-volume paperback, May 1997; not a first.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?48946", "isbn": "9780451190499"});
 patch("Desperation","original-candidate",{"year": 1996, "publisher": "Donald M. Grant", "format": "Hardcover", "country": "US", "pages": 524, "printingNote": "Limited edition, Aug 1996, $75.00 (deluxe 1-880418-35-5, $175); art by Don Maitz. Also: first-hardcover Viking 1996 Hardcover. Trade first edition, Sep 1996, $27.95; jacket by Mark Ryden.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?3155", "isbn": "1-880418-36-3"});
 patch("Desperation","first-paperback",{"year": 1997, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 547, "printingNote": "First Signet Printing, Aug 1997, $7.99 (C$9.99); cover by John Jude Palencar. International ISBN 0-451-19191-9 not used.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?425885", "isbn": "0-451-18846-2"});
 patch("The Regulators","original-candidate",{"year": 1996, "publisher": "Dutton", "format": "Hardcover", "country": "US", "pages": "466+[9]", "printingNote": "First edition, Sep 1996, $24.95, as Richard Bachman; jacket by Mark Ryden.", "source": "https://www.stephenkingcollector.com/1st/regulators.html", "isbn": "0-525-94190-8"});
 patch("The Regulators","first-paperback",{"year": 1997, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": 498, "printingNote": "First Signet Printing, Sep 1997, $7.99; cover by John Jude Palencar; embossed cover with step-back. International ISBN 0-451-19192-7 not used.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?187971", "isbn": "0-451-19101-3"});
 patch("The Dark Tower: Wizard and Glass","original-candidate",{"year": 1997, "publisher": "Donald M. Grant", "format": "Hardcover", "country": "US", "pages": 787, "printingNote": "Trade first edition, Aug 1997, $45.00; jacket and plates by Dave McKean, black cloth/gilt. Signed limited two-volume 1-880418-37-1, $175, simultaneous.", "source": "https://www.stephenkingcollector.com/limited/dt4.html", "isbn": "1-880418-38-X"});
 patch("The Dark Tower: Wizard and Glass","first-paperback",{"year": 1998, "publisher": "Signet", "format": "Mass market paperback", "country": "US", "pages": "xv+702", "printingNote": "First Signet Printing, Nov 1998, $7.99. Also: first-paperback-trade Plume 1997 Trade paperback. First paperback of any kind, Nov 1997; superseded in catalog by mass market.", "source": "http://www.isfdb.org/cgi-bin/title.cgi?2164", "isbn": "0-451-19486-1"});
 patch("Bag of Bones","original-candidate",{"year": 1998, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 529, "printingNote": "First edition, Sep 1998, $28.00.", "source": "https://www.stephenkingcollector.com/1st/bagofbones.html", "isbn": "0-684-85350-7"});
 patch("Bag of Bones","first-paperback",{"year": 1999, "publisher": "Pocket Books", "format": "Mass market paperback", "country": "US", "pages": 732, "printingNote": "First Pocket printing, June 1999, $7.99; cover by Tom Hallman; new author's note.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?12530", "isbn": "0-671-02423-X"});
 patch("The Girl Who Loved Tom Gordon","original-candidate",{"year": 1999, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 224, "printingNote": "First edition, Apr 1999, $16.95; jacket by Shasti O'Leary.", "source": "https://www.stephenkingcollector.com/1st/tomgordon.html", "isbn": "0-684-86762-1"});
 patch("The Girl Who Loved Tom Gordon","first-paperback",{"year": 2000, "publisher": "Pocket Books", "format": "Mass market paperback", "country": "US", "pages": 264, "printingNote": "First Pocket printing, Feb 2000, $6.99; cover by Lisa Litwack.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?20335", "isbn": "0-671-04285-8"});
 patch("Hearts in Atlantis","original-candidate",{"year": 1999, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 523, "printingNote": "First edition, Sep 1999, $28.00; jacket by Phil Heffernan.", "source": "https://www.stephenkingcollector.com/1st/heartsinatlantis.html", "isbn": "0-684-85351-5"});
 patch("Hearts in Atlantis","first-paperback",{"year": 2000, "publisher": "Pocket Books", "format": "Mass market paperback", "country": "US", "pages": "[x]+673", "printingNote": "First Pocket printing, Aug 2000, $7.99; cover by Tom Hallman.", "source": "https://isfdb.org/cgi-bin/pl.cgi?16682", "isbn": "0-671-02424-8"});
 patch("Dreamcatcher","original-candidate",{"year": 2001, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 620, "printingNote": "Mar 2001, $28.00; full number line, no edition statement.", "source": "https://locusmag.com/index/yr2001/t24.htm", "isbn": "978-0-7432-1138-3"});
 patch("Dreamcatcher","first-paperback",{"year": 2001, "publisher": "Pocket Books", "format": "Mass market paperback", "country": "US", "pages": 882, "printingNote": "Dec 2001, $7.99. Later 2003 movie tie-in ISBN 9780743467520 rejected.", "source": "https://www.abebooks.com/9780743436274/Dreamcatcher-King-Stephen-074343627X/plp", "isbn": "978-0-7434-3627-4"});
 patch("Black House","original-candidate",{"year": 2001, "publisher": "Random House", "format": "Hardcover", "country": "US", "pages": 625, "printingNote": "Sep 2001, $28.95. Grant limited followed 2002 (1-880418-63-0), not counted.", "source": "https://www.publishersweekly.com/9780375504396", "isbn": "978-0-375-50439-6"});
 patch("Black House","first-paperback",{"year": 2002, "publisher": "Ballantine Books", "format": "Mass market paperback", "country": "US", "pages": 659, "printingNote": "Sep 2002, $7.99, 'First Ballantine Mass Market Domestic Edition'. May 2002 0-345-45121-X is export trap, not counted.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?657436", "isbn": "978-0-345-44103-4"});
 patch("From a Buick 8","original-candidate",{"year": 2002, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 356, "printingNote": "Sep 2002, $28.00.", "source": "https://www.publishersweekly.com/9780743211376", "isbn": "978-0-7432-1137-6"});
 patch("From a Buick 8","first-paperback",{"year": 2003, "publisher": "Pocket Books", "format": "Mass market paperback", "country": "US", "pages": 487, "printingNote": "Nov/Dec 2003, $7.99. July 2003 0-7434-5737-4 export trap; 2005 1-4165-2431-2 $5.99 reissue rejected.", "source": "https://isfdb.org/cgi-bin/title.cgi?22280", "isbn": "978-0-7434-1768-6"});
 patch("Everything's Eventual","original-candidate",{"year": 2002, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 459, "printingNote": "Mar 2002, $28.00.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?40037", "isbn": "978-0-7432-3515-0"});
 patch("Everything's Eventual","first-paperback",{"year": 2003, "publisher": "Pocket Books", "format": "Mass market paperback", "country": "US", "pages": 583, "printingNote": "Jan 2003, $7.99, 1st Pocket printing. 2005 $5.99 and 2007 trade/movie states rejected.", "source": "https://www.locusmag.com/2003/Monitor/NewInPaperback01a.html", "isbn": "978-0-7434-5735-4"});
 patch("The Dark Tower: Wolves of the Calla","original-candidate",{"year": 2003, "publisher": "Donald M. Grant / Scribner", "format": "Hardcover", "country": "US", "pages": 714, "printingNote": "Nov 2003, $35.00. Grant limited states $50/$200 not counted.", "source": "https://www.publishersweekly.com/9781880418567", "isbn": "978-1-880418-56-7"});
 patch("The Dark Tower: Wolves of the Calla","first-paperback",{"year": 2006, "publisher": "Pocket Books", "format": "Premium mass market paperback", "country": "US", "pages": 931, "printingNote": "Feb 2006, $9.99, extra-tall premium rack format. Also: trade paperback (not counted) Scribner 2005 Trade paperback. Jan 2005, $18.95; preceded mass market.", "source": "https://www.locusmag.com/index/yr2006/b28.htm", "isbn": "978-1-4165-1693-4"});
 patch("The Dark Tower: Song of Susannah","original-candidate",{"year": 2004, "publisher": "Donald M. Grant / Scribner", "format": "Hardcover", "country": "US", "pages": 432, "printingNote": "June 2004, $30.00.", "source": "https://www.publishersweekly.com/9781880418598", "isbn": "978-1-880418-59-8"});
 patch("The Dark Tower: Song of Susannah","first-paperback",{"year": 2006, "publisher": "Pocket Books", "format": "Premium mass market paperback", "country": "US", "pages": 544, "printingNote": "June 2006, $9.99, extra-tall premium edition. Also: trade paperback (not counted) Scribner 2005 Trade paperback. Apr 2005, $16.95.", "source": "https://www.locusmag.com/index/yr2006/b28.htm", "isbn": "978-1-4165-2149-5"});
 patch("The Dark Tower","original-candidate",{"year": 2004, "publisher": "Donald M. Grant / Scribner", "format": "Hardcover", "country": "US", "pages": 845, "printingNote": "Sep 2004, $35.00.", "source": "https://www.publishersweekly.com/9781880418628", "isbn": "978-1-880418-62-8"});
 patch("The Dark Tower","first-paperback",{"year": 2006, "publisher": "Pocket Books", "format": "Premium mass market paperback", "country": "US", "pages": 1050, "printingNote": "Sep 2006, $9.99, oversized premium paperback. Also: trade paperback (not counted) Scribner 2005 Trade paperback. Nov 2005, $18.95.", "source": "https://www.locusmag.com/index/yr2006/b28.htm", "isbn": "978-1-4165-2452-6"});
 patch("The Colorado Kid","original-candidate",{"year": 2007, "publisher": "PS Publishing", "format": "Hardcover", "country": "US", "pages": 175, "printingNote": "May/July 2007, \u00a325/$50 unsigned (3,333 copies this state). Edward Miller (Les Edwards) state shown; J.K. Potter 978-1-905834-02-0 and Glenn Chadbourne 978-1-905834-03-7 are equal first states. 2010 reprint rejected.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?275260", "isbn": "978-1-905834-01-3"});
 patch("The Colorado Kid","first-paperback",{"year": 2005, "publisher": "Hard Case Crime / Dorchester", "format": "Mass market paperback", "country": "US", "pages": 184, "printingNote": "Oct 2005, $5.99, HCC-013, pocket-sized original. Art Glen Orbik.", "source": "https://publishersweekly.com/9780843955842", "isbn": "978-0-8439-5584-2"});
 patch("Cell","original-candidate",{"year": 2006, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 351, "printingNote": "Jan/Feb 2006, $26.95.", "source": "https://www.publishersweekly.com/9780743292337", "isbn": "978-0-7432-9233-7"});
 patch("Cell","first-paperback",{"year": 2006, "publisher": "Pocket Star Books", "format": "Premium mass market paperback", "country": "US", "pages": 450, "printingNote": "Nov/Dec 2006, $9.99. ISFDB calls it trade by height; retail/premium rack format counted as MM.", "source": "https://www.locusmag.com/index/yr2006/b28.htm", "isbn": "978-1-4165-2451-9"});
 patch("Lisey's Story","original-candidate",{"year": 2006, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 513, "printingNote": "Oct 2006, $28.00.", "source": "https://www.publishersweekly.com/9780743289412", "isbn": "978-0-7432-8941-2"});
 patch("Lisey's Story","first-paperback",{"year": 2007, "publisher": "Pocket Books", "format": "Premium mass market paperback", "country": "US", "pages": 656, "printingNote": "June 2007, $9.99, tall rack format.", "source": "https://www.thriftbooks.com/w/liseys-story_stephen-king/284664/?isbn=1416523359", "isbn": "978-1-4165-2335-2"});
 patch("Blaze","original-candidate",{"year": 2007, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 285, "printingNote": "June 2007, $25.00, as Richard Bachman.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?886539", "isbn": "978-1-4165-5484-4"});
 patch("Blaze","first-paperback",{"year": 2008, "publisher": "Pocket Books", "format": "Mass market paperback (rack-sized)", "country": "US", "pages": 373, "printingNote": "Feb 2008, $9.99/C$12.99, 'First Pocket Books paperback edition'. Jan 2008 978-1-4165-4858-4 \u00a36.60 export trap rejected.", "source": "https://isfdb.org/cgi-bin/pl.cgi?325721", "isbn": "978-1-4165-5504-9"});
 patch("Duma Key","original-candidate",{"year": 2008, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 607, "printingNote": "Jan 22 2008, $28.00.", "source": "https://www.publishersweekly.com/9781416552512", "isbn": "978-1-4165-5251-2"});
 patch("Duma Key","first-paperback",{"year": 2008, "publisher": "Pocket Books", "format": "Premium mass market paperback", "country": "US", "pages": 769, "printingNote": "Oct/Nov 2008, $9.99. Canadian/export 978-1-4165-9931-9 rejected.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?72203", "isbn": "978-1-4165-5296-3"});
 patch("Just After Sunset","original-candidate",{"year": 2008, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 367, "printingNote": "Nov 11 2008, $28.00.", "source": "https://www.goodreads.com/work/editions/2927243-just-after-sunset", "isbn": "978-1-4165-8408-7"});
 patch("Just After Sunset","first-paperback",{"year": 2009, "publisher": "Pocket Books", "format": "Premium mass market paperback", "country": "US", "pages": 539, "printingNote": "Sep 22 2009, $9.99.", "source": "https://www.thriftbooks.com/w/just-after-sunset-by-stephen-king/246632/all-editions/", "isbn": "978-1-4165-8665-4"});
 patch("Under the Dome","original-candidate",{"year": 2009, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 1074, "printingNote": "Nov 2009, $35.00. Art Rex Bonomelli.", "source": "https://www.publishersweekly.com/9781439148501", "isbn": "978-1-4391-4850-1"});
 patch("Under the Dome","first-paperback",{"year": 2014, "publisher": "Pocket Books", "format": "Mass market paperback", "country": "US", "printingNote": "Feb 25 2014, $8.99; Part 2 Mar 25 2014 ISBN 9781476767284 $8.99. Single-volume MM June 2017 ISBN 9781501156793 delivered as alt. Also: trade paperback (not counted) Gallery Books 2010 Trade paperback. July 6 2010, $19.99, first paperback overall.", "source": "https://www.fictiondb.com/book/under-the-dome~stephen-king~257392.htm", "isbn": "978-1-4767-6727-7"});
 patch("UR","original-candidate",{"year": 2009, "publisher": "Amazon.com (Storyville LLC)", "format": "Kindle e-book", "country": "US", "printingNote": "Digital novella, Feb 2009; no standalone print hardcover or paperback. Heavily revised print appearance in The Bazaar of Bad Dreams (Scribner, 2015), not counted as a standalone edition.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1848105"});
 patch("Blockade Billy","original-candidate",{"year": 2010, "publisher": "Cemetery Dance Publications", "format": "Hardcover", "country": "US", "pages": 112, "printingNote": "Apr 20 2010, $25.00; first 10,000 with reproduction baseball card. Also: trade hardcover (not counted) Scribner 2010 Hardcover. May 25 2010, $14.99, paper-over-boards, adds 'Morality'; same Orbik art.", "source": "https://www.publishersweekly.com/9781587672286", "isbn": "978-1-58767-228-6"});
 patch("Full Dark, No Stars","original-candidate",{"year": 2010, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 368, "printingNote": "Nov 9 2010, $27.99 (Publishers Weekly lists $27.95).", "source": "https://www.publishersweekly.com/9781439192566", "isbn": "978-1-4391-9256-6"});
 patch("Full Dark, No Stars","first-paperback",{"year": 2011, "publisher": "Pocket Books", "format": "Premium mass market paperback", "country": "US", "pages": 560, "printingNote": "Sep 20 2011, $9.99. Cover image is an honest gap: circulating images carry the 2014 film/TV circle, and no pre-2014 first-printing cover has been traced. July 2011 9781451613537 export trap rejected. Also: trade paperback (not counted) Gallery Books 2011 Trade paperback. May 2011, first paperback overall.", "source": "https://www.bookweb.org/national-indie-bestsellers_extended-mass-market/2011-11-03%2000%3A00%3A00", "isbn": "978-1-4391-9260-3"});
 patch("11/22/63","original-candidate",{"year": 2011, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 849, "printingNote": "Nov 8 2011, $35.00. Signed limited 1,000 simultaneous, variant jacket, not counted.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?345359", "isbn": "978-1-4516-2728-2"});
 patch("11/22/63","first-paperback",{"year": 2016, "publisher": "Pocket Books", "format": "Mass market paperback", "country": "US", "pages": 1089, "printingNote": "Jan/Feb 2016, $9.99. Also: trade paperback (not counted) Gallery Books 2012 Trade paperback. July 2012, first paperback overall.", "source": "https://www.abebooks.com/9781501120602/112263-Novel-King-Stephen-1501120603/plp", "isbn": "978-1-5011-2060-2"});
 patch("The Dark Tower: The Wind Through the Keyhole","original-candidate",{"year": 2012, "publisher": "Donald M. Grant", "format": "Hardcover", "country": "US", "pages": 335, "printingNote": "Feb 21 2012, $75.00, art Jae Lee; preceded trade. Also: first hardcover (trade) Scribner 2012 Hardcover. Apr 24 2012, $27.00.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1388080", "isbn": "978-1-880418-76-5"});
 patch("The Dark Tower: The Wind Through the Keyhole","first-paperback",{"year": 2013, "publisher": "Pocket Books", "format": "Premium mass market paperback", "country": "US", "pages": 386, "printingNote": "Feb 26 2013, $9.99, art Cliff Nielsen; tall premium format. Also: trade paperback (not counted) Gallery Books 2012 Trade paperback. Nov 6 2012, $16.00.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1388080", "isbn": "978-1-4516-5809-5"});
 patch("Joyland","original-candidate",{"year": 2013, "publisher": "Titan Books / Hard Case Crime", "format": "Limited hardcover", "country": "US", "pages": 296, "printingNote": "June 11 2013, $40, 1,500 unsigned; numbered/signed 724 $75, lettered 26 $200. McGinnis jacket, different from PB. ISBN for gift state not independently verified.", "source": "https://stephenking.com/works/limited/joyland.html"});
 patch("Joyland","first-paperback",{"year": 2014, "publisher": "Hard Case Crime / Titan", "format": "Mass market paperback", "country": "US", "pages": 311, "printingNote": "May 27 2014; ISFDB $7.99, current publisher list $9.99 (price raised later). Also: first edition (trade paperback original) Hard Case Crime / Titan 2013 Trade paperback. June 4 2013, $12.95, HCC-112, 5x8in. Art Glen Orbik / Robert McGinnis.", "source": "https://www.penguinrandomhouse.com/books/223361/joyland-by-stephen-king/", "isbn": "978-1-78116-769-4"});
 patch("Doctor Sleep","original-candidate",{"year": 2013, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 531, "printingNote": "Sep 24 2013, $30.00. Cemetery Dance limiteds Oct 2013 not counted.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1554708", "isbn": "978-1-4767-2765-3"});
 patch("Doctor Sleep","first-paperback",{"year": 2016, "publisher": "Pocket Books", "format": "Mass market paperback", "country": "US", "pages": 672, "printingNote": "July 26 2016, $11.99 list (multiple indie listings; one S&S checklist snippet said $9.99). Also: trade paperback (not counted) Scribner / Gallery 2014 Trade paperback. June 10 2014, first paperback overall.", "source": "https://broadwaybooks.net/book/9781451698862", "isbn": "978-1-4516-9886-2"});
 patch("The Dark Man","original-candidate",{"year": 2013, "publisher": "Cemetery Dance Publications", "format": "Hardcover", "country": "US", "pages": 88, "printingNote": "July 30 2013, $25.00 trade hardcover, landscape. Also: slipcased trade state (not counted) Cemetery Dance Publications 2013 Hardcover with slipcase. $49.95, first 5,000, DIFFERENT jacket (blue house/tree) - not substituted.", "source": "https://www.cemeterydance.com/the-dark-man-an-illustrated-poem.html", "isbn": "978-1-58767-421-1"});
 patch("Mr. Mercedes","original-candidate",{"year": 2014, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 437, "printingNote": "First Scribner hardcover edition, June 3, 2014; $30.00 jacket price.", "source": "https://pictures.abebooks.com/isbn/9781476754451-us.jpg", "isbn": "9781476754451"});
 patch("Mr. Mercedes","first-paperback",{"year": 2015, "publisher": "Pocket Books", "format": "Mass Market Paperback (tall rack, 4.13 x 7.5 in)", "country": "US", "pages": 560, "printingNote": "First US mass market, Dec 29, 2015; $9.99 at issue (later list $11.99). Trade paperback (9781476754475, 2015) preceded it but is superseded under no-trade-if-MM-exists rule.", "source": "https://www.abebooks.com/9781501125607/Mr-Mercedes-Novel-Stephen-King-1501125605/plp", "isbn": "9781501125607"});
 patch("Revival","original-candidate",{"year": 2014, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 405, "printingNote": "First Scribner hardcover, Nov 11, 2014; $30.00. Listings also give 416pp incl. front matter.", "source": "https://www.publishersweekly.com/9781476770383", "isbn": "9781476770383"});
 patch("Revival","first-paperback",{"year": 2017, "publisher": "Pocket Books", "format": "Mass Market Paperback", "country": "US", "pages": 480, "printingNote": "First US domestic mass market, Nov 28, 2017; $9.99 at issue. Earlier Scribner trade PB 9781476770390 (May 2015) superseded per MM rule; 2015 Pocket 9781501211733 appears to be export issue, rejected.", "source": "https://www.abebooks.com/9781501168901/Revival-Novel-King-Stephen-1501168908/plp", "isbn": "9781501168901"});
 patch("Finders Keepers","original-candidate",{"year": 2015, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 434, "printingNote": "First Scribner hardcover, June 2, 2015; $30.00 (448pp in some listings).", "source": "https://pictures.abebooks.com/isbn/9781501100079-us.jpg", "isbn": "9781501100079"});
 patch("Finders Keepers","first-paperback",{"year": 2016, "publisher": "Pocket Books", "format": "Mass Market Paperback (tall rack)", "country": "US", "pages": 544, "printingNote": "First US mass market, Mar 22, 2016; $9.99 at issue (later $11.99).", "source": "https://www.abebooks.com/9781501100123/Finders-Keepers-Paperback-Stephen-King-1501100122/plp", "isbn": "9781501100123"});
 patch("The Bazaar of Bad Dreams","original-candidate",{"year": 2015, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 495, "printingNote": "First Scribner hardcover, Nov 3, 2015; $30.00 (512pp listings).", "source": "https://www.publishersweekly.com/9781501111679", "isbn": "9781501111679"});
 patch("The Bazaar of Bad Dreams","first-paperback",{"year": 2016, "publisher": "Pocket Books", "format": "Mass Market Paperback", "country": "US", "pages": 704, "printingNote": "First US mass market, Oct 18, 2016; $9.99.", "source": "https://www.abebooks.com/9781501127878/Bazaar-Bad-Dreams-Stories-King-150112787X/plp", "isbn": "9781501127878"});
 patch("End of Watch","original-candidate",{"year": 2016, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 432, "printingNote": "First Scribner hardcover, June 7, 2016; $30.00.", "source": "https://www.publishersweekly.com/9781501129742", "isbn": "9781501129742"});
 patch("End of Watch","first-paperback",{"year": 2017, "publisher": "Pocket Books", "format": "Mass Market Paperback", "country": "US", "pages": 496, "printingNote": "First US mass market, Mar 28, 2017; $9.99 at issue.", "source": "https://pictures.abebooks.com/isbn/9781501134135-us.jpg", "isbn": "9781501134135"});
 patch("Sleeping Beauties","original-candidate",{"year": 2017, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 702, "printingNote": "First Scribner hardcover, Sept 26, 2017; $32.50 (720pp listings).", "source": "https://www.simonandschuster.com/books/Sleeping-Beauties/Stephen-King/9781501163401", "isbn": "9781501163401"});
 patch("Sleeping Beauties","first-paperback",{"year": 2018, "publisher": "Scribner / Gallery Books", "format": "Trade Paperback", "country": "US", "pages": 720, "printingNote": "First US paperback, Sept 18, 2018; $19.99. NO US domestic mass market traced: 9781501198649 (Scribner, May 1, 2018, 944pp) is the EXPORT mass-market edition, and 9781982150815 (2020) likewise export - rejected under US-MM rule, flagged for Scott's call.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2236614+1", "isbn": "9781501163418"});
 patch("Gwendy's Button Box","original-candidate",{"year": 2017, "publisher": "Cemetery Dance Publications", "format": "Trade Hardcover", "country": "US", "pages": 171, "printingNote": "True first: Cemetery Dance trade hardcover, May 16, 2017; $25.00. Signed limited/lettered are separate Lonely Road Books deluxe editions (350/52), NOT the trade first; Nocturnal Reader's Box club issue has alternate cover, rejected.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2167503+1", "isbn": "9781587676109"});
 patch("Gwendy's Button Box","first-paperback",{"year": 2017, "publisher": "Gallery Books", "format": "Trade Paperback", "country": "US", "pages": 166, "printingNote": "First paperback, Oct 31, 2017; $14.99 at issue (later $17.99). No mass market exists.", "source": "https://pictures.abebooks.com/isbn/9781501188299-us.jpg", "isbn": "9781501188299"});
 patch("The Outsider","original-candidate",{"year": 2018, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 576, "printingNote": "First Scribner hardcover, May 22, 2018; $30.00.", "source": "https://www.publishersweekly.com/9781501180989", "isbn": "9781501180989"});
 patch("The Outsider","first-paperback",{"year": 2020, "publisher": "Pocket Books", "format": "Mass Market Paperback", "country": "US", "pages": 656, "printingNote": "First US domestic mass market, June 30, 2020; $9.99 at issue. Scribner trade PB 9781501181009 (June 2019) superseded per MM rule; export MM 9781982150730 rejected.", "source": "https://pictures.abebooks.com/isbn/9781501180996-us.jpg", "isbn": "9781501180996"});
 patch("Elevation","original-candidate",{"year": 2018, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 144, "printingNote": "First Scribner hardcover, Oct 30, 2018; $19.95 (160pp listings).", "source": "https://www.publishersweekly.com/9781982102319", "isbn": "9781982102319"});
 patch("Elevation","first-paperback",{"year": 2019, "publisher": "Scribner", "format": "Trade Paperback", "country": "US", "pages": 160, "printingNote": "First paperback, Nov 12, 2019; $14.00. No mass market exists (short novella; no Pocket MM traced).", "source": "https://pictures.abebooks.com/isbn/9781982102326-us.jpg", "isbn": "9781982102326"});
 patch("The Institute","original-candidate",{"year": 2019, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 576, "printingNote": "First Scribner hardcover, Sept 10, 2019; $30.00 (list later $32.00).", "source": "https://www.publishersweekly.com/9781982110567", "isbn": "9781982110567"});
 patch("The Institute","first-paperback",{"year": 2021, "publisher": "Pocket Books", "format": "Mass Market Paperback (tall rack)", "country": "US", "pages": 672, "printingNote": "First US mass market, June 29, 2021; $9.99 at issue. Trade PB 9781982110581 (Sept 2020) superseded per MM rule.", "source": "https://www.biblio.com/9781982110574", "isbn": "9781982110574"});
 patch("If It Bleeds","original-candidate",{"year": 2020, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 448, "printingNote": "First Scribner hardcover, Apr 21, 2020; $30.00.", "source": "https://www.publishersweekly.com/9781982137977", "isbn": "9781982137977"});
 patch("If It Bleeds","first-paperback",{"year": 2022, "publisher": "Pocket Books", "format": "Mass Market Paperback", "country": "US", "pages": 480, "printingNote": "First US mass market, July 26, 2022; $9.99 at issue (now $11.99). Trade PB 9781982137984 (June 2021) superseded per MM rule.", "source": "https://www.abebooks.com/9781982138004/Bleeds-Harrigans-Phone-Life-Chuck-1982138009/plp", "isbn": "9781982138004"});
 patch("Later","original-candidate",{"year": 2021, "publisher": "Titan Books / Hard Case Crime", "format": "Limited Hardcover (unsigned standard state)", "country": "US", "pages": 256, "printingNote": "First hardcover: limited edition Mar 30, 2021, unsigned state of 2,500 (plus 374 numbered signed, 26 lettered); $50.00; Gregory Manchess jacket. No trade hardcover exists - Scott decision whether limited HC fills HC slot.", "source": "https://stephenking.com/works/limited/later.html", "isbn": "9781789096552"});
 patch("Later","first-paperback",{"year": 2021, "publisher": "Hard Case Crime (Titan Books)", "format": "Mass Market / Paperback Original", "country": "US", "pages": 256, "printingNote": "True first: Hard Case Crime paperback original, Mar 2, 2021; $14.95; HCC-147; Paul Mann cover.", "source": "https://titanbooks.com/blog/stephen-king-limited-editions/", "isbn": "9781789096491", "catalogNumber": "HCC-147"});
 patch("Billy Summers","original-candidate",{"year": 2021, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 528, "printingNote": "First Scribner hardcover, Aug 3, 2021; $30.00.", "source": "https://pictures.abebooks.com/isbn/9781982173616-us.jpg", "isbn": "9781982173616"});
 patch("Billy Summers","first-paperback",{"year": 2023, "publisher": "Pocket Books", "format": "Mass Market Paperback", "country": "US", "pages": 608, "printingNote": "First US mass market, June 27, 2023; $10.99 at issue. Trade PB 9781982173623 (2022) superseded per MM rule.", "source": "https://pictures.abebooks.com/isbn/9781668010129-us.jpg", "isbn": "9781668010129"});
 patch("Gwendy's Final Task","original-candidate",{"year": 2022, "publisher": "Cemetery Dance Publications", "format": "Trade Hardcover", "country": "US", "pages": 408, "printingNote": "True first: Cemetery Dance trade hardcover, Feb 15, 2022; $28.00. Signed/limited states are separate deluxe issues.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2978287", "isbn": "9781587678011"});
 patch("Gwendy's Final Task","first-paperback",{"year": 2022, "publisher": "Gallery Books", "format": "Trade Paperback", "country": "US", "pages": 288, "printingNote": "First paperback, May 31, 2022; $17.99. No mass market exists.", "source": "https://pictures.abebooks.com/isbn/9781982191559-us.jpg", "isbn": "9781982191559"});
 patch("Fairy Tale","original-candidate",{"year": 2022, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 608, "printingNote": "First Scribner hardcover, Sept 6, 2022; $32.50.", "source": "https://pictures.abebooks.com/isbn/9781668002179-us.jpg", "isbn": "9781668002179"});
 patch("Fairy Tale","first-paperback",{"year": 2024, "publisher": "Pocket Books", "format": "Mass Market Paperback", "country": "US", "pages": 800, "printingNote": "First US mass market, June 25, 2024; $10.99 at issue. Trade PB 9781668002193 (2023) superseded per MM rule.", "source": "https://pictures.abebooks.com/isbn/9781668052679-us.jpg", "isbn": "9781668052679"});
 patch("Holly","original-candidate",{"year": 2023, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 464, "printingNote": "First Scribner hardcover, Sept 5, 2023; $30.00.", "source": "https://pictures.abebooks.com/isbn/9781668016138-us.jpg", "isbn": "9781668016138"});
 patch("Holly","first-paperback",{"year": 2025, "publisher": "Pocket Books", "format": "Mass Market Paperback (tall rack)", "country": "US", "pages": 592, "printingNote": "First US mass market, July 1, 2025; $11.99. Trade PB 9781668014943 (Sept 2024) superseded per MM rule.", "source": "https://pictures.abebooks.com/isbn/9781668087824-us.jpg", "isbn": "9781668087824"});
 patch("You Like It Darker","original-candidate",{"year": 2024, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 502, "printingNote": "First Scribner hardcover, May 21, 2024; $30.00 (512pp listings).", "source": "https://pictures.abebooks.com/isbn/9781668037713-us.jpg", "isbn": "9781668037713"});
 patch("You Like It Darker","first-paperback",{"year": 2025, "publisher": "Scribner", "format": "Trade Paperback", "country": "US", "pages": 528, "printingNote": "First US paperback, Sept 2, 2025; $20.00; adds bonus story 'The Music Room'. No US domestic mass market traced as of Dec 2026 (9781668037737 is the ebook, not MM).", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?1065342", "isbn": "9781668037720"});
 patch("Never Flinch","original-candidate",{"year": 2025, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 448, "printingNote": "First Scribner hardcover, May 27, 2025; $32.00.", "source": "https://www.kirkusreviews.com/book-reviews/stephen-king/never-flinch/", "isbn": "9781668089330"});
 patch("Never Flinch","first-paperback",{"year": 2026, "publisher": "Scribner", "format": "Trade Paperback", "country": "US", "pages": 448, "printingNote": "First US paperback, May 26, 2026; $20.00. Pocket 9781668242339 (2026, 560pp) is the EXPORT mass-market edition, rejected under US-MM rule - flagged for Scott.", "source": "https://bnccatalist.ca/ViewTitle.aspx?id=88371059", "isbn": "9781668089347"});
 patch("Other Worlds Than These","original-candidate",{"year": 2026, "publisher": "Scribner", "format": "Hardcover", "country": "US", "pages": 704, "printingNote": "First Scribner hardcover, ACTUALLY PUBLISHED Oct 6, 2026; $35.00; illustrated by Gabriel Rodriguez. Announced Feb 7, 2026; in stock at retailers Dec 2026. Early listings gave 624pp; published book is 704pp.", "source": "https://locusmag.com/review/other-worlds-than-these-by-stephen-king-peter-straub-review-by-ian-mond/", "isbn": "9781668233092"});
}


// Thomas N. Scortia reference-standard pass: complete authored fiction bibliography
// (8 novels + 2 collections, verified vs ISFDB/SFE/Fantastic Fiction; edited anthologies,
// the unpublished Dalton Trumbo project The Endangered Species, and the 2023 Genius Loci
// novella reprint are not catalogued), profile, descriptions, genres, first hardcover +
// first paperback records. What Mad Oracle? and Earthwreck! are paperback originals with
// no hardcover traced; The Best of Thomas N. Scortia is hardcover only. Portrait kept:
// 1974 Glass Inferno jacket photo credited Tall Stories (no better credited pre-1999
// portrait traced).
{
 const author="Thomas N. Scortia", id=t=>author+"::"+t;
 authorProfiles[author]={"years": "1926\u20131986", "location": "Alton, Illinois, USA", "bio": "Thomas Nicholas Scortia was born August 29, 1926, in Alton, Illinois, earned a chemistry degree from Washington University in St. Louis in 1949, and worked in solid-propellant and aerospace research before writing full-time from about 1970. He had published science-fiction stories since 1954, sometimes as Scott Nichols or Gerald MacDow; the early work is collected in Caution! Inflammable! (1975) and The Best of Thomas N. Scortia (1981). With Frank M. Robinson he wrote five large-scale disaster technothrillers, beginning with The Glass Inferno (1974), which with Richard Martin Stern's The Tower became the film The Towering Inferno. He died of leukemia in La Verne, California, on April 29, 1986; Robinson completed their last collaboration, Blow-Out!, for publication in 1987.", "collector": "First edition does not mean hardcover here: What Mad Oracle? is a 1961 Regency paperback original (RB 111, 50\u00a2) and Earthwreck! a 1974 Fawcett Gold Medal paperback original (M2963, 95\u00a2, John Berkey art; the 1981 Fawcett reissue has Wayne Barlowe art and a Gold Crew banner). Artery of Fire was expanded from a 1960 magazine novella \u2014 the Doubleday hardcover is 1972 (the SF Encyclopedia works-list 1962 is a typo), and the Popular Library paperback is December 1973 despite its 1972 copyright. The five Robinson collaborations are cataloged once, under Scortia. Watch for Doubleday book-club hardcovers of The Glass Inferno (1975) and The Prometheus Crisis (1976) wearing the trade jackets at fewer pages and no printed price; the Pocket Glass Inferno paperback (December 1974, $1.75) is a movie tie-in from the start, so its Towering Inferno banner is original, not a reprint tell. Caution! Inflammable! is often dated 1976 \u2014 that is the Bantam paperback; the Doubleday hardcover is 1975. Blow-Out! is posthumous, so a signed copy can only carry Robinson's signature; the 1988 St. Martin's mass market styles it Blowout. Pseudonyms Scott Nichols and Gerald MacDow were magazine-only; no book appeared under a pen name, and the three anthologies he edited are not catalogued here.", "links": [["Encyclopedia of Science Fiction", "https://sf-encyclopedia.com/entry/scortia_thomas_n"], ["ISFDB bibliography", "https://www.isfdb.org/cgi-bin/ea.cgi?1476+None"], ["Fantastic Fiction bibliography", "https://www.fantasticfiction.com/s/thomas-n-scortia/"], ["Wikipedia", "https://en.wikipedia.org/wiki/Thomas_N._Scortia"]]};
 const patch=(title,role,fields)=>{const workId=id(title);let e=editions.find(e=>e.workId===workId&&e.role===role);if(!e){e={id:workId+"::"+role,workId,role};editions.push(e);}Object.assign(e,fields,{verification:"source-reviewed"});};
 for(const [title,desc,genres] of [["What Mad Oracle?", "A contemporary novel of corruption and institutional failure inside the American aerospace industry, where government contracts and missile-program money disappear into the wrong pockets.", {"Thriller": ["Aerospace", "Corruption"]}], ["Artery of Fire", "Engineer Norman Bayerd's immense Pluto-to-Earth power beam promises relief for an energy-starved world, but sabotage and political opposition turn its first transmission into a catastrophe. Expanded from the 1960 magazine novella.", {"Science Fiction": ["Hard Science Fiction", "Energy Crisis"]}], ["Earthwreck!", "After nuclear and biological warfare devastate Earth, the crews of American and Soviet space stations must cooperate to preserve humanity beyond their dead home planet.", {"Science Fiction": ["Post-Apocalyptic", "Spaceflight"]}], ["The Glass Inferno", "Fire breaks out during the opening-night celebration of a cost-cut, code-compromised 66-story glass tower, trapping the occupants while firefighters battle a building designed to fail. With Frank M. Robinson.", {"Disaster Thriller": ["Technological"], "Thriller": ["Technological"]}], ["The Prometheus Crisis", "Political pressure forces an enormous California nuclear complex toward operation despite accumulating technical flaws, until human error produces the disaster its managers insisted was nearly impossible. With Frank M. Robinson.", {"Disaster Thriller": ["Technological"], "Thriller": ["Technological"]}], ["Caution! Inflammable!", "Twenty short pieces, introduced by Theodore Sturgeon, moving among alien contact, cyborgs, engineered lovers, a singing nuclear weapon, and immortality \u2014 dark, satirical speculative fiction.", {"Science Fiction": ["Collection"]}], ["The Nightmare Factor", "An epidemiologist investigating a lethal San Francisco outbreak discovers the disease is connected to a secret government biological-weapons experiment. With Frank M. Robinson.", {"Science Thriller": ["Biological", "Medical"], "Disaster Thriller": ["Biological"]}], ["The Gold Crew", "A Trident submarine crew is secretly fed false messages suggesting nuclear war as part of a launch-readiness test, while toxic paint fumes and outside interference push the exercise toward a real missile launch. With Frank M. Robinson.", {"Thriller": ["Technological", "Maritime"]}], ["The Best of Thomas N. Scortia", "Eleven stories from 1954\u20131974, edited by George Zebrowski with an introduction by Frank Herbert, tracing Scortia's career from paranormal children and interstellar cyborgs to clones and a punishing variation on immortality.", {"Science Fiction": ["Collection"]}], ["Blow Out!", "Disaster strikes during construction of a near-future transcontinental high-speed rail tunnel, trapping engineers underground with sabotage, structural failure, and a killer. With Frank M. Robinson; completed by Robinson after Scortia's death.", {"Disaster Thriller": ["Technological"], "Thriller": ["Technological"]}]]){bookDescriptions[id(title)]=desc;additionalGenreTags[id(title)]=genres;}
 for(const [title,role,fields] of [["What Mad Oracle?", "original-candidate", {"year": 1961, "publisher": "Regency Books", "format": "Mass Market Paperback", "country": "US", "pages": 159, "printingNote": "First edition, paperback original, December 1961; catalog RB 111, 50\u00a2. No hardcover edition traced. Cover credited W. J. Smith (ISFDB/SFE) or W. A. Smith (checklists) \u2014 unresolved.", "source": "https://www.bolerium.com/pages/books/335515/thomas-n-scortia/what-mad-oracle-a-novel-of-the-world-as-it-is"}], ["Artery of Fire", "original-candidate", {"year": 1972, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 181, "printingNote": "First Doubleday hardcover, 1972; $4.95; jacket Richard Schneider; 'First Edition' stated. Expanded from the March 1960 magazine novella; SFE works-list 1962 is a typo.", "source": "https://www.abebooks.com/9780385086592/Artery-fire-Scortia-Thomas-N-0385086598/plp", "isbn": "0385086598"}], ["Artery of Fire", "first-paperback", {"year": 1973, "publisher": "Popular Library", "format": "Mass Market Paperback", "country": "US", "pages": 238, "printingNote": "First paperback, December 1973 (1972 is the copyright year); catalog 00535, 95\u00a2; cover Paul Lehr, uncredited.", "source": "https://www.isfdb.org/cgi-bin/titlecovers.cgi?22928"}], ["Earthwreck!", "original-candidate", {"year": 1974, "publisher": "Fawcett Gold Medal", "format": "Mass Market Paperback", "country": "US", "pages": 224, "printingNote": "First edition, paperback original, May 1974; catalog M2963, 95\u00a2; wraparound cover John Berkey. No hardcover edition traced. Trap: 1981 Fawcett reissue, $2.50, Wayne Barlowe art, Gold Crew banner.", "source": "https://x.sf-encyclopedia.com/gal/Scortia-Earthwreck.jpg"}], ["The Glass Inferno", "original-candidate", {"year": 1974, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 435, "printingNote": "First Doubleday hardcover, May 1974; $7.95; jacket Shig Ikeda; stated first edition; no film banner (predates the December 1974 film). Trap: 1975 book-club edition, same jacket, 375pp, no price. With Frank M. Robinson.", "source": "https://pictures.abebooks.com/isbn/9780385051477-us-300.jpg", "isbn": "0385051476"}], ["The Glass Inferno", "first-paperback", {"year": 1974, "publisher": "Pocket Books", "format": "Mass Market Paperback", "country": "US", "pages": 424, "printingNote": "First paperback, December 1974; $1.75; issued as a Towering Inferno tie-in from the start, so the film banner is original to this edition.", "source": "https://pictures.abebooks.com/isbn/9780671787684-us-300.jpg", "isbn": "0671787683"}], ["The Prometheus Crisis", "original-candidate", {"year": 1975, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 321, "printingNote": "First Doubleday hardcover, 1975; $8.95; cover William Maughan; 'First Edition' stated. Trap: 1976 book-club edition, same art, 275pp, no price. With Frank M. Robinson.", "source": "https://www.bookstellyouwhy.com/pages/books/107018/thomas-n-scortia-frank-m-robinson/the-prometheus-crisis-1st-edition-1st-printing", "isbn": "0385096534"}], ["The Prometheus Crisis", "first-paperback", {"year": 1976, "publisher": "Bantam Books", "format": "Mass Market Paperback", "country": "US", "pages": 418, "printingNote": "First paperback, August 1976; $1.95; die-cut oval cover. Traps: 1979 Bantam reissues under new ISBNs.", "source": "https://pictures.abebooks.com/inventory/30819975134.jpg", "isbn": "0553027700"}], ["Caution! Inflammable!", "original-candidate", {"year": 1975, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 228, "printingNote": "First Doubleday hardcover, July 1975; $5.95; jacket One Plus One Studio; 'First Edition' stated; introduction by Theodore Sturgeon. Often misdated 1976, the paperback year.", "source": "https://pictures.abebooks.com/isbn/9780385028196-us.jpg", "isbn": "0385028199"}], ["Caution! Inflammable!", "first-paperback", {"year": 1976, "publisher": "Bantam Books", "format": "Mass Market Paperback", "country": "US", "pages": 270, "printingNote": "First paperback, August 1976; $1.50; cover Gene Szafran.", "source": "https://pictures.abebooks.com/inventory/11155647344.jpg", "isbn": "0553025805"}], ["The Nightmare Factor", "original-candidate", {"year": 1978, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 335, "printingNote": "First Doubleday hardcover, February 1978; $10.00; jacket Fred Marcellino. With Frank M. Robinson.", "source": "https://pictures.abebooks.com/inventory/32537949862.jpg", "isbn": "0385114621"}], ["The Nightmare Factor", "first-paperback", {"year": 1979, "publisher": "Bantam Books", "format": "Mass Market Paperback", "country": "US", "pages": 337, "printingNote": "First paperback, January 1979; $2.50; first printing stated on traced copies.", "source": "https://pictures.abebooks.com/isbn/9780553123814-us-300.jpg", "isbn": "0553123815"}], ["The Gold Crew", "original-candidate", {"year": 1980, "publisher": "Warner Books", "format": "Hardcover", "country": "US", "pages": 435, "printingNote": "First Warner hardcover, May 1980; $11.95; cover Paul Alexander; no Stephen King blurb (that is the paperback). With Frank M. Robinson.", "source": "https://www.rarebookcellar.com/pages/books/196571/frank-m-robinson-thomas-n-scortia/the-gold-crew", "isbn": "0446512028"}], ["The Gold Crew", "first-paperback", {"year": 1981, "publisher": "Warner Books", "format": "Mass Market Paperback", "country": "US", "pages": 435, "printingNote": "First US paperback, March 1981; catalog 83-522, $2.95; Stephen King Firestarter blurb; first printing by number line. Trap: UK Grafton design with red top band.", "source": "https://pictures.abebooks.com/isbn/9780446835220-us-300.jpg", "isbn": "0446835226"}], ["The Best of Thomas N. Scortia", "original-candidate", {"year": 1981, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 244, "printingNote": "First Doubleday hardcover, July 1981; $11.95; jacket Robert Aulicino; 'First Edition' stated; edited by George Zebrowski. No paperback edition traced.", "source": "https://pictures.abebooks.com/isbn/9780385146951-us.jpg", "isbn": "0385146957"}], ["Blow Out!", "original-candidate", {"year": 1987, "publisher": "Franklin Watts", "format": "Hardcover", "country": "US", "pages": 393, "printingNote": "First Franklin Watts hardcover, April 1987; $16.95; jacket Lawrence Ratzkin; full number line. Posthumous, completed by Frank M. Robinson; cover styles the title Blow-Out!.", "source": "https://pictures.abebooks.com/inventory/30582394125.jpg", "isbn": "0531150305"}], ["Blow Out!", "first-paperback", {"year": 1988, "publisher": "St. Martin's Press", "format": "Mass Market Paperback", "country": "US", "pages": 393, "printingNote": "First paperback, March 1988; $3.95; cover reads Blow-Out! though ISFDB records the title as Blowout.", "source": "https://pictures.abebooks.com/isbn/9780312910402-us-300.jpg", "isbn": "0312910401"}]])patch(title,role,fields);
}

// Thomas Page reference-standard pass: five fiction novels (the four genre novels plus
// Recall, 1979, as Thomas Walker), profile, descriptions, genres, first hardcover +
// first paperback records. Covers 8 of 10 slots; Sigmet Active and The Man Who Would
// Not Die hardcover jackets are honest gaps (online images are title pages), and no
// credited pre-1999 portrait was traced.
{
 const author="Thomas Page", id=t=>author+"::"+t;
 authorProfiles[author]={"years": "1942–", "location": "Santa Monica, California, USA", "bio": "Thomas Walker Page IV was born July 16, 1942, in Washington, D.C., and grew up in North Carolina. He graduated from Elon College and the University of North Carolina and earned an MFA in film from Columbia. Before and between novels he worked in radio, advertising, fossil preparation, film-trailer writing and script work. His four science-based novels move from fire-making beetles to Bigfoot, a living storm and a medical ghost story; a fifth novel, Recall (1979), appeared under the pseudonym Thomas Walker. No death record was found in this pass; he was reported living in Santa Monica in 2023.", "collector": "Page is a five-novel catalog once the pseudonymous Recall is restored: the genre bibliographies list four, but copyright and Kirkus records identify Thomas Walker as Page. All five began as US hardcovers and reached US mass market; later Valancourt and Trashface trades are reissues, not first-paperback slots. The Hephaestus Plague trap is the familiar red Bantam X8550/$1.75 reprint—the January 1975 first paperback is cream Q4943 at $1.25, with no Bug movie banner. The Spirit paperback is Ballantine September 1978, not its 1977 copyright year; Sigmet Active's Charter paperback is March 1980, not 1978, and AbeBooks sometimes calls Charter 'Ace' under the same ISBN. Recall's Popular Library paperback is the only traced copy image and carries pen scribble, flagged for a future swap. Sigmet Active and The Man Who Would Not Die hardcover jackets remain honest gaps: the images circulating online for both are title pages, not jackets. No credited pre-1999 portrait was traced, so the portrait slot is left empty rather than using an undated modern photograph. Page's illustrated nonfiction, including The Civilization of the American Indian(s) and New York, is excluded under the fiction-only rule.", "links": [["Encyclopedia of Science Fiction", "https://sf-encyclopedia.com/entry/page_thomas"], ["ISFDB bibliography", "https://www.isfdb.org/cgi-bin/ea.cgi?109086"], ["Fantastic Fiction bibliography", "https://www.fantasticfiction.com/p/thomas-page/"], ["Valancourt Books — The Spirit", "https://www.valancourtbooks.com/the-spirit-1977.html"], ["Valancourt Books — The Man Who Would Not Die", "https://www.valancourtbooks.com/the-man-who-would-not-die-1981.html"], ["Kirkus — Recall", "https://www.kirkusreviews.com/book-reviews/a/thomas-p-walker/recall/"]]};
 if(!data[author].some(b=>b[1]==="Recall"))data[author].splice(3,0,[1979,"Recall","As Thomas Walker"]);
 if(!works.some(w=>w.id===id("Recall")))works.push({id:id("Recall"),author,title:"Recall",year:1979,note:"As Thomas Walker",verification:"source-reviewed",sources:["https://www.kirkusreviews.com/book-reviews/a/thomas-p-walker/recall/"]});
 const patch=(title,role,fields)=>{const workId=id(title);let e=editions.find(e=>e.workId===workId&&e.role===role);if(!e){e={id:workId+"::"+role,workId,role};editions.push(e);}Object.assign(e,fields,{cover:null,coverSource:null,coverLabel:null,verification:"source-reviewed"});};
 for(const [title,desc,genres] of [["The Hephaestus Plague", "After an earthquake opens fissures near a California town, a new species of subterranean beetle emerges with a terrifying defense: it can generate fire. Entomologist James Parmiter studies the swarm as it spreads, even as fascination begins to outweigh caution.", {"Science Fiction": ["Biological"], "Horror": ["Creature Features", "Animal Attacks"], "Disaster Thriller": ["Ecological"]}], ["The Spirit", "Flathead Vietnam veteran John Moon follows a seven-foot Bigfoot he believes is his spirit guide, while wealthy Raymond Jason, sole survivor of a hunting-party massacre, becomes obsessed with killing it. Their pursuits converge in the northern wilderness.", {"Horror": ["Creature Features", "Cryptozoology"], "Thriller": ["Wilderness"]}], ["Sigmet Active", "A Navy laser experiment punches a hole in the ozone layer and wakes a semi-sentient electrical entity in the ionosphere. It answers as a living storm, hunting the scientists whose signatures it recorded during the test.", {"Disaster Thriller": ["Weather & Storms", "Technological"], "Science Fiction": ["Speculative Technology"]}], ["Recall", "Antique dealer Norman Weedon loves women, in the paperback's phrase, to death. Published as Thomas Walker, Page's pseudonymous black-comedy murder novel follows Weedon's compulsions and the consequences closing around him.", {"Crime": ["Murder Mystery"], "Thriller": ["Psychological"], "Horror": []}], ["The Man Who Would Not Die", "Plane-crash victim Daniel Forrester is sealed into an experimental computerized life-support capsule that repeatedly restarts his heart. During each interval of apparent death, something wearing Forrester's form begins appearing where it cannot be.", {"Horror": ["Ghosts", "Supernatural"], "Science Thriller": ["Medical", "Technological"]}]]){bookDescriptions[id(title)]=desc;additionalGenreTags[id(title)]=genres;}
 for(const [title,role,fields] of [["The Hephaestus Plague", "original-candidate", {"year": 1973, "publisher": "G. P. Putnam's Sons", "format": "Hardcover", "country": "US", "pages": 191, "isbn": "0-399-11184-0", "printingNote": "First hardcover, October 1973; $5.95. Later Putnam impressions through January 1974 share the ISBN and jacket, so the front alone does not prove first impression. Filmed as Bug (1975).", "source": "https://www.abebooks.com/first-edition/Hephaestus-Plague-Thomas-Page-First-Edition/32384154379/bd"}], ["The Hephaestus Plague", "first-paperback", {"year": 1975, "publisher": "Bantam Books", "format": "Mass Market Paperback", "country": "US", "pages": 217, "isbn": null, "catalogNumber": "Q4943", "printingNote": "First paperback, January 1975; catalog Q4943, $1.25; cream cover, no Bug banner. Trap: familiar red Bantam X8550/$1.75 is a later reprint (ISBN 0-553-08550-6) whose copyright page still says January 1975. Cover scan is small and the seller reuses it for a fourth-printing listing; design corroborated by a Q4943 spine photograph.", "source": "https://essef.nl/boeken/en/P.html"}], ["The Spirit", "original-candidate", {"year": 1977, "publisher": "Rawson Associates", "format": "Hardcover", "country": "US", "pages": 252, "isbn": "0-89256-032-0", "printingNote": "First hardcover, September 23, 1977; $8.95; jacket by Wendell Minor.", "source": "https://www.ebay.com/itm/235680046006"}], ["The Spirit", "first-paperback", {"year": 1978, "publisher": "Ballantine Books", "format": "Mass Market Paperback", "country": "US", "pages": 218, "isbn": "0-345-27639-6", "printingNote": "First paperback, September 1978; $1.95; cover by George Ziel; edge reads Ballantine/Novel 27639. Often misdated 1977 from the copyright year. Valancourt 2019 Paperbacks from Hell trade is a reissue.", "source": "https://www.iberlibro.com/9780345276391/Spirit-Page-Thomas-0345276396/plp"}], ["Sigmet Active", "original-candidate", {"year": 1978, "publisher": "Times Books", "format": "Hardcover", "country": "US", "pages": 184, "isbn": "0-8129-0774-4", "printingNote": "First hardcover, September 1978; $7.95; jacket credited to Don Carroll. Jacket image is an honest gap: circulating online images are the title page, not the dust jacket.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?955252"}], ["Sigmet Active", "first-paperback", {"year": 1980, "publisher": "Charter Books", "format": "Mass Market Paperback", "country": "US", "pages": 275, "isbn": "0-441-76330-8", "printingNote": "First paperback, March 1980; $2.25; first printing by number line. Often misdated 1978 or listed as Ace under the same ISBN. UK Hamlyn followed in May 1980.", "source": "https://www.abebooks.com/9780441763306/Sigmet-Active-Thomas-Page-0441763308/plp"}], ["Recall", "original-candidate", {"year": 1979, "publisher": "Seaview Books", "format": "Hardcover", "country": "US", "pages": 361, "isbn": "0-87223-542-4", "printingNote": "First hardcover, 1979; $9.95 on the jacket flap; published as Thomas Walker, pseudonym of Thomas Page. Copyright record gives October 15, 1979; Kirkus gives November 26 release. Jacket artist untraced.", "source": "https://www.oldscrolls.com/assets/images/product/022041.jpg"}], ["Recall", "first-paperback", {"year": 1982, "publisher": "Popular Library", "format": "Mass Market Paperback", "country": "US", "pages": null, "isbn": "0-445-04725-9", "catalogNumber": "04725-9", "printingNote": "First paperback, 1982; Popular Library 04725-9, $3.25; seller records first printing. ISBN derived from the printed catalog number and publisher prefix. Traced copy image carries pen scribble across the title; flagged for a cleaner future swap.", "source": "https://vintagebookseller.myshopify.com/products/recall"}], ["The Man Who Would Not Die", "original-candidate", {"year": 1981, "publisher": "Seaview Books", "format": "Hardcover", "country": "US", "pages": 263, "isbn": "0-87223-716-8", "printingNote": "First hardcover, 1981; subtitled An Unusual Ghost Story; Kirkus release November 16, 1981. Cover price and jacket artist untraced. Jacket image is an honest gap: circulating online images are the title page, not the dust jacket.", "source": "https://www.valancourtbooks.com/the-man-who-would-not-die-1981.html"}], ["The Man Who Would Not Die", "first-paperback", {"year": 1982, "publisher": "Signet", "format": "Mass Market Paperback", "country": "US", "pages": 278, "isbn": "0-451-11763-8", "catalogNumber": "AE1763", "printingNote": "First paperback, September 1982; Signet AE1763, $3.50; copyright page states First Printing, September 1982. ISFDB gives 279 pages, seller records 278. Valancourt 2019 trade is a reissue.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?279798"}]])patch(title,role,fields);
}

// Peter Benchley reference-standard pass: eight adult novels, fiction only, first
// hardcover + first US mass-market paperback, all 16 cover slots traced. Juvenile
// Jonathan Visits the White House (1964) and the nonfiction are documented as
// excluded in Collector Notes; White Shark/Creature and Rummies/Lush merged.
{
 const author="Peter Benchley", id=t=>author+"::"+t;
 data[author]=[[1974, "Jaws", ""], [1976, "The Deep", ""], [1979, "The Island", ""], [1982, "The Girl of the Sea of Cortez", ""], [1986, "Q Clearance", ""], [1989, "Rummies", "UK title Lush"], [1991, "Beast", ""], [1994, "White Shark", "Later retitled Peter Benchley's Creature"]];
 for(const [year,title,note] of data[author])works.push({id:id(title),author,title,year,note,verification:"source-reviewed",sources:["https://www.encyclopedia.com/arts/culture-magazines/benchley-peter-1940-2006","https://sf-encyclopedia.com/entry/benchley_peter"]});
 authorProfiles[author]={"years": "1940\u20132006", "location": "Princeton, New Jersey, USA", "bio": "Peter Bradford Benchley was born May 8, 1940, in New York City, son of novelist Nathaniel Benchley and grandson of humorist Robert Benchley. Educated at Phillips Exeter and Harvard (1961), he reported for the Washington Post, edited radio and television coverage at Newsweek, and wrote speeches for President Lyndon B. Johnson before settling in Pennington, New Jersey, in 1970. His first novel, Jaws (1974), became a phenomenon and the basis of Steven Spielberg's 1975 film, which he co-wrote; seven more novels followed, most of them sea thrillers. In later life he worked full-time for marine conservation, speaking for the Environmental Defense Fund's oceans program and against shark finning. He died of pulmonary fibrosis at home in Princeton on February 11, 2006.", "collector": "Eight adult novels, all issued first as US hardcovers and all reaching US mass market, so no trade-paperback exceptions. The Jaws hunt is the trap field: a true first hardcover needs the stated First Edition, the O44 gutter code on page 311, blue endpapers and the $6.95 price at the upper front-flap corner \u2014 later 1974 printings and book-club issues wear near-identical jackets, and the current stock image for the ISBN is the 50th Anniversary Edition. The first Bantam paperback (Y8500, $1.95, January 1975, Roger Kastel art) predates the film and carries no movie line; bannered copies are later 1975 printings. By contrast The Deep (1977) and The Island (1980) paperbacks were born as tie-ins, so their motion-picture lines are first-state. Rummies was published in Britain as Lush; White Shark was retitled Peter Benchley's Creature for the 1998 television miniseries, a later state, not a ninth novel. Beast paperback stock images often show the 1996 NBC tie-in burst on the same ISBN. Tiburon is the Spanish Jaws, not a separate novel, and Three Complete Novels is an omnibus. Excluded under the fiction-only rule: the travel memoir Time and a Ticket (1964), the juvenile Jonathan Visits the White House (1964), Life's Tempo on Nantucket (1970), Ocean Planet (1995, edited with Judith Gradwohl), Shark Trouble (2002), Shark! (2002) and Shark Life (2005).", "links": [["Official site \u2014 About Peter Benchley", "https://www.peterbenchley.com/about-peter-benchley"], ["Encyclopedia of Science Fiction", "https://sf-encyclopedia.com/entry/benchley_peter"], ["ISFDB bibliography", "https://www.isfdb.org/cgi-bin/ea.cgi?2424"], ["Fantastic Fiction bibliography", "https://www.fantasticfiction.com/b/peter-benchley/"], ["Penguin Random House author page", "https://www.penguinrandomhouse.com/authors/1921/peter-benchley/"], ["Contemporary Authors biography", "https://www.encyclopedia.com/arts/culture-magazines/benchley-peter-1940-2006"], ["New Jersey Hall of Fame", "https://njhalloffame.org/2018-inductees/peter-benchley/"]]};
 const patch=(title,role,fields)=>{const workId=id(title);let e=editions.find(e=>e.workId===workId&&e.role===role);if(!e){e={id:workId+"::"+role,workId,role};editions.push(e);}Object.assign(e,fields,{cover:null,coverSource:null,coverLabel:null,verification:"source-reviewed"});};
 for(const [title,desc,genres] of [["Jaws", "A great white shark begins killing swimmers off the Long Island resort town of Amity. Police chief Martin Brody, caught between public safety and a summer economy that needs the beaches open, finally goes to sea with a marine biologist and a shark hunter to kill it.", {"Horror": ["Animal Attacks", "Creature Features"], "Thriller": ["Maritime"]}], ["The Deep", "Honeymooners David and Gail Sanders, diving off Bermuda, find a sunken wartime ship carrying both Spanish treasure and a fortune in morphine ampoules. Their discovery draws a drug lord's enforcers, and a reclusive treasure hunter becomes their only ally.", {"Thriller": ["Maritime"], "Adventure": []}], ["The Island", "Journalist Blair Maynard takes his twelve-year-old son to investigate boat disappearances in the Caribbean and is captured by a hidden colony of modern-day pirates, descendants of seventeenth-century buccaneers who intend to brainwash the boy into becoming their leader.", {"Thriller": ["Maritime"], "Adventure": [], "Horror": []}], ["The Girl of the Sea of Cortez", "Paloma, a young woman living on an island in the Gulf of California, has an almost telepathic bond with the sea creatures around her, above all a giant manta ray. When her brother discovers her secret, outside greed threatens the hidden world she protects; Benchley's lyrical conservation fable rather than a thriller.", {"Adventure": ["Maritime"], "Sea Story": []}], ["Q Clearance", "Timothy Burnham, an anxious low-level White House speechwriter, is inexplicably granted Q clearance and nightly access to atomic secrets he cannot understand. The clearance makes him look important \u2014 the President adopts him, his marriage collapses, and inept Soviet spies target him as a conduit in a comic Cold War farce.", {"Thriller": ["Politics"], "Satire": [], "Humor": []}], ["Rummies", "New York book editor Scott Preston needs two double vodkas to start the day but insists he is not an alcoholic. Intervened upon by his wife and boss, he is shipped to a posh New Mexico rehab clinic where denial cracks among the fellow patients \u2014 then a death and a disappearance turn recovery into a thriller.", {"Thriller": [], "Satire": []}], ["Beast", "Off Bermuda, people begin vanishing at sea. Veteran fisherman Whip Darling names the culprit: a giant squid driven into shallow water as overfishing empties its deep-ocean food supply. Blackmailed into leading a millionaire's hunt, he faces a sea-monster chase with an ecological sting.", {"Horror": ["Animal Attacks", "Creature Features"], "Thriller": ["Maritime"], "Adventure": []}], ["White Shark", "Marine biologist Simon Chase tracks a pregnant great white off the Connecticut coast, but the mutilated sea life washing up bears metal traces no shark could leave. The killer is a Nazi experiment from the war's last days: an SS officer surgically rebuilt as an amphibious commando, freed from a sunken U-boat fifty years later.", {"Horror": ["Creature Features"], "Science Fiction": [], "Thriller": ["Maritime"]}]]){bookDescriptions[id(title)]=desc;additionalGenreTags[id(title)]=genres;}
 for(const [title,role,fields] of [["Jaws", "original-candidate", {"year": 1974, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 311, "isbn": "0-385-04771-1", "printingNote": "First hardcover, February 1974; $6.95 at upper front-flap corner; jacket by Paul Bacon, lettering Ray Cruz, design Alex Gotfryd, back-panel portrait by Gotfryd. True first needs stated First Edition, O44 gutter code p.311 and blue endpapers; later printings and book-club issues wear near-identical jackets. Current stock image for this ISBN is the 50th Anniversary Edition.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?710209+c"}], ["Jaws", "first-paperback", {"year": 1975, "publisher": "Bantam Books", "format": "Mass Market Paperback", "country": "US", "pages": 309, "isbn": null, "catalogNumber": "Y8500", "printingNote": "First paperback, January 1975; catalog Y8500, $1.95; cover by Roger Kastel. First state has no motion-picture line; later 1975 printings add the Universal film banner. Sellers dating copies 1974 are copying the hardcover year.", "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=32309143018"}], ["The Deep", "original-candidate", {"year": 1976, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 301, "isbn": "0-385-04742-8", "printingNote": "First hardcover, May 1976; $7.95; jacket illustration by William Maughan, design Alex Gotfryd. UK Andr\u00e9 Deutsch edition is a separate jacket and pagination.", "source": "https://www.abebooks.com/Deep-Peter-Benchley-Doubleday-Company/32539512165/bd"}], ["The Deep", "first-paperback", {"year": 1977, "publisher": "Bantam Books", "format": "Mass Market Paperback", "country": "US", "pages": 291, "isbn": "0-553-10422-5", "catalogNumber": "10422-5", "printingNote": "First paperback, April 1977; $2.25. The Columbia motion-picture line is first-state: Bantam launched the paperback as a coordinated tie-in ahead of the June 1977 film. Cover artist untraced.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+2424"}], ["The Island", "original-candidate", {"year": 1979, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 302, "isbn": "0-385-13172-0", "printingNote": "First hardcover, May 1979; $8.95; jacket by Alex Gotfryd and Fred Marcellino. UK Andr\u00e9 Deutsch and book-club issues share database records.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?857761"}], ["The Island", "first-paperback", {"year": 1980, "publisher": "Bantam Books", "format": "Mass Market Paperback", "country": "US", "pages": 274, "isbn": "0-553-13396-9", "catalogNumber": "13396-9", "printingNote": "First paperback, March 1980; $2.75. 'Soon to be a major motion picture' line is first-state, ahead of the June 1980 film.", "source": "https://www.abebooks.com/servlet/BookDetailsPL?bi=31887039945"}], ["The Girl of the Sea of Cortez", "original-candidate", {"year": 1982, "publisher": "Doubleday", "format": "Hardcover", "country": "US", "pages": 237, "isbn": "0-385-17926-X", "printingNote": "First hardcover, 1982; cover price and jacket artist untraced. UK Andr\u00e9 Deutsch jacket (sunset, leaping manta) and large-print jacket circulate online and are not the US first.", "source": "https://pictures.abebooks.com/inventory/32243881754.jpg"}], ["The Girl of the Sea of Cortez", "first-paperback", {"year": 1983, "publisher": "Berkley Books", "format": "Mass Market Paperback", "country": "US", "pages": 229, "isbn": "0-425-06005-5", "catalogNumber": "06005-5", "printingNote": "First paperback, June 1983; $3.50. Same-art Berkley 0-425-06307-0 is the Canadian issue, not the US first. Cover artist untraced; page count 229 per library record, 240 in some seller data.", "source": "https://pictures.abebooks.com/inventory/31201574936.jpg"}], ["Q Clearance", "original-candidate", {"year": 1986, "publisher": "Random House", "format": "Hardcover", "country": "US", "pages": 340, "isbn": "0-394-55360-8", "printingNote": "First hardcover, May 1986; $16.95; title styled 'Q' Clearance. UK Andr\u00e9 Deutsch edition is separate.", "source": "https://www.abebooks.com/book-search/isbn/9780394553603/"}], ["Q Clearance", "first-paperback", {"year": 1987, "publisher": "Charter Books", "format": "Mass Market Paperback", "country": "US", "pages": 346, "isbn": "0-441-69400-4", "catalogNumber": "69400-4", "printingNote": "First US mass market, 1987; $4.50; flags-and-Capitol Q art, different from the hardcover. Spine reads Charter despite Ace/Jove metadata. Trap: stock image for this ISBN shows the hardcover tennis-racket art; Berkley 0-425-10156-8 is an export edition.", "source": "https://www.abebooks.com/book-search/isbn/9780441694006/"}], ["Rummies", "original-candidate", {"year": 1989, "publisher": "Random House", "format": "Hardcover", "country": "US", "pages": 257, "isbn": "0-394-57667-5", "printingNote": "First hardcover, September 1989; $18.95. UK edition titled Lush (Hutchinson, 1989).", "source": "https://www.abebooks.com/book-search/isbn/9780394576671/"}], ["Rummies", "first-paperback", {"year": 1990, "publisher": "Fawcett Crest", "format": "Mass Market Paperback", "country": "US", "pages": 340, "isbn": "0-449-21945-3", "catalogNumber": "21945-3", "printingNote": "First US mass market, October 1990; $5.95. Some databases misdate the paperback 1989.", "source": "https://pictures.abebooks.com/isbn/9780449219454-us.jpg"}], ["Beast", "original-candidate", {"year": 1991, "publisher": "Random House", "format": "Hardcover", "country": "US", "pages": 350, "isbn": "0-679-40355-8", "printingNote": "First hardcover, June 1991; $21.00; jacket painting by Jerry Lofaro, design Mike Lam.", "source": "https://www.abebooks.com/book-search/isbn/9780679403555/"}], ["Beast", "first-paperback", {"year": 1992, "publisher": "Fawcett Crest", "format": "Mass Market Paperback", "country": "US", "pages": 319, "isbn": "0-449-22089-3", "catalogNumber": "22089-3", "printingNote": "First US mass market, May 1992; $5.99; Lofaro tentacle art. Trap: stock image for this ISBN is the 1996 NBC television tie-in state with red burst; title is Beast, not The Beast.", "source": "https://www.abebooks.com/book-search/isbn/9780449220894/"}], ["White Shark", "original-candidate", {"year": 1994, "publisher": "Random House", "format": "Hardcover", "country": "US", "pages": 324, "isbn": "0-679-40356-6", "printingNote": "First hardcover, May 1994; $23.00. Original title in both US and UK; Creature is the later television retitling.", "source": "https://pictures.abebooks.com/isbn/9780679403562-us.jpg"}], ["White Shark", "first-paperback", {"year": 1995, "publisher": "St. Martin's Paperbacks", "format": "Mass Market Paperback", "country": "US", "pages": 340, "isbn": "0-312-95573-1", "printingNote": "First US mass market, August 1995; $6.50. Peter Benchley's Creature (St. Martin's, May 1998, $6.99) is a retitled television tie-in reissue, not the first paperback.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2817"}]])patch(title,role,fields);
}

// Greg Bear reference-standard pass: 39 fiction titles (36 novels incl. tie-ins and
// The Mongoliad collaboration, 3 collections), first hardcover + first paperback,
// US mass market preferred, trade exceptions noted from Hull Zero Three on.
// Queen of Angels first-paperback cover is an honest gap (stock shows 1994 reissue);
// Halo: Primordium paperback art identical to hardcover, hardcover only shown.
{
 const author="Greg Bear", id=t=>author+"::"+t;
 data[author]=[[1979, "Hegira", ""], [1979, "Psychlone", ""], [1980, "Beyond Heaven's River", ""], [1981, "Strength of Stones", ""], [1983, "The Wind from a Burning Woman", "Collection"], [1984, "Corona", "Star Trek #15"], [1984, "The Infinity Concerto", "Songs of Earth and Power #1"], [1985, "Blood Music", ""], [1985, "Eon", "The Way #1"], [1986, "The Serpent Mage", "Songs of Earth and Power #2"], [1987, "The Forge of God", "Forge of God #1"], [1988, "Eternity", "The Way #2"], [1989, "Tangents", "Collection"], [1990, "Queen of Angels", "Quantum Logic #1"], [1990, "Heads", "Quantum Logic #2"], [1992, "Anvil of Stars", "Forge of God #2"], [1993, "Moving Mars", "Quantum Logic #3"], [1995, "Legacy", "The Way #3"], [1997, "Slant", "Quantum Logic #4"], [1998, "Foundation and Chaos", "Second Foundation Trilogy #2"], [1998, "Dinosaur Summer", ""], [1999, "Darwin's Radio", "Darwin #1"], [2000, "Rogue Planet", "Star Wars"], [2002, "Vitals", ""], [2002, "The Collected Stories of Greg Bear", "Collection"], [2003, "Darwin's Children", "Darwin #2"], [2004, "Dead Lines", ""], [2005, "Quantico", "Quantico #1"], [2008, "City at the End of Time", ""], [2009, "Mariposa", "Quantico #2"], [2010, "Hull Zero Three", ""], [2011, "Halo: Cryptum", "Halo: Forerunner Saga #1"], [2012, "Halo: Primordium", "Halo: Forerunner Saga #2"], [2012, "The Mongoliad: Book One", "With Neal Stephenson et al."], [2013, "Halo: Silentium", "Halo: Forerunner Saga #3"], [2014, "War Dogs", "War Dogs #1"], [2015, "Killing Titan", "War Dogs #2"], [2016, "Take Back the Sky", "War Dogs #3"], [2021, "The Unfinished Land", ""]];
 for(const [year,title,note] of data[author])works.push({id:id(title),author,title,year,note,verification:"source-reviewed",sources:["https://sf-encyclopedia.com/entry/bear_greg","https://www.isfdb.org/cgi-bin/ea.cgi?9"]});
 authorProfiles[author]={"years": "1951\u20132022", "location": "Seattle, Washington, USA", "bio": "Gregory Dale Bear was born August 20, 1951, in San Diego, California, the son of a US Navy officer, and grew up moving between the United States, Japan, the Philippines and Alaska before studying English at San Diego State. He sold his first story at fifteen, helped found San Diego Comic-Con as a teenager, and became one of hard SF's defining voices with Blood Music and Eon (both 1985), The Forge of God (1987), Queen of Angels (1990), Moving Mars (1993) and Darwin's Radio (1999). He won five Nebula Awards and two Hugo Awards, served as president of SFWA from 1988 to 1990, and in 1983 married Astrid Anderson, daughter of Poul and Karen Anderson, making him Poul Anderson's son-in-law. A pillar of the Seattle SF community, he died in Seattle on November 19, 2022, aged 71, after complications from heart surgery; The Unfinished Land (2021) was his last novel.", "collector": "Thirty-nine fiction titles catalogued: thirty-six novels (including the Star Trek, Star Wars, Foundation and Halo tie-ins and The Mongoliad: Book One, co-written with Neal Stephenson and five others) and three collections. Six early novels were paperback originals that gained first hardcovers years later, mostly Severn House and Century UK editions following revised texts \u2014 Hegira, Psychlone, Beyond Heaven's River, Strength of Stones and both Songs of Earth and Power volumes \u2014 so the familiar text is not always the first-edition text. Psychlone was retitled Lost Souls in 1982; Songs of Earth and Power (1992/1994) is an omnibus of The Infinity Concerto and The Serpent Mage, not a third novel. UK hardcovers precede the US for Heads, Anvil of Stars, Slant, Darwin's Radio, Dead Lines, Quantico and City at the End of Time; the US Vanguard Quantico (2007) is widely mis-sold as the first. Eon (Bluejay) and Blood Music (Arbor House) have lookalike book-club issues in near-identical jackets \u2014 flap price and stated first edition separate them. Award banners need chronology: the Darwin's Radio paperback first printing predates its Nebula win, so 'Nebula Award Winner' copies are later, while the Tangents, Moving Mars and Legacy banners are period-correct. Queen of Angels' first paperback art is honestly missing: stock images show the 1994 Aspect reissue design. Halo: Primordium's trade paperback art is identical to the hardcover, so only the hardcover is shown. From Hull Zero Three (2010) on, Orbit, Tor and HMH issued no contemporary US mass markets, so every first-paperback slot from there is a noted trade exception; Collected Stories and City at the End of Time are trade-only too. Gallery's 2019 Halo reissues reuse the Bouvier art under new ISBNs. Excluded: nonfiction and edited anthologies; the chapbook Sleepside Story; small-press collections Early Harvest (mostly nonfiction), Bear's Fantasies, The Venging (revised Wind from a Burning Woman), W3, Sleepside: The Collected Fantasies and the three Complete Short Fiction volumes; omnibuses including The War Dogs Trilogy.", "links": [["Official site \u2014 Biography", "https://www.gregbear.com/bio.php"], ["Encyclopedia of Science Fiction", "https://sf-encyclopedia.com/entry/bear_greg"], ["ISFDB bibliography", "https://www.isfdb.org/cgi-bin/ea.cgi?9"], ["Fantastic Fiction bibliography", "https://www.fantasticfiction.com/b/greg-bear/"], ["Locus obituary", "https://locusmag.com/2022/11/greg-bear-1951-2022-2/"], ["Contemporary Authors biography", "https://www.encyclopedia.com/arts/educational-magazines/bear-gregory-dale-1951"], ["File 770 obituary", "https://file770.com/greg-bear-1951-2022/"]]};
 const patch=(title,role,fields)=>{const workId=id(title);let e=editions.find(e=>e.workId===workId&&e.role===role);if(!e){e={id:workId+"::"+role,workId,role};editions.push(e);}Object.assign(e,fields,{cover:null,coverSource:null,coverLabel:null,verification:"source-reviewed"});};
 for(const [title,desc,genres] of [["Hegira", "On a hollow artificial world littered with towering obelisks, a young man named Bar-Woten joins a quest across a landscape that seems built for a purpose nobody remembers. As the journey reveals the world's makers and its place at the end of time, the travelers' small errand turns into a reckoning with creation itself. Bear's first novel mixes far-future wonder with a mythic pilgrimage structure.", {"Science Fiction": ["Far Future", "Quest"]}], ["Psychlone", "A psychic storm \u2014 a 'psychlone' \u2014 born from the souls of Hiroshima's dead gathers strength and moves toward a target in the United States. Scientist Larry Fowler is pulled into the military effort to understand and stop a tornado made of rage and memory. The novel blends occult horror with hard-edged speculation about psychic phenomena as weapons.", {"Horror": ["Occult"], "Science Fiction": ["Psychic Powers"]}], ["Beyond Heaven's River", "Japanese pilot Yoshio Kawashita, shot down in the Second World War, wakes in the hands of aliens who have preserved him far beyond his own era. Thrust into a future shaped by the enigmatic Aighors and the long-lived Anna Nestor, he must make sense of a humanity transformed past recognition. It is a compact, melancholy first-contact story about displacement in time.", {"Science Fiction": ["First Contact", "Far Future"]}], ["Strength of Stones", "On the desert world God-Does-Battle, automated mobile Cities built for the faithful have expelled their human inhabitants and now wander the wastes alone, still running ancient programs. One woman remains inside a City, and her presence becomes the spark for a confrontation between the exiles outside and the machines that judged them unworthy. A fixup novel about faith, exclusion, and cities that outlived their purpose.", {"Science Fiction": ["Far Future", "Religion"]}], ["The Wind from a Burning Woman", "Bear's first collection gathers six early stories, including the title novelette about a woman who holds the world hostage from a hollowed asteroid, the Nebula-winning 'Hardfought,' and 'Petra,' where stone and chaos rule a city remade by mind. Together they show the young Bear testing the far-future and alien-contact ideas he would later expand into novels. First published by Arkham House, it was his first hardcover book.", {"Science Fiction": ["Short Stories", "Far Future"]}], ["Corona", "The Enterprise answers a distress call from a Vulcan research team studying a protostar, only to find the scientists under the control of a sentient force emanating from the star itself. Kirk, Spock, and McCoy must free the Vulcans without destroying the entity that has claimed them, while a reporter aboard ship complicates the mission. A Star Trek novel with Bear's characteristic interest in alien intelligence.", {"Science Fiction": ["Star Trek", "Space Opera"]}], ["The Infinity Concerto", "Teenage poet Michael Perrin inherits the house and papers of composer Arno Waltiri, whose forbidden Concerto Opus 45 is a Song of Power that opens a gateway to the Realm of the Sidhe. Trapped in a magical world where faerie lords rule enslaved humans, Michael must learn what the Songs are and why some believe he can create one. The first half of Bear's fantasy duology, later combined as Songs of Earth and Power.", {"Fantasy": ["Portal Fantasy", "Faerie"]}], ["Blood Music", "Researcher Vergil Ulam, ordered to destroy his biochip cell cultures, injects them into his own body instead \u2014 and the intelligent cells begin rebuilding him from within. The transformation spreads from person to person and then across North America, remaking humanity into something vast and strange. Expanded from Bear's Hugo- and Nebula-winning 1983 novelette, it is a landmark of biotech science fiction.", {"Science Fiction": ["Hard SF", "Biotech"]}], ["Eon", "A hollow asteroid \u2014 the Stone \u2014 appears in Earth orbit on the brink of nuclear war, and inside it explorers including Patricia Vasquez find Thistledown, the abandoned city of a future humanity. Deeper within runs the Way, an endless corridor through space and time whose inhabitants know the coming Death all too well. Bear's epic of first contact with our own descendants opened his best-known series.", {"Science Fiction": ["Hard SF", "Space Opera"]}], ["The Serpent Mage", "Five years after vanishing into the Realm of the Sidhe, Michael Perrin returns to Los Angeles carrying knowledge of the Songs of Power \u2014 and the Realm's troubles follow him home. As the barrier between worlds weakens, Michael must confront the serpent mage and the ancient war that exiled the Sidhe. The concluding half of the duology begun in The Infinity Concerto.", {"Fantasy": ["Portal Fantasy", "Faerie"]}], ["The Forge of God", "Alien machines arrive to dismantle the Earth, and a scattered cast of scientists, officials and ordinary people watches the end approach. The novel follows humanity's last months as the planet is taken apart and a few survivors are carried away.", {"Science Fiction": ["Hard SF"]}], ["Eternity", "After nuclear war, survivors explore the Stone, the hollowed asteroid whose corridors open onto other worlds and times. A returning expedition and the enigmatic Jarts force a choice about reopening the Way and Earth's future.", {"Science Fiction": ["Hard SF"]}], ["Tangents", "A collection of Bear's short fiction ranging across near-future technology, alien contact and strange transformations. The stories show the hard-SF ideas he was developing alongside his late-1980s novels.", {"Science Fiction": ["Hard SF"]}], ["Queen of Angels", "In a therapied 2047 Los Angeles where violent crime is rare, a celebrated poet murders eight people. Detective Mary Choy and psychologist Martin Burke pursue the case into questions of consciousness, nanotechnology and a probe's discovery at Alpha Centauri.", {"Science Fiction": ["Hard SF"]}], ["Heads", "At a lunar mining station, one experiment reaches toward absolute zero while another reads the memories of 410 cryogenically frozen heads. A cult tries to stop the work before something in the dead men's minds wakes.", {"Science Fiction": ["Hard SF"]}], ["Anvil of Stars", "Children rescued from Earth's destruction are raised aboard a starship and trained to hunt the machines that killed their world. As they close on the enemy, vengeance and justice pull the crew apart.", {"Science Fiction": ["Hard SF"]}], ["Moving Mars", "Casseia Majumdar grows up in a Mars colony chafing under Earth's control as new physics makes moving matter \u2014 and planets \u2014 thinkable. When Earth moves to crush Martian independence, the colonists use that physics in a desperate bid for freedom.", {"Science Fiction": ["Hard SF"]}], ["Legacy", "Agent Olmy investigates illegal immigration to Lamarckia, a world reached through the Way where life evolved along radically different lines. The planet's continent-spanning intelligence forces a reckoning over who may settle there.", {"Science Fiction": ["Hard SF"]}], ["Slant", "In a nanotech-therapied 21st century, sex-vid star Alice and detective Mary Choy are drawn into a billionaire's death. Their investigation exposes a struggle over minds, identity and a rogue intelligence.", {"Science Fiction": ["Hard SF"]}], ["Foundation and Chaos", "Hari Seldon, old and facing the fall of the Empire, works to secure psychohistory's future against political enemies. Robots, factions and a trial in Trantor's twilight shape the plan that becomes the Foundation.", {"Science Fiction": ["Hard SF"]}], ["Dinosaur Summer", "In 1947, decades after Professor Challenger's expedition, America's last dinosaur circus is closing down. Photojournalist Anthony Belzoni and his son Peter join the expedition returning the circus dinosaurs, including the raptor Dagger, to the Lost World plateau of El Grande in Venezuela.", ["Science Fiction", "Alternate History", "Adventure", "Dinosaurs"]], ["Darwin's Radio", "Molecular biologist Kaye Lang, CDC virus hunter Christopher Dicken and anthropologist Mitch Rafelson investigate SHEVA, an endogenous retrovirus causing miscarriages across the world. The virus appears to be switching on a rapid leap in human evolution, and Neanderthal remains suggest it has happened before.", ["Science Fiction", "Hard SF", "Biological Thriller", "Evolution"]], ["Rogue Planet", "Obi-Wan Kenobi and his young padawan Anakin Skywalker are sent to find a missing Jedi, last heard of on Zonama Sekot, a mysterious planet whose inhabitants grow exceptionally fast living starships. The mission tests Anakin's growing power and his troubling temperament.", ["Science Fiction", "Space Opera", "Star Wars", "Tie-in Novel"]], ["Vitals", "Seattle scientist Hal Cousins is chasing a way to arrest aging using organisms from deep-sea thermal plumes. When his identical twin and other longevity researchers are murdered, Hal is drawn into a conspiracy rooted in earlier immortality research and a dangerous master plan.", ["Science Fiction", "Techno-Thriller", "Longevity", "Conspiracy Thriller"]], ["The Collected Stories of Greg Bear", "A career-spanning collection of Bear's short fiction, arranged in groups from near-future stories to far-future tales and including 'Blood Music'. Each story carries an author foreword or afterword, with an introduction and appendix rounding out the volume.", ["Science Fiction", "Short Story Collection"]], ["Darwin's Children", "Eleven years after the SHEVA virus emerged, the genetically changed 'virus children' are adolescents, persecuted and quarantined in government schools because they may carry viruses lethal to older humanity. Kaye Lang and Mitch Rafelson try to protect their daughter Stella while federal agencies watch their every move.", ["Science Fiction", "Biological Thriller", "Evolution", "Dystopian"]], ["Dead Lines", "Grieving former screenwriter Peter Russell is hired to promote Trans, a revolutionary communications device that uses an unused slice of bandwidth. The device begins opening a channel to the dead, and the apparitions include figures connected to his murdered daughter.", ["Science Fiction", "Ghost Story", "Horror", "Techno-Thriller"]], ["Quantico", "In a near-future America battered by escalating terrorist attacks, young FBI agents William Griffin, Fouad Al-Husam and Jane Rowland graduate into a bureau fighting for its own survival. With bioterror expert Rebecca Rose they hunt an ethnically targeted plague and the brilliant domestic terrorist behind it.", ["Science Fiction", "Near-Future Thriller", "Bioterrorism", "FBI Procedural"]], ["City at the End of Time", "Three present-day Seattle drifters, Ginny, Jack and Daniel, dream of Kalpa, a city one hundred trillion years in the future holding out against the Typhon, a chaos that is consuming the universe and breaking physical law. The stone-like sum-runners each of them guards link the two eras and may decide whether history survives.", ["Science Fiction", "Far Future", "Dying Earth", "Cosmological SF"]], ["Mariposa", "FBI agents from Quantico confront the Talos Corporation, a private military giant whose Mariposa treatment program for traumatized soldiers is tied to a plan to seize control of a financially collapsing America. The treated subjects are being freed of emotion and mental limits \u2014 and becoming brilliant sociopaths.", ["Science Fiction", "Near-Future Thriller", "Conspiracy", "Military"]], ["Hull Zero Three", "A man who calls himself Teacher wakes naked and amnesiac aboard a vast generation ship, hunted by things that have overrun its decks. As he climbs through ruined habitats and meets other survivors and copies of himself, he pieces together the ship's failed mission and why its systems keep resurrecting him.", {"Science Fiction": ["Generation Ship", "Hard SF"], "Horror": []}], ["Halo: Cryptum", "One hundred thousand years before the games, young Forerunner Bornstellar is swept up by the exiled Didact as the Forerunner empire faces the Flood and the return of ancient enemies. Their journey exposes the lie at the heart of Forerunner rule and the true origin of humanity's place in the galaxy.", {"Science Fiction": ["Military SF", "Space Opera"], "Tie-In": ["Halo / Forerunner Saga"]}], ["Halo: Primordium", "Ancient humans Chakas and Riser, captured and then lost by the Forerunners, wash up on Installation 07, a Halo ring under the sway of the monstrous Primordial and the rogue AI Mendicant Bias. Chakas's odyssey across the ring reveals what the Forerunners did to early humanity and what is coming for them all.", {"Science Fiction": ["Military SF", "Space Opera"], "Tie-In": ["Halo / Forerunner Saga"]}], ["The Mongoliad: Book One", "In 1241, as Mongol armies shatter eastern Europe, a company of Shield-Brethren knights sets out across the steppe to assassinate Ogedei Khan, while others fight in the Khan's arena and intrigue grips Karakorum and a papal conclave in Rome. A collaborative alternate-history epic framed as rediscovered medieval chronicles.", {"Historical Fiction": ["Medieval", "Alternate History"], "Adventure": []}], ["Halo: Silentium", "In the final days of the Forerunner empire, the Librarian races to preserve life while the Didact, broken by the Flood, turns to monstrous measures of his own. The trilogy closes with the firing of the Halo array and the seeding of a galaxy emptied of its makers.", {"Science Fiction": ["Military SF", "Space Opera"], "Tie-In": ["Halo / Forerunner Saga"]}], ["War Dogs", "Earth has accepted advanced weapons from the alien Gurus and sent Skyrines like Master Sergeant Michael Venn to Mars to fight the Antagonists for them. Venn's unit discovers ancient artifacts beneath the Martian surface and begins to suspect the war \u2014 and their benefactors \u2014 are not what they were told.", {"Science Fiction": ["Military SF", "Hard SF"]}], ["Killing Titan", "After enforced isolation on Earth, Michael Venn returns to Mars to investigate the awakened Drifter artifacts, only to be drawn onward to Titan. There the war between Drifters and Gurus has raged far hotter, and Venn's strange link to the dead may hold the key to both.", {"Science Fiction": ["Military SF", "Hard SF"]}], ["Take Back the Sky", "Marooned beneath Titan's icy crust, Venn and his comrades are hunted by both Earth and the Antagonists as they learn what the Gurus have really been doing in the solar system. Forced to ally with former enemies, they journey beyond Pluto to the Antagonists' home world for a final reckoning.", {"Science Fiction": ["Military SF", "Hard SF"]}], ["The Unfinished Land", "In Elizabethan England, young Reynard, apprenticed to his fisherman uncle in Southwold, is drawn into a voyage toward a half-made land across the Atlantic where the Sidhe and older powers still hold sway. Bear's last novel blends seafaring adventure with historical fantasy and a dash of horror.", {"Fantasy": ["Historical Fantasy"], "Adventure": ["Maritime"]}]]){bookDescriptions[id(title)]=desc;additionalGenreTags[id(title)]=genres;}
 for(const [title,role,fields] of [["Hegira", "original-candidate", {"year": 1979, "publisher": "Dell", "format": "Mass Market Paperback", "country": "US", "pages": 240, "isbn": "0-440-13473-0", "printingNote": "First edition, paperback original. First printing June 1979, $1.75 (Dell 13473), cover by James Fox, interior art by Stephen Fabian, map by Bear. Wikipedia's infobox wrongly implies a 1979 hardcover.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?164321+c"}], ["Hegira", "first-hardcover", {"year": 1988, "publisher": "Severn House", "format": "Hardcover", "country": "UK", "pages": 222, "isbn": "0-7278-1563-6", "printingNote": "February 1988, \u00a39.95, cover by Trevor Newman. First hardcover of a paperback original; text is the revised version following the 1987 VGSF/Gollancz paperback (0-575-04008-4). Sellers often misdate it 1987 and give 224 pp.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?521"}], ["Psychlone", "original-candidate", {"year": 1979, "publisher": "Ace Books", "format": "Mass Market Paperback", "country": "US", "pages": 311, "isbn": "0-441-68790-3", "printingNote": "First edition, paperback original. First Ace printing October 1979, $2.25, cover by Edward Soyka (credited Ed Soyka). A pre-publication cover state had the title in red. Retitled Lost Souls by Charter Books in 1982 (cover Don Brautigam) \u2014 not the counted paperback.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?164331"}], ["Psychlone", "first-hardcover", {"year": 1990, "publisher": "Severn House", "format": "Hardcover", "country": "UK", "pages": 312, "isbn": "0-7278-4050-9", "printingNote": "June 1990, \u00a312.95, cover by Martin Buchan. Locus calls it the first world hardcover edition (320 pp, US $18.95 in their listing); ISFDB gives 312 pp and also records a July 1990 US-priced issue at $12.95 \u2014 page count/price vary by source. Cover photo is tied to a Severn House listing whose ISBN metadata was erroneous (9780881844580 belongs to another book).", "source": "https://isfdb.stoecker.eu/cgi-bin/title.cgi?520"}], ["Beyond Heaven's River", "original-candidate", {"year": 1980, "publisher": "Dell", "format": "Mass Market Paperback", "country": "US", "pages": 192, "isbn": "0-440-10654-0", "printingNote": "First edition, paperback original. First printing May 1980, $1.95 (Dell 10654), cover by Charles Moll. The SF Encyclopedia bibliography erroneously dates this Dell edition 1982; the Tor January 1987 paperback (0-812-53172-8) is a reprint. ISFDB groups the novel with the Anna Nestor-Sigrid / Aighors sequence, unnumbered.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?519"}], ["Beyond Heaven's River", "first-hardcover", {"year": 1989, "publisher": "Severn House", "format": "Hardcover", "country": "UK", "pages": 256, "isbn": "0-7278-1789-2", "printingNote": "September 1989, \u00a310.95, cover by Martin Buchan. First world hardcover edition, following the slightly revised text of the 1988 Gollancz/VGSF paperback (0-575-04089-0, John Harris cover); the revised UK text runs 256 pp against the original 192 pp.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?519"}], ["Strength of Stones", "original-candidate", {"year": 1981, "publisher": "Ace Books", "format": "Mass Market Paperback", "country": "US", "pages": 237, "isbn": "0-441-79069-0", "printingNote": "First edition, paperback original (fixup novel). December 1981, $2.50 (Ace 79069-0), cover by John Harris. The January 1986 Ace reprint (0-441-79066-6, $2.75) reuses the Harris art \u2014 check catalog number and price in the image.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2829"}], ["Strength of Stones", "first-hardcover", {"year": 1991, "publisher": "Severn House", "format": "Hardcover", "country": "UK", "pages": 221, "isbn": "0-7278-4193-9", "printingNote": "April 1991, \u00a312.99, first world hardcover edition; some sources give 224 pp and June 1991. Cover artist is blank in ISFDB and not credited in the traced listing, so no artist is claimed. Copyright 1988 suggests it follows the revised 1988 Gollancz text, though only the November 1991 Warner Questar paperback (0-446-36193-3, Bob Eggleton cover) is explicitly documented as doing so.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2829"}], ["The Wind from a Burning Woman", "original-candidate", {"year": 1983, "publisher": "Arkham House", "format": "Hardcover", "country": "US", "pages": 270, "isbn": "0-87054-094-7", "printingNote": "First edition. March 1983 (Sauk City, Wisconsin), $13.95, xii+270 pp (a second ISFDB record gives xii+271; last illustration on unnumbered p. [271]), cover by Vincent Di Fate, interior illustrations by Dennis Neal Smith, 3,046 copies. Wikipedia says 1982 and the LCCN is 82-16395, but ISFDB and Kirkus (March 7, 1983) support 1983. A 1983 second printing (1,503 copies) shares the ISBN, and a signed state exists \u2014 reject listings stating second printing.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?50036+c"}], ["The Wind from a Burning Woman", "first-paperback", {"year": 1984, "publisher": "Ace Science Fiction Books", "format": "Mass Market Paperback", "country": "US", "pages": 226, "isbn": "0-441-89212-4", "printingNote": "October 1984, $2.75 (Canada $3.25 per spine), xii+226 pp (Ace 89212), cover by John Harris; printing not stated, no number line. The pre-publication cover advertised 'Petra' instead of 'Hardfought'; the traced cover reads 'Includes the Nebula winner Hardfought,' which is period-correct for October 1984. Popular Library Questar 1990 and Century's The Venging (1992) are later reprints.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?50037+c"}], ["Corona", "original-candidate", {"year": 1984, "publisher": "Pocket Books", "format": "Mass Market Paperback", "country": "US", "pages": 192, "isbn": "0-671-47390-5", "printingNote": "First edition, paperback original. April 1984, $2.95, cover by Boris Vallejo, Star Trek Pocket Books #15; a Canadian-priced variant (C$3.50) shares the ISBN. Later Pocket reprints (0-671-62749-X, 1986; 0-671-70798-1, 1990; 0-7434-1966-9, 2000) reuse the Vallejo art.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?3824"}], ["Corona", "first-hardcover", {"year": 1985, "publisher": "Gregg Press", "format": "Hardcover", "country": "US", "pages": 192, "isbn": "0-8398-2889-6", "printingNote": "December 1985 (Boston), $11.95, cover by Boris Vallejo, 'First Gregg Press printing' stated; multiple sellers and JWK Books call it the first hardcover edition. Counted here as the hardcover slot because its cover is traced and verifiable \u2014 but see traps: a UK Firecrest/Chivers library hardcover (October 1985, \u00a38.50, ISBN 0-85997-601-7) predates it by about two months and no cover image for it could be traced.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?3824"}], ["The Infinity Concerto", "original-candidate", {"year": 1984, "publisher": "Berkley Books", "format": "Mass Market Paperback", "country": "US", "pages": 342, "isbn": "0-425-07308-4", "printingNote": "First edition, paperback original. October 1984, $2.95, cover by Kinuko Y. Craft (credited Kinuko Craft; one copyright page misspells it 'Kinuko Kraft'). Berkley March 1986 second printing (0-425-09536-3, $3.50) and Ace February 1987 (0-441-37059-4, $3.50) reuse the Craft art; the Tor 1995 Songs of Earth & Power omnibus is a rewritten combined edition.", "source": "https://isfdb.org/cgi-bin/title.cgi?1717"}], ["The Infinity Concerto", "first-hardcover", {"year": 1988, "publisher": "Century", "format": "Hardcover", "country": "UK", "pages": 342, "isbn": "0-7126-1816-3", "printingNote": "January 1988, \u00a311.95, cover by G. U. (initials only; gregbear.com mislabels the G. U. art as a '1988 German edition'). First hardcover of a paperback original, issued simultaneously with a Century trade paperback (\u00a35.95, ISBN 0-7126-1174-6) that must not be used for either slot. Wikipedia's infobox gives the Serpent Mage ISBN for this title in error.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?262853+c"}], ["Blood Music", "original-candidate", {"year": 1985, "publisher": "Arbor House", "format": "Hardcover", "country": "US", "pages": 262, "isbn": "0-87795-720-7", "printingNote": "First edition. April 1985 (Locus1 says May), $14.95, cover by Frances Jetter; first printing indicated by the complete number line '10 9 8 7 6 5 4 3 2 1'. Traced cover photo is from a first-edition association copy inscribed to editor David Hartwell. The Arbor House/SFBC book-club edition (November 1985, catalog 02354, $4.98, 215 pp, gutter code P043, unpriced jacket) shares the Jetter art and is frequently listed under the trade ISBN \u2014 reject it; a trade second printing also exists.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?4919"}], ["Blood Music", "first-paperback", {"year": 1986, "publisher": "Ace Science Fiction Books", "format": "Mass Market Paperback", "country": "US", "pages": 247, "isbn": "0-441-06796-4", "printingNote": "March 1986, $2.95, cover by Don Brautigam; spine of traced copy reads Ace 06796-4 at $2.95. Reprints under ISBN 0-441-06797-2 at $2.95\u2013$4.99 reuse the Brautigam art, and later states add banners naming subsequent novels (e.g. The Forge of God, Moving Mars) \u2014 award references to the 1983 novelette are period-correct, later-book banners are not.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?4920"}], ["Eon", "original-candidate", {"year": 1985, "publisher": "Bluejay Books", "format": "Hardcover", "country": "US", "pages": 504, "isbn": "0-312-94144-7", "printingNote": "First edition. August 1985 ('First Bluejay Printing: August 1985', A Bluejay International Edition), $16.95, cover by Ron Miller. AbeBooks metadata often credits distributor St. Martin's Press and gives 439 pp in error. The Bluejay/SFBC book-club edition (April 1986, catalog 04938, $6.50, 436 pp) shares the Miller art and is sometimes listed under the trade ISBN \u2014 reject it.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?12474+f"}], ["Eon", "first-paperback", {"year": 1986, "publisher": "Tor", "format": "Mass Market Paperback", "country": "US", "pages": 504, "isbn": "0-812-53170-1", "printingNote": "August 1986 ('First Tor printing August 1986'), $3.50, cover by Ron Miller (same art as the hardcover); Canadian issue ISBN 0-812-53171-X at $4.50. Later printings reuse ISBN 0-812-53170-1 at the same price (ISFDB records a fourth printing) before later ISBNs at $3.95+. Traced cover photo is from a seller listing dated 1986 that does not state a printing; the cover state matches the first ($3.50 Tor price, 'author of Blood Music' banner, no sequel or later-book banner), and an explicitly third-printing copy shows the identical state.", "source": "https://isfdb.org/cgi-bin/title.cgi?1997"}], ["The Serpent Mage", "original-candidate", {"year": 1986, "publisher": "Berkley Books", "format": "Mass Market Paperback", "country": "US", "pages": 343, "isbn": "0-425-09337-9", "printingNote": "First edition, paperback original. November 1986 ('Berkley edition/November 1986'; Bear's own bio-bibliography says October), $3.50 (Canada $4.75), cover by Julek Heller \u2014 the SF Encyclopedia erroneously credits 'Jack Heller'. Ace January 1987 reprint (0-441-75910-6, $3.50) reuses the Heller art; check imprint and catalog number in the image.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1251"}], ["The Serpent Mage", "first-hardcover", {"year": 1988, "publisher": "Century", "format": "Hardcover", "country": "UK", "pages": 343, "isbn": "0-7126-1672-1", "printingNote": "January 1988, \u00a311.95, Century Fantasy and S.F.; stated 'First published in Great Britain in 1988 (simultaneously in paperback and hardcover)'. Cover artist is blank in ISFDB; the art matches the G. U. Infinity Concerto jacket style but is not credited here without evidence. Simultaneous Century trade paperback (\u00a35.95, ISBN 0-7126-1677-2, cover G. U.) and Legend mass-market (1988, \u00a32.99, ISBN 0-09-953700-1) are traps for both slots.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1251"}], ["The Forge of God", "original-candidate", {"year": 1987, "publisher": "Tor", "format": "Hardcover", "country": "US", "pages": 474, "isbn": "0-312-93021-6", "printingNote": "September 1987, $17.95, cover Alan Gutierrez. Gollancz UK hardcover (0-575-04101-3, John Harris) was simultaneous; SFBC Jan 1988 is a book-club trap.", "source": "https://isfdb.org/cgi-bin/title.cgi?1910"}], ["The Forge of God", "first-paperback", {"year": 1988, "publisher": "Tor", "format": "Mass Market Paperback", "country": "US", "pages": 473, "isbn": "0-812-53167-1", "printingNote": "First mass market printing June 1988, $4.50, cover Alan Gutierrez; two first-printing title-color variants exist. Later Tor ISBNs/prices are reprints.", "source": "https://isfdb.org/cgi-bin/title.cgi?1910"}], ["Eternity", "original-candidate", {"year": 1988, "publisher": "Warner Books", "format": "Hardcover", "country": "US", "pages": 399, "isbn": "0-446-51402-0", "printingNote": "First printing October 1988, $16.95, cover Ron Miller. SFBC Nov 1988 and Gollancz Jan 1989 are later.", "source": "https://isfdb.org/cgi-bin/title.cgi?1990"}], ["Eternity", "first-paperback", {"year": 1989, "publisher": "Questar / Popular Library", "format": "Mass Market Paperback", "country": "US", "pages": 367, "isbn": "0-445-20547-4", "printingNote": "First Popular Library printing November 1989, $3.95, cover Ron Miller. Earlier VGSF UK trade paperback (Oct 1989) rejected under US mass-market preference; later printings rise to $4.99.", "source": "https://isfdb.org/cgi-bin/title.cgi?1990"}], ["Tangents", "original-candidate", {"year": 1989, "publisher": "Warner Books", "format": "Hardcover", "country": "US", "pages": 290, "isbn": "0-446-51401-2", "printingNote": "First printing August 1989, $18.95, cover Jim Burns (variant of his Eon art). Gollancz UK Oct 1989 and SFBC are later.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?36848+2"}], ["Tangents", "first-paperback", {"year": 1990, "publisher": "Questar / Popular Library", "format": "Mass Market Paperback", "country": "US", "pages": 260, "isbn": "0-445-21044-3", "printingNote": "First printed in paperback August 1990, $4.95, cover Jim Burns. Earlier VGSF UK paperback rejected under US mass-market preference.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?34483"}], ["Queen of Angels", "original-candidate", {"year": 1990, "publisher": "Warner Books", "format": "Hardcover", "country": "US", "pages": 420, "isbn": "0-446-51400-4", "printingNote": "July 1990, $19.95, cover Bob Eggleton (1990 spaceship art). Easton Press, Gollancz (Paul Damon) and BOMC editions are not first trade.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1357+1"}], ["Queen of Angels", "first-paperback", {"year": 1991, "publisher": "Questar / Warner Books", "format": "Mass Market Paperback", "country": "US", "pages": 420, "isbn": "0-446-36130-5", "printingNote": "First printed in paperback March 1991, $4.95, cover Bob Eggleton 1990 art. Dec 1994 Aspect reissue uses different Eggleton art at $5.99/$6.99 \u2014 do not merge.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1357+1"}], ["Heads", "original-candidate", {"year": 1990, "publisher": "Legend / Century", "format": "Hardcover", "country": "UK", "pages": 125, "isbn": "0-7126-3678-1", "printingNote": "September 1990, \u00a38.99, cover/interior Fred Gambino. UK-first: precedes St. Martin's US hardcover Sep 1991. Earlier Aug 1990 Legend Limited signed slipcase (\u00a325, 0-7126-3538-6) is a limited edition, noted not used.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1808"}], ["Heads", "first-paperback", {"year": 1992, "publisher": "Tor", "format": "Mass Market Paperback", "country": "US", "pages": 151, "isbn": "0-812-51996-5", "printingNote": "June 1992, $3.99, cover Bob Eggleton. Legend UK trade paperback Sep 1990 and UK mass market Nov 1991 rejected under US mass-market preference.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1808"}], ["Anvil of Stars", "original-candidate", {"year": 1992, "publisher": "Legend", "format": "Hardcover", "country": "UK", "pages": 442, "isbn": "0-7126-3885-7", "printingNote": "February 1992, \u00a314.99, cover Nick Rodgers. UK-first: Warner US hardcover May 1992 (Eggleton) is later; Legend trade paperback was simultaneous.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2418"}], ["Anvil of Stars", "first-paperback", {"year": 1993, "publisher": "Questar / Warner Books", "format": "Mass Market Paperback", "country": "US", "pages": 471, "isbn": "0-446-36403-7", "printingNote": "February 1993, $5.99, cover Bob Eggleton. Later printings $6.50/$6.99; UK Legend paperbacks rejected under US preference.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2418"}], ["Moving Mars", "original-candidate", {"year": 1993, "publisher": "Tor", "format": "Hardcover", "country": "US", "pages": 448, "isbn": "0-312-85515-X", "printingNote": "November 1993, $23.95, cover Wayne Barlowe. Legend UK hardcover/trade (Nick Rodgers) simultaneous Nov 1993; Tor taken as original-candidate.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1493"}], ["Moving Mars", "first-paperback", {"year": 1994, "publisher": "Tor", "format": "Mass Market Paperback", "country": "US", "pages": 500, "isbn": "0-812-52480-2", "printingNote": "First mass market edition December 1994, $5.99, cover Wayne Barlowe. Later printings $6.99; Legend UK paperback rejected under US preference.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1493"}], ["Legacy", "original-candidate", {"year": 1995, "publisher": "Tor", "format": "Hardcover", "country": "US", "pages": 349, "isbn": "0-312-85516-8", "printingNote": "June 1995, $22.95, cover Bob Eggleton (US painting; UK Legend Aug 1995 uses a different Eggleton painting).", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2830"}], ["Legacy", "first-paperback", {"year": 1996, "publisher": "Tor", "format": "Mass Market Paperback", "country": "US", "pages": 471, "isbn": "0-812-52481-0", "printingNote": "First mass market edition June 1996, $6.99, cover Bob Eggleton, first printing by number line. Later printings $7.99.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?20098+c"}], ["Slant", "original-candidate", {"year": 1997, "publisher": "Legend", "format": "Hardcover", "country": "UK", "pages": 491, "isbn": "0-09-935081-5", "printingNote": "June 1997, \u00a316.99, cover Jim Burns. UK-first: Tor US hardcover July 1997 (titled '/') is first US edition, not first overall.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?8549"}], ["Slant", "first-paperback", {"year": 1998, "publisher": "Tor", "format": "Mass Market Paperback", "country": "US", "pages": 505, "isbn": "0-812-52482-9", "printingNote": "June 1998, $6.99, cover Jim Burns. Orbit UK paperback same month rejected under US preference; 2006 Tor reissue keeps same ISBN/price/design.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?8549"}], ["Foundation and Chaos", "original-candidate", {"year": 1998, "publisher": "HarperPrism", "format": "Hardcover", "country": "US", "pages": 342, "isbn": "0-06-105242-6", "printingNote": "February 1998, $24.00, cover Jean Pierre Targete. Easton Press, SFBC and Orbit UK (Gambino) are not first trade.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?11651"}], ["Foundation and Chaos", "first-paperback", {"year": 1999, "publisher": "HarperPrism", "format": "Mass Market Paperback", "country": "US", "pages": 408, "isbn": "0-06-105640-5", "printingNote": "First paperback printing May 1999, $6.99, cover Jean Targete, first printing by number line. Later Eos printings same ISBN at $7.99.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?216745+c"}], ["Dinosaur Summer", "original-candidate", {"year": 1998, "publisher": "Aspect / Warner Books", "format": "Hardcover", "country": "US", "pages": 325, "isbn": "0-446-52098-5", "printingNote": "First edition, February 1998, $23.00. Cover and interior art by Tony DiTerlizzi.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?11650"}], ["Dinosaur Summer", "first-paperback", {"year": 1999, "publisher": "Aspect / Warner Books", "format": "Mass Market Paperback", "country": "US", "pages": 389, "isbn": "0-446-60666-9", "printingNote": "First paperback printing February 1999 (stated, first printing by number line), $6.99 US / $8.99 Canada. Cover by Tony DiTerlizzi; 'author of Eternity' line and Science Fiction Age quote distinguish it from the hardcover state.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?10182"}], ["Darwin's Radio", "original-candidate", {"year": 1999, "publisher": "HarperCollins", "format": "Hardcover", "country": "UK", "pages": 440, "isbn": "0-00-225731-9", "printingNote": "True first edition, May 1999, \u00a316.99. Cover by Tony Stone; typographic embryo-in-the-O design, no award banner.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?19920"}], ["Darwin's Radio", "first-paperback", {"year": 2000, "publisher": "Ballantine Books", "format": "Mass Market Paperback", "country": "US", "pages": 538, "isbn": "0-345-43524-9", "printingNote": "First mass-market edition July 2000, $6.99 US / $9.99 Canada, cover artist uncredited. First state carries only 'New York Times bestselling author' \u2014 no Nebula wording.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?19920"}], ["Rogue Planet", "original-candidate", {"year": 2000, "publisher": "Del Rey / Ballantine (LucasBooks)", "format": "Hardcover", "country": "US", "pages": 341, "isbn": "0-345-43538-9", "printingNote": "First edition, May 2000, $26.00. Cover by David Stevenson. Retail records sometimes say 352 pp.; ISFDB and first-edition sellers give 341 pp.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?25017"}], ["Rogue Planet", "first-paperback", {"year": 2001, "publisher": "Del Rey / Ballantine", "format": "Mass Market Paperback", "country": "US", "pages": 346, "isbn": "0-345-43540-0", "printingNote": "First mass-market edition May 2001 (stated, first printing by number line), $6.99 US / $9.99 Canada, 330 + [16] pp. including preview material. Cover by David Stevenson; 'The New York Times Bestseller' line, no Legends branding.", "source": "https://isfdb.stoecker.eu/cgi-bin/pl.cgi?28446"}], ["Vitals", "original-candidate", {"year": 2002, "publisher": "Del Rey / Ballantine", "format": "Hardcover", "country": "US", "pages": 356, "isbn": "0-345-43528-1", "printingNote": "First edition, January 2002, $24.95. Cover by Tony Greco; red 'author of Darwin's Radio' banner.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?22269"}], ["Vitals", "first-paperback", {"year": 2003, "publisher": "Ballantine Books", "format": "Mass Market Paperback", "country": "US", "pages": 396, "isbn": "0-345-42334-8", "printingNote": "First mass-market edition April 2003 (stated, first printing by number line OPM 10-1), $7.50 US / $10.99 Canada. Cover by Tony Greco (uncredited in the paperback). The 'author of Darwin's Children' banner is first-state: Darwin's Children was published the same month, and the author's site labels this image the 2003 paperback edition. Retail records sometimes say 416 pp.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?53448"}], ["The Collected Stories of Greg Bear", "original-candidate", {"year": 2002, "publisher": "Tor", "format": "Hardcover", "country": "US", "pages": 653, "isbn": "0-765-30160-1", "printingNote": "First edition, September 2002, $29.95. Cover design by Drive Communications; New York Daily News quote on the jacket.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?37306"}], ["The Collected Stories of Greg Bear", "first-paperback", {"year": 2003, "publisher": "Orb", "format": "Trade Paperback", "country": "US", "pages": 653, "isbn": "0-765-30161-X", "printingNote": "First paperback, March 2003, $17.95. Trade format is an exception \u2014 no mass-market edition was ever issued. Same Drive Communications design without the Daily News quote.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?37307"}], ["Darwin's Children", "original-candidate", {"year": 2003, "publisher": "Del Rey / Ballantine", "format": "Hardcover", "country": "US", "pages": 387, "isbn": "0-345-44835-9", "printingNote": "First edition April 2003 (stated, number line 10 to 1), $24.95. Cover art by Ben Perini, jacket design by David Stevenson; 'New York Times bestselling author of Darwin's Radio' banner.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?23584"}], ["Darwin's Children", "first-paperback", {"year": 2004, "publisher": "Del Rey / Ballantine", "format": "Mass Market Paperback", "country": "US", "pages": 505, "isbn": "0-345-44836-7", "printingNote": "First mass-market edition June 2004 (stated, first printing by number line OPM 10-1), $7.50 US / $10.99 Canada, 493 + [12] pp. including a Dead Lines excerpt. Cover by Ben Perini. The 'National Bestseller / author of Darwin's Radio and Dead Lines' state is proven first-state by the ISFDB scan of the first printing (Dead Lines was published the same month). Retail records sometimes say 512 pp.", "source": "https://isfdb.stoecker.eu/cgi-bin/pl.cgi?62358+c"}], ["Dead Lines", "original-candidate", {"year": 2004, "publisher": "HarperCollins", "format": "Hardcover", "country": "UK", "pages": 295, "isbn": "0-00-712976-9", "printingNote": "True first edition, May 2004, \u00a317.99. Cover credited by ISFDB to Bettmann; black jacket with blue electric chair and 'Ring ring. You're dead.'", "source": "https://www.isfdb.org/cgi-bin/title.cgi?152063"}], ["Dead Lines", "first-paperback", {"year": 2005, "publisher": "Ballantine Books", "format": "Mass Market Paperback", "country": "US", "pages": 309, "isbn": "0-345-44838-3", "printingNote": "First US mass-market edition July 2005, $7.50, 299 + [10] pp. including a Quantico preview. Subtitled 'A Novel of Life ... After Death'. Cover by Dreu Pennington-McNeil.", "source": "https://isfdb.stoecker.eu/cgi-bin/pl.cgi?70307+c"}], ["Quantico", "original-candidate", {"year": 2005, "publisher": "HarperCollins", "format": "Hardcover", "country": "UK", "pages": 439, "isbn": "0-00-712978-5", "printingNote": "True first edition, November 2005, \u00a317.99, full printing line ending in 1 (per AbeBooks first-edition seller). Cover artist not traced; 'Three FBI agents. One Armageddon.' design.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?211011"}], ["Quantico", "first-paperback", {"year": 2008, "publisher": "Vanguard Press / Perseus", "format": "Mass Market Paperback", "country": "US", "pages": 478, "isbn": "978-1-59315-473-8", "printingNote": "First US mass-market edition March 2008, $7.99 US / $8.99 Canada, first Vanguard printing by number line. Contains new material and a restored chapter, hence the 'Includes Dramatic New Material from the Author' burst, which is first-state. Cover photo collage by Charles Doswell III. ISFDB mislabels the publisher 'Vanguard Press (UK)'; it is the US edition.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?241381"}], ["City at the End of Time", "original-candidate", {"year": 2008, "publisher": "Gollancz", "format": "Hardcover", "country": "UK", "pages": 470, "isbn": "978-0-575-08188-8", "printingNote": "True first edition, July 2008, \u00a318.99. Cover by Steve Lailey. ISFDB gives 470 pp.; retail/Google Books records give 576 pp. for the same ISBN.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?174650"}], ["City at the End of Time", "first-paperback", {"year": 2008, "publisher": "Gollancz", "format": "Trade Paperback", "country": "UK", "pages": 470, "isbn": "978-0-575-08189-5", "printingNote": "First paperback, issued simultaneously with the hardcover in July 2008, \u00a312.99, 234 x 153 mm. Cover by Steve Lailey, same design and lettering as the hardcover. Trade format is an exception \u2014 no mass-market edition exists.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?263707"}], ["Mariposa", "original-candidate", {"year": 2009, "publisher": "Vanguard Press / Perseus Books Group", "format": "Hardcover", "country": "US", "pages": 340, "isbn": "978-1-59315-497-4", "printingNote": "First edition, November 2009, $25.95. Cover artist not traced. A second printing was ordered before publication, so check the number line.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1077712"}], ["Mariposa", "first-paperback", {"year": 2010, "publisher": "Vanguard Press / Perseus Books Group", "format": "Mass Market Paperback", "country": "US", "pages": 380, "isbn": "978-1-59315-592-6", "printingNote": "First mass-market paperback, November 2010, $7.99 list (ISFDB leaves price blank; retail records give $7.99). Same cover design as the hardcover. Retail records sometimes say 384 pp.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1077712"}], ["Hull Zero Three", "original-candidate", {"year": 2010, "publisher": "Orbit", "format": "Hardcover", "country": "US", "pages": 307, "isbn": "978-0-316-07281-6", "printingNote": "First hardcover, November 22, 2010; $19.99 (C$22.50); stated First Edition, number line to 1; cover credited to Shutterstock stock imagery by ISFDB. Blue-black typographic jacket with Vernor Vinge quote. SFBC issue shares the date/art at $11.99 \u2014 check price/imprint. Retail page counts of 320 include blanks.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?331051+c"}], ["Hull Zero Three", "first-paperback", {"year": 2011, "publisher": "Orbit", "format": "Trade Paperback", "country": "US", "pages": 320, "isbn": "978-0-316-07280-9", "printingNote": "First paperback, October 7, 2011; $13.99. TRADE EXCEPTION: no US mass market was ever issued, so the Orbit trade is the first/only US paperback. Green-and-white recolour of the typographic design with an Alastair Reynolds quote \u2014 not the hardcover state.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1171167+0"}], ["Halo: Cryptum", "original-candidate", {"year": 2011, "publisher": "Tor Books", "format": "Hardcover", "country": "US", "pages": 352, "isbn": "978-0-7653-2396-5", "printingNote": "First hardcover, January 4, 2011; $24.99; cover art by Nicolas Bouvier (Sparth). First-state top line reads 'An exciting new trilogy in the New York Times bestselling universe based on the Xbox games' \u2014 the game banner is original, not a later tie-in state. Gallery Books 2019 reissue (978-1-9821-1175-5) reuses the art with different trade dress; do not substitute it.", "source": "https://www.halopedia.org/Halo:_Cryptum"}], ["Halo: Cryptum", "first-paperback", {"year": 2011, "publisher": "Tor Books", "format": "Trade Paperback", "country": "US", "pages": 352, "isbn": "978-0-7653-3004-8", "printingNote": "First paperback, September 13, 2011; trade format (list $16.99 in retail records). TRADE EXCEPTION at first issue: Tor launched the Forerunner Saga in trade; a mass market only followed years later (Tor, 2015, 978-0-7653-8038-8) and is not the first paperback. Top line now adds 'The New York Times bestseller' \u2014 that wording distinguishes the paperback state from the hardcover.", "source": "https://www.abebooks.com/9780765330048/Halo-Cryptum-Book-Forerunner-Saga-0765330040/plp"}], ["Halo: Primordium", "original-candidate", {"year": 2012, "publisher": "Tor Books", "format": "Hardcover", "country": "US", "pages": 384, "isbn": "978-0-7653-2397-2", "printingNote": "First hardcover, January 3, 2012; $24.99; cover art by Nicolas Bouvier. Top line 'Book Two in the bestselling Forerunner Saga based on the Xbox game' is first-state. Gallery 2019 reissue (978-1-9821-1177-9, 400pp) is a later state.", "source": "https://www.halopedia.org/Halo_Primordium"}], ["Halo: Primordium", "first-paperback", {"year": 2012, "publisher": "Tor Books", "format": "Trade Paperback", "country": "US", "pages": 379, "isbn": "978-0-7653-3307-0", "printingNote": "First paperback, October 30, 2012; trade format, price untraced. TRADE EXCEPTION as with Cryptum \u2014 no contemporary mass market. Cover art/layout are identical to the hardcover (verified visually; the two ISBN stock images are byte-identical), so format/ISBN, not artwork, separates the states. UK Tor paperback 978-0-230-75829-2 is a separate edition.", "source": "https://www.fictiondb.com/book/halo-primordium~greg-bear~304193.htm"}], ["The Mongoliad: Book One", "original-candidate", {"year": 2012, "publisher": "47North", "format": "Hardcover", "country": "US", "pages": 490, "isbn": "978-1-61218-469-2", "printingNote": "Collector's hardcover, September 25, 2012; $40.00; red arrow design, billing reordered alphabetically (Erik Bear first), and INCLUDES 'Sinner', the prequel novella \u2014 extra content, so not a straight first-hardcover equivalent. Recorded for completeness; do not slot as original.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1458225"}], ["The Mongoliad: Book One", "first-paperback", {"year": 2012, "publisher": "47North", "format": "Trade Paperback", "country": "US", "pages": 450, "isbn": "978-1-61218-236-0", "printingNote": "Same edition as original-candidate (paperback-first publication); cover file shared, not duplicated.", "source": "https://www.publishersweekly.com/9781612182360"}], ["Halo: Silentium", "original-candidate", {"year": 2013, "publisher": "Tor Books", "format": "Hardcover", "country": "US", "pages": 336, "isbn": "978-0-7653-2398-9", "printingNote": "First hardcover, March 19, 2013 (slipped from January); cover art by Nicolas Bouvier with Gabriel Garza. Some records give 330pp (text) vs 336 (with apparatus). UK Tor paperback 978-0-230-75832-2 appeared almost simultaneously (March 28, 2013) and pollutes ISBN searches \u2014 it is not the US first. Gallery 2019 reissue is a later state.", "source": "https://www.halopedia.org/Halo:_Silentium"}], ["Halo: Silentium", "first-paperback", {"year": 2014, "publisher": "Tor Books", "format": "Trade Paperback", "country": "US", "pages": 368, "isbn": "978-0-7653-3734-4", "printingNote": "First US paperback, February 18, 2014; trade format, list $16.99 in retail records; page count includes the embedded-data extras. TRADE EXCEPTION as with the earlier Forerunner volumes. Artwork matches the hardcover with a marginally wider crop (verified visually).", "source": "https://www.fictiondb.com/book/halo-silentium~greg-bear~385932.htm"}], ["War Dogs", "original-candidate", {"year": 2014, "publisher": "Orbit", "format": "Hardcover", "country": "US", "pages": 291, "isbn": "978-0-316-07283-0", "printingNote": "First hardcover, October 2014; $25.00; cover credited Arcangel Images/Shutterstock by ISFDB. Soldier-before-red-Mars art, author name above title. Retail counts of 320pp include blanks; ISFDB gives 291.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25520+9"}], ["War Dogs", "first-paperback", {"year": 2015, "publisher": "Orbit", "format": "Trade Paperback", "country": "US", "pages": 291, "isbn": "978-0-316-07282-3", "printingNote": "First paperback, July 21, 2015; $16.00. TRADE EXCEPTION: Orbit issued the trilogy in trade only; no US mass market exists. Paperback redesign moves Bear's name below the art and adds the Publishers Weekly 'tempest of rousing SF adventure' quote.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25520+9"}], ["Killing Titan", "original-candidate", {"year": 2015, "publisher": "Orbit", "format": "Hardcover", "country": "US", "pages": 326, "isbn": "978-0-316-22400-0", "printingNote": "First hardcover, October 2015; $26.00; cover credited Arcangel Images/Shutterstock. Silhouetted soldier over Titan, New York Daily News quote at foot. PW lists 336pp; ISFDB 326.", "source": "https://www.publishersweekly.com/9780316224000"}], ["Killing Titan", "first-paperback", {"year": 2016, "publisher": "Orbit", "format": "Trade Paperback", "country": "US", "pages": 326, "isbn": "978-0-316-22398-0", "printingNote": "First paperback, July 5, 2016; $15.99. TRADE EXCEPTION, no mass market. Same art re-laid-out with Bear's name below the figure and the PW quote carried over from War Dogs.", "source": "https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25520+9"}], ["Take Back the Sky", "original-candidate", {"year": 2016, "publisher": "Orbit", "format": "Hardcover", "country": "US", "pages": 296, "isbn": "978-0-316-22397-3", "printingNote": "First hardcover, December 20, 2016; $26.00. UK Gollancz trade paperback (978-0-575-13396-9, January 2017) is a separate edition with different pagination in some records.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2083477"}], ["Take Back the Sky", "first-paperback", {"year": 2017, "publisher": "Orbit", "format": "Trade Paperback", "country": "US", "pages": 296, "isbn": "978-0-316-22395-9", "printingNote": "First US paperback, May 9, 2017; $15.99. TRADE EXCEPTION, no mass market; retail page counts of 336 include blanks/preview matter. Same art, name moved below figure, PW quote specified as 'on War Dogs'. The one-volume War Dogs Trilogy omnibus (Orbit, September 2017) is not a first paperback of this title.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2083477"}], ["The Unfinished Land", "original-candidate", {"year": 2021, "publisher": "John Joseph Adams Books / Houghton Mifflin Harcourt", "format": "Hardcover", "country": "US", "pages": 384, "isbn": "978-1-328-58990-3", "printingNote": "First hardcover, February 16, 2021; $26.00; jacket art/design by Jim Tierney (dragonfly-wing typography over a star chart). Locus lists 365pp of text within the 384pp book. Bear's final novel.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2819764"}], ["The Unfinished Land", "first-paperback", {"year": 2022, "publisher": "Harper Voyager", "format": "Trade Paperback", "country": "US", "pages": 384, "isbn": "978-0-358-64550-4", "printingNote": "First paperback, February 15, 2022; $15.99; same Jim Tierney art. TRADE EXCEPTION: no mass market. Imprint is given variously as Harper Voyager and Mariner Books in retail/library records after the HMH trade sale to HarperCollins \u2014 same ISBN/edition, check the spine imprint on a physical copy.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2819764"}]])patch(title,role,fields);
}

// Alfred Bester first-printing points pilot (reference page for collector rollout).
// points: traced identification facts only; pointsSource retraces them.
{
 const author="Alfred Bester";
 const setPoints=(title,role,points,pointsSource,extra={})=>{
  const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);
  if(e)Object.assign(e,{points,pointsSource},extra);
 };
 setPoints("The Demolished Man","original-candidate",
  "“First Edition” stated on copyright page, no number line; blue cloth-backed maroon boards, cream endpapers, top edge stained black; jacket priced $3.00. Second printing states “Second Edition” at same price; 1955 book-club issue is 185 pp. at $1.15.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?212705");
 setPoints("The Demolished Man","first-paperback",
  "“First Printing, March, 1954” on copyright page; Signet 1105, 25¢, Stanley Meltzoff cover. Later Signet printings renumbered S1593 (1959, 35¢) and D2679 (1965, 50¢) with same art.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?161011",
  {catalogNumber:"Signet 1105",pages:175});
 setPoints("Who He?","original-candidate",
  "No statement of printing on copyright page; boards with cloth shelf back, jacket priced $3.50, H. Lawrence Hoffman jacket.",
  "https://www.nocloo.com/alfred-bester-guide-to-first-edition-books-identification-points/");
 setPoints("Who He?","first-paperback",
  "As The Rat Race: February 1956 on copyright page; Berkley G-19, 35¢, Dave Attie cover.",
  "https://www.isfdb.org/cgi-bin/title.cgi?110700+1",
  {pages:255});
 setPoints("Tiger! Tiger!","original-candidate",
  "No statement of printing on copyright page; blue pebbled cloth boards stamped gilt; jacket priced 12s. 6d. net. UK text precedes the revised US Stars My Destination.",
  "https://isfdb.stoecker.eu/cgi-bin/pl.cgi?235529");
 setPoints("Tiger! Tiger!","first-paperback",
  "As The Stars My Destination: “First Printing, March, 1957” on copyright page; Signet S1389, 35¢, Richard Powers cover. Later printing renumbered S1931 (1961) with same art — catalog number is the tell.",
  "https://www.isfdb.org/cgi-bin/title.cgi?1117+1",
  {pages:197});
 setPoints("Starburst","original-candidate",
  "“First Printing, May, 1958” on copyright page, no number line; Signet S1524, 35¢, Richard Powers cover. Later printing D2672 (1965, 50¢).",
  "https://www.isfdb.org/cgi-bin/pl.cgi?32912");
 setPoints("The Dark Side of the Earth","original-candidate",
  "“First Printing, May, 1964” on copyright page, no number line; Signet D2474, 50¢. Contents page incorrectly lists “Will You Wait” as beginning on p. 82.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?161031+f");
 setPoints("An Alfred Bester Omnibus","original-candidate",
  "No statement of printing on copyright page; burgundy cloth, gilt spine titles; jacket “30s net” on lower front flap.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?2447+f");
 setPoints("The Computer Connection","original-candidate",
  "No statement of printing on copyright page; jacket priced $6.95, 218 pp. Book-club tell: 183 pp., “Book Club Edition” on front flap, no printed price.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?254839");
 setPoints("The Computer Connection","first-paperback",
  "“Berkley Medallion edition, January, 1976” on copyright page, printing not stated, no number line; Berkley D3039, $1.50, Richard Powers cover reused from hardcover.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?161021");
 setPoints("The Light Fantastic: The Great Short Fiction of Alfred Bester, Volume I","original-candidate",
  "No statement of printing on copyright page; jacket priced $7.95, code “7604” on front flap, Richard Powers jacket. SFBC Starlight omnibus combining both volumes is the book-club tell.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?43065");
 setPoints("The Light Fantastic: The Great Short Fiction of Alfred Bester, Volume I","first-paperback",
  "Fontana first paperback, July 1979, 95p, Tim White cover.",
  "https://www.isfdb.org/cgi-bin/title.cgi?36888+2",
  {pages:223,verification:"source-reviewed"});
 setPoints("Star Light, Star Bright: The Great Short Fiction of Alfred Bester, Volume II","original-candidate",
  "No statement of printing on copyright page; jacket priced $7.95, Richard Powers jacket; copyright-page LCCN 76-17377 is incorrect.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?32025");
 setPoints("Star Light, Star Bright: The Great Short Fiction of Alfred Bester, Volume II","first-paperback",
  "“First issued in Fontana 1979,” 95p, Tim White cover.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?167581",
  {pages:220,verification:"source-reviewed"});
 setPoints("Golem100","original-candidate",
  "Number line “1 2 3 4 5 6 7 8 9 10” (Simon & Schuster: leftmost 1 = first); jacket priced $11.95, back-flap code “0480,” Rowena Morrill jacket; black cloth spine and boards, gilt facsimile signature on front.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?216917+f");
 setPoints("Golem100","first-paperback",
  "“First Timescape Books printing March 1981” with full number line 10–1; $2.95, Rowena Morrill cover.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?15765",
  {printingNote:"Mar 1981 first US mass market; the Pan paperback shown previously was the UK edition."});
 setPoints("The Deceivers","original-candidate",
  "First printing April 1982, no number line; cover states “First Mass-Market Publication!”; $2.50, Michael Whelan cover.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?38214");
 setPoints("The Deceivers","first-hardcover",
  "Copyright page: “This first UK hardcover edition published 1984”; jacket priced £7.95, Michael Whelan jacket.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?38213",
  {isbn:"0727809962",pages:255,verification:"source-reviewed"});
 setPoints("Tender Loving Rage","original-candidate",
  "Stated First Edition; jacket priced $19.95, Kent Bash jacket; gray cloth, silver-foil titles.",
  "https://www.abebooks.com/9780962371240/Tender-Loving-Rage-Alfred-Bester-0962371246/plp");
 setPoints("Virtual Unrealities: The Short Fiction of Alfred Bester","original-candidate",
  "“A Vintage Books Original, November 1997” and “First Edition,” number line 10–1; $14.00. Later SFBC hardcover (1998) has no jacket price and bears the SFBC number on the back jacket.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?53392");
 setPoints("Psychoshop","original-candidate",
  "Trade-paperback original, $12.00, Evan Gaffney cover.",
  "https://www.isfdb.org/cgi-bin/title.cgi?19790");
 setPoints("Redemolished","original-candidate",
  "“First ibooks printing December 2000,” number line 10–1; $14.95, Simon Danaher cover. Later same-ISBN state has Howard Chaykin cover at $29.95 — not the first state.",
  "https://www.isfdb.org/cgi-bin/pl.cgi?27664");
}

// First-printing points rollout (all authors; Bester pilot above is the reference).
// points: traced identification facts only; pointsSource retraces them.
{
 const author="Arthur Hailey";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("Flight into Danger","original-candidate","11s 6d jacket price; blue cloth, gilt spine, 162 pp., simultaneous Canadian Ryerson edition, US retitled Runway Zero-Eight (Doubleday, 1959). Souvenir reprints retain 1958 copyright date — a Wheels (1971) mention on rear jacket marks a later reprint.","https://archive.org/download/B-001-001-766/1958-1-%2520-%25200821.pdf");
 setPoints("The Final Diagnosis","original-candidate","Price untraced in sources checked; “First Edition” stated, grey cloth, 319 pp. Book-club issue same year in green boards quarter-bound in red, unpriced jacket — check blind stamp/gutter code.","https://www.abebooks.com/book-search/title/final-diagnosis/author/arthur-hailey/first-edition/");
 setPoints("In High Places","original-candidate","Price untraced in sources checked; Doubleday first, 415 pp., jacket bills “Author of The Final Diagnosis” with no Hotel/Airport banner. Doubleday gutter code near last pages corroborates printing; book-club copies have unpriced jacket, blind stamp on rear board, smaller/thinner boards.","https://www.mainstreetfinebooks.com/pages/books/51438/arthur-hailey/in-high-places");
 setPoints("Hotel","original-candidate","$5.95 jacket price; “First Edition” stated, January 1965, 346 pp. Literary Guild (Feb 1965) and Doubleday One Dollar Book Club (Mar 1965) issues follow within weeks — unpriced jacket/blind stamp is the tell; 11 Doubleday printings by Mar 1966.","https://worksdays.normanmailer.us/works/1965-an-american-dream-reception");
 setPoints("Airport","original-candidate","$5.95 on front flap (letter A above price on traced copy); “First Edition” stated, light blue cloth, brown endpapers, gilt spine, 440 pp., runway aerial-photo jacket, “author of ‘Hotel’.” Book-club copies share art, unpriced.","http://www.fedpo.com/BookDetail.php?bk=324");
 setPoints("Wheels","original-candidate","$7.95 publisher's edition price; “First Edition” stated, tan cloth, 374 pp. Literary Guild/book-club copies same year, unpriced jacket; gutter code corroborates printing.","https://archive.org/stream/time-1971-11-15/Time%201971-10-25_djvu.txt");
 setPoints("The Moneychangers","original-candidate","$7.95 jacket price; “First Edition” stated. Book-club edition 436 pp. with unpriced jacket is the common trap; Reader's Digest Condensed version 1976 is abridged.","https://gahistoricnewspapers.galileo.usg.edu/lccn/sn83009936/1975-11-13/ed-1/seq-13.pdf");
 setPoints("Overload","original-candidate","$10.95 jacket price; “First Edition” stated, 402 pp. Book-club copies unpriced with blind stamp; gutter code dates the printing.","https://reason.com/1979/07/01/overload/");
 setPoints("Strong Medicine","original-candidate","$16.95 list price; “First Edition” stated, red boards, black cloth spine, gilt lettering, 448 pp., ISBN 0385180144. Book-club copies unpriced.","https://www.thriftbooks.com/w/strong-medicine_arthur-hailey/770892/?resultid=b417c131-10a7-4528-8a99-f35dfa45989f");
 setPoints("The Evening News","original-candidate","$21.95 jacket price; Doubleday first, ISBN 0385237081, full number line expected — lowest number is printing. Book-club copies unpriced, no barcode price.","https://hawes.com/1990/1990-06-10.pdf");
 setPoints("Detective","original-candidate","$24.00 list price (Booklist; Publishers Weekly lists $30 — check flap); Crown first, July 1997, 400 pp., ISBN 0517700255, number line to 1. Hailey's last novel.","https://www.booklistonline.com/Detective-Arthur-Hailey/pid=1016117");
 setPoints("Overload","first-paperback","Price untraced in sources checked; Bantam first paperback, January 1980, ISBN 0553130285, 500 pp. Later Bantam reissues carry new ISBNs/prices — printing line on copyright page decides.","https://www.abebooks.com/9780553130285/plp");
 setPoints("Flight into Danger","first-paperback","2/6 cover price; Corgi SN777, cover by John Richards, first paperback 1960. Pan 1967 reissue is later, different art.","https://www.biblio.com/book/flight-danger-john-castle-arthur-hailey/d/1583577334");
 setPoints("The Final Diagnosis","first-paperback","60¢ cover price; Bantam H2152, first paperback November 1960, 310 pp., no “author of Hotel” banner (predates Hotel). Later Bantam printings add Hotel/Airport banners and higher prices; UK Corgi as The Young Doctors, 1962.","https://poshmark.com/listing/Lot-of-10-Vintage-1950s-1960s-Paperback-Books-Signet-Bantam-Spillane-Mailer-Pulp-6b275e0ff61f8110db9e6e8c");
 setPoints("In High Places","first-paperback","Price untraced in sources checked; Bantam first paperback 1962, 376 pp., “Author of The Final Diagnosis” only. Post-1968 reprints (e.g. X2653, $1.75, 1976) bill Airport/Wheels/Moneychangers — not firsts.","https://openlibrary.org/books/OL24210699M/In_high_places");
 setPoints("Hotel","first-paperback","95¢; Bantam N3180, first paperback July 1966, white cover with burning-hotel art, Author of The Final Diagnosis banner, printing history lists Doubleday Jan 1965 first. N3180 is the 1966 first paperback, not a 1967 film tie-in — no film billing on the cover.","https://openlibrary.org/books/OL24209847M/Hotel");
 setPoints("Airport","first-paperback","$1.50 cover price; Bantam T3982, first paperback 1969. Later Bantam printings renumber/reprice and add film banners.","https://www.abebooks.co.uk/first-edition/Airport-Hailey-Arthur-Bantam-Books-Canada/32526371776/bd");
 setPoints("Wheels","first-paperback","Price untraced in sources checked; Bantam first paperback 1973, 501 pp. Eleventh printing by 1978 — check stated printing, not just 1971 copyright.","https://openlibrary.org/search?q=Wheels+Arthur+Hailey+Bantam+1973");
 setPoints("The Moneychangers","first-paperback","$1.95; Bantam Y2300, first paperback January 1976, ISBN 0553023004, #1 bestseller banner naming Hotel, Airport and Wheels. Later reissues under new ISBNs (e.g. 0553144634); printing line decides.","https://www.abebooks.com/9780553023008/plp");
 setPoints("Strong Medicine","first-paperback","Price untraced in sources checked; Pan first paperback (UK), November 1985, ISBN 0330288792. First US paperback is Dell, January 1986, ISBN 0440183669 — do not confuse.","https://www.abebooks.com/9780330288792/plp");
 setPoints("The Evening News","first-paperback","Price untraced in sources checked; Dell first paperback, March 1991, ISBN 0440208513, number line to 1. Later Berkley reissues are reprints.","https://www.abebooks.com/9780440208512/plp");
 setPoints("Detective","first-paperback","Price untraced in sources checked; Berkley first paperback, August 1998, ISBN 0425163865, 595 pp., number line to 1.","https://www.abebooks.com/9780425163864/plp");
}
{
 const author="Arthur Herzog III";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("The Swarm","original-candidate","$6.95 jacket price; Simon & Schuster first, 25 Mar 1974, 256 pp., Paul Bacon jacket, ISBN 0671217097. Book-club copies unpriced.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?123+30323");
 setPoints("Earthsound","original-candidate","$7.95 jacket price; Simon & Schuster first, 1975, 249 pp., ISBN 0671219936.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?123+30323");
 setPoints("Heat","original-candidate","$7.95 jacket price; Simon & Schuster first, 1977, 251 pp., ISBN 0671225324. 1989 Tudor paperback is revised text, not this edition.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?123+30323");
 setPoints("Orca","original-candidate","$1.95 cover price; Pocket Books paperback original/movie novelization, May 1977, ISBN 067181138X, 265 pp., “Soon to be a major movie! Dino De Laurentiis presents” banner is original. No hardcover first.","https://www.thriftbooks.com/w/orca_arthur-herzog-iii/805312/?shownrecid=138789bb-9953-48fb-a536-e468a69999a7");
 setPoints("IQ 83","original-candidate","$8.95 jacket price; Simon & Schuster first, July 1978, 287 pp., Barry Littmann jacket, ISBN 0671229060.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?123+30323");
 setPoints("Make Us Happy","original-candidate","$8.95 on front flap, unclipped; “First edition” stated on copyright page, cloth-backed boards, vii+247 pp., Lynda West jacket, ISBN 0690014600. Remainder slash on bottom edge seen on some copies.","https://www.abebooks.com/9780690014600/Happy-HERZOG-Arthur-0690014600/plp");
 setPoints("Glad to Be Here","original-candidate","$9.95 jacket price; Thomas Y. Crowell first, November 1979, 251 pp., Lynda West jacket, ISBN 0690018185.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?394+30323");
 setPoints("Aries Rising","original-candidate","$12.95 jacket price; Richard Marek first, October 1980, 314 pp., Kimmerle Milnazik jacket, ISBN 0399900888, first printing stated on traced copies.","https://www.isfdb.org/cgi-bin/publisheryear.cgi?24836+1980");
 setPoints("The Craving","original-candidate","$3.25 cover price; Dell paperback original, November 1982, 319 pp., ISBN 0440110149. No hardcover first; iUniverse reissue 2003 is a reprint.","https://www.isfdb.org/cgi-bin/publisheryear.cgi?34+1982");
 setPoints("The Village Buyers","original-candidate","$16.95 list price; iUniverse trade paperback original, ISBN 9780595295012 — no mass-market edition exists, print-on-demand so no true first-printing points beyond stated edition/ISBN.","https://www.iuniverse.com/en/bookstore/bookdetails/110601-The-Village-Buyers");
 setPoints("Icetopia","original-candidate","$15.95 list price; iUniverse trade paperback original, ISBN 9780595309535 — no mass-market edition exists, print-on-demand so no true first-printing points beyond stated edition/ISBN.","https://www.iuniverse.com/en/bookstore/bookdetails/125682-icetopia");
 setPoints("Imortalon","original-candidate","$14.95 list price; iUniverse trade paperback original, ISBN 9780595297627 — no mass-market edition exists, print-on-demand so no true first-printing points beyond stated edition/ISBN.","https://www.iuniverse.com/en/bookstore/bookdetails/125680-imortalon");
 setPoints("Polar Swap","original-candidate","$13.95 list price; iUniverse trade paperback original, ISBN 9781440108280 — no mass-market edition exists, print-on-demand so no true first-printing points beyond stated edition/ISBN.","https://www.thriftbooks.com/w/polar-swap_arthur-herzog-iii/9565547/");
 setPoints("The Swarm","first-paperback","$1.95 cover price; “First Printing, March, 1975” stated, Signet 451-J6351, 275 pp. Avoid 1978 movie tie-in (ISBN 0451080793, $2.25, 221/271 pp.).","https://www.isfdb.org/cgi-bin/pl.cgi?405868+f");
 setPoints("Earthsound","first-paperback","$1.75 cover price; Signet first paperback, December 1976, ISBN 0451072553, 178 pp.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?9+30323");
 setPoints("Heat","first-paperback","$1.95 cover price; Signet first paperback, August 1978, ISBN 0451081153, 208 pp. 1989 Tudor edition is revised text.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?9+30323");
 setPoints("IQ 83","first-paperback","$2.50 cover price; Berkley first paperback, March 1980, ISBN 0425044335, 296 pp., copyright page: “Simon and Schuster edition published 1978 / Berkley edition March 1980.”","https://www.isfdb.org/cgi-bin/pl.cgi?294367+c");
 setPoints("The Town That Moved to Mexico","original-candidate","$13.95 list price; iUniverse trade paperback original, ISBN 9780595309542 — no mass-market edition exists, print-on-demand so no true first-printing points beyond stated edition/ISBN.","https://www.iuniverse.com/en/bookstore/bookdetails/110603-The-Town-that-Moved-to-Mexico");
 setPoints("L*S*I*T*T","original-candidate","Price untraced in sources checked; Arbor House first edition, 1983, 301 pp., ISBN 0877954704. Paperback retitled Takeover (Berkley, 1987).","https://sf-encyclopedia.com/entry/herzog_arthur");
 setPoints("Make Us Happy","first-paperback","Price untraced in sources checked; iUniverse trade paperback, 2003, ISBN 9780595268627 — first paperback, no vintage US mass-market edition exists; print-on-demand, ISBN is the identifier.","https://sf-encyclopedia.com/entry/herzog_arthur");
 setPoints("Glad to Be Here","first-paperback","Price untraced in sources checked; iUniverse trade paperback, 2003, ISBN 9780595268733 — first paperback, no vintage US mass-market edition exists; print-on-demand, ISBN is the identifier.","https://sf-encyclopedia.com/entry/herzog_arthur");
 setPoints("Aries Rising","first-paperback","Price untraced in sources checked; Pan first paperback (UK), 1982, ISBN 0330267817, Josh Kirby cover. US iUniverse trade (2003, $17.95) is a later reprint.","https://sf-encyclopedia.com/entry/herzog_arthur");
 setPoints("L*S*I*T*T","first-paperback","Price untraced in sources checked; Berkley first paperback, 1987, ISBN 0425105032, retitled Takeover from L*S*I*T*T — title change is the tell.","https://sf-encyclopedia.com/entry/herzog_arthur");
 setPoints("Body Parts","original-candidate","$14.95 list price; iUniverse trade paperback original, ISBN 0595345352 — no mass-market edition exists, print-on-demand so no true first-printing points beyond stated edition/ISBN. A 2000 date in some listings is unverified.","https://bulkbooks.com/authors/Arthur%20Herzog");
 setPoints("The Third State","original-candidate","$12.95 list price; iUniverse trade paperback original, ISBN 0595372279 — no mass-market edition exists, print-on-demand so no true first-printing points beyond stated edition/ISBN. Herzog's sixteenth novel.","https://bulkbooks.com/authors/Arthur%20Herzog");
 setPoints("Beyond Sci-Fi","original-candidate","$13.95 list price; iUniverse trade paperback original, ISBN 0595456081 — no mass-market edition exists, print-on-demand so no true first-printing points beyond stated edition/ISBN.","https://bulkbooks.com/authors/Arthur%20Herzog");
 setPoints("The Edge of Reality","original-candidate","$14.95 list price; CreateSpace trade paperback, December 2014, ISBN 9781505647167 — posthumous collection, no mass-market edition; print-on-demand, ISBN is the identifier.","https://www.thriftbooks.com/w/the-edge-of-reality_arthur-herzog/40018779/");
}
{
 const author="Frank Herbert";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("The Dragon in the Sea","original-candidate","$2.95 jacket; “First Edition” stated on copyright page; black cloth-textured boards, spine stamped green, Mel Hunter jacket, 192 pp. SFBC issue is also 192 pp. at $1.15; later issued as 21st Century Sub and Under Pressure.","https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/");
 setPoints("Dune","original-candidate","$5.95 first-state jacket; “First Edition” stated, blue boards with white lettering, no ISBN, LCCN 65-22547, John Schoenherr jacket. First-state rear flap carries four lines of Chilton Books/division information; beware the common book-club issue.","https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/");
 setPoints("Destination: Void","original-candidate","50¢; “June, 1966” on copyright page; Berkley Medallion F1249, Richard Powers cover, 190 pp. The 1978 Berkley ($1.95, Paul Alexander cover, 276 pp.) is the revised text.","https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/");
 setPoints("The Eyes of Heisenberg","original-candidate","50¢; “November, 1966” on copyright page; Berkley Medallion F1283, 158 pp. Later Berkley S1865 (1970) is 75¢.","https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/");
 setPoints("The Green Brain","original-candidate","40¢; no printing statement on copyright page; Ace F-379, Gerald McConnell cover, 160 pp.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("The Heaven Makers","original-candidate","60¢; “First Avon Printing, November, 1968”; Avon Original 5379, John Schoenherr cover. The 1977 Ballantine ($1.50) is the revised text.","https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/");
 setPoints("The Santaroga Barrier","original-candidate","75¢; “October, 1968” on copyright page; Berkley Medallion S1615, Paul Lehr cover, 255 pp.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("Dune Messiah","original-candidate","$4.95 jacket, flap code 6910; no printing statement; Jack Gaughan jacket, brown/tan boards, 256 pp. SFBC copies (some red-board, jacket marked “Book Club Edition”) are the usual confusion.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+30");
 setPoints("The Worlds of Frank Herbert","original-candidate","6/- (30p); “First NEL paperback edition December 1970”; NEL Science Fiction 2814, ISBN 0-450-00640-9, 142 pp. Ace 1971 US paperback (75¢) is expanded, adding “By the Book.”","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("Whipping Star","original-candidate","$4.95 jacket; no printing statement; John Schoenherr jacket, 186 pp.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+30");
 setPoints("The God Makers","original-candidate","$5.95 jacket; no printing statement; Vincent Di Fate jacket, ISBN 0-399-11006-2, 190 pp.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+30");
 setPoints("Soul Catcher","original-candidate","$6.95 jacket; no printing statement; 250 pp.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+30");
 setPoints("The Book of Frank Herbert","original-candidate","95¢; “First printing, January 1973” on copyright page; DAW SF Books No. 39, UQ 1039, Jack Gaughan cover. The 1981 Berkley paperback is expanded.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("Hellstrom's Hive","original-candidate","$1.69 SFBC price; Nelson Doubleday/SFBC catalog 5956, no printing statement, first-printing gutter code 42P at base of p. 277; David K. Stone jacket, ochre/clay boards with green spine lettering, 278 pp. Later gutter codes include 12Q.","https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/");
 setPoints("The Best of Frank Herbert","original-candidate","£4.40 (some copies unpriced, with publisher’s price sticker); “First published in Great Britain in 1975”; ISBN 0-283-98173-3, David Hardy jacket, edited by Angus Wells, 302 pp. Sphere split it into two paperbacks in 1976.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("Children of Dune","original-candidate","$8.95 jacket, flap code 7604, SBN 399-11697-4; no printing statement; Vincent Di Fate jacket, ISBN 0-399-11697-4, 444 pp. SFBC issue is 410 pp.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+30");
 setPoints("The Dosadi Experiment","original-candidate","$8.95 jacket; no printing statement; Paul Alexander jacket, ISBN 0-399-12022-X, black cloth with gilt spine lettering, 336 pp.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+30");
 setPoints("The Jesus Incident","original-candidate","$10.95 jacket, flap code 7905; Paul Alexander jacket, ISBN 0-399-12268-0, black cloth with silver spine lettering, 405 pp.; with Bill Ransom.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+30");
 setPoints("Direct Descent","original-candidate","$1.95; October 1981 mass-market edition, ISBN 0-441-14903-0, illustrations by Garcia, 186 pp. The 1980 Ace illustrated paperback is trade format, not this issue.","https://www.abebooks.com/book-search/isbn/0441149030/");
 setPoints("The Priests of Psi","original-candidate","£5.50 jacket; printing not stated, no number line; Gollancz SF Series 4, ISBN 0-575-02778-9, red cloth, 204 pp. (full title adds “and Other Stories”). Readers Union/UK SFBC issue followed November 1980, catalog 1173.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("God Emperor of Dune","original-candidate","$12.95 trade jacket, flap code 8105; no impression statement; Brad Holland jacket, ISBN 0-399-12593-0, dark grey boards/black spine, 411 pp. Simultaneous signed limited edition (750 copies, $50, slipcase, no jacket) is not the trade issue.","https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/");
 setPoints("The White Plague","original-candidate","$14.95 jacket; Abe Echevarria jacket, ISBN 0-399-12721-6, 445 pp. A $50 limited issue exists under ISBN 0-399-78722-4.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+30");
 setPoints("The Lazarus Effect","original-candidate","$15.95 jacket, flap code 8306; no other printings stated; Abe Echevarria jacket, ISBN 0-399-12815-8, green cloth, 381 pp.; with Bill Ransom.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+30");
 setPoints("Heretics of Dune","original-candidate","£8.95 jacket; March 1984 Gollancz true first, ISBN 0-575-03423-8, Jim Burns jacket, orange/red cloth with gilt spine titles, 384 pp. Putnam US edition followed in April at $16.95 (Abe Echevarria jacket, 480 pp.).","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("Chapterhouse: Dune","original-candidate","£8.95 jacket; March 1985 Gollancz true first, titled Chapter House Dune, ISBN 0-575-03576-5, Peter Goodfellow jacket, maroon cloth with gilt spine, 379 pp. Putnam US edition followed in April at $17.95 (John Schoenherr jacket, full number line 1–10, flap code 8504, 464 pp.).","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("Eye","original-candidate","$3.95; November 1987 mass-market edition, ISBN 0-441-22374-5, Jim Burns cover, 328 pp. The 1985 Berkley illustrated paperback ($7.95) is trade format, not this issue.","https://www.abebooks.com/book-search/isbn/0441223745/");
 setPoints("Man of Two Worlds","original-candidate","$18.95 jacket; John Schoenherr jacket, ISBN 0-399-13132-9, 429 pp.; with Brian Herbert. Simultaneous Gollancz edition (May 1986) is £9.95, Fred Gambino jacket, 317 pp.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+30");
 setPoints("The Ascension Factor","original-candidate","$18.95 jacket; ISBN 0-399-13224-4, 381 pp.; with Bill Ransom. Gollancz edition followed October 1988 at £12.95, Terry Oakes jacket.","https://isfdb.org/cgi-bin/pl.cgi?35371");
 setPoints("High-Opp","original-candidate","$14.99; WordFire trade paperback, 5 April 2012, ISBN 978-1-61475-038-3, 214 pp. No mass-market edition; trade paperback shown.","https://www.isfdb.org/cgi-bin/publisheryear.cgi?44161+2012");
 setPoints("A Game of Authors","original-candidate","$14.99; WordFire trade paperback, October 2013, ISBN 978-1-61475-076-5. No mass-market edition; trade paperback shown.","https://www.isfdb.org/cgi-bin/publisheryear.cgi?44161+2013");
 setPoints("Angel's Fall","original-candidate","$15.99; WordFire trade paperback, April 2013, ISBN 978-1-61475-058-1, 296 pp. (ISFDB titles it Angels’ Fall.) No mass-market edition; trade paperback shown.","https://www.isfdb.org/cgi-bin/publisheryear.cgi?44161+2013");
 setPoints("A Thorn in the Bush","original-candidate","$12.99; WordFire trade paperback, December 2014, ISBN 978-1-61475-283-7, 144 pp. No mass-market edition; trade paperback shown.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("The Collected Stories of Frank Herbert","original-candidate","$29.99 jacket; “First Edition: November 2014” with full number line; ISBN 978-0-7653-3696-5, 700 pp. SFBC issue is $18.99.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("Unpublished Stories","original-candidate","$16.99; WordFire trade paperback, May 2016, ISBN 978-1-61475-408-4. No mass-market edition; trade paperback shown.","https://www.isfdb.org/cgi-bin/publisheryear.cgi?44161+2016");
 setPoints("The Dragon in the Sea","first-paperback","35¢; no printing statement; Avon T-146, issued as 21st Century Sub, Art Sussman cover.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("Dune","first-paperback","95¢; Ace N-3, John Schoenherr cover, 544 pp.; later Ace issues renumbered (17620, 17260) at the same 95¢. Berkley’s own Dune line began September 1975: T2706, $1.95, Vincent Di Fate cover, rising to $2.50 by the early 1980s printings.","https://isfdb.org/cgi-bin/title.cgi?2036=");
 setPoints("The Eyes of Heisenberg","first-hardcover","Price not traced; “First published in hardcover. 1975” on copyright page; New English Library, ISBN 0-450-02361-3, Ian Miller artwork (same art as the 1976 NEL paperback). First hardcover edition.","https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/");
 setPoints("The Santaroga Barrier","first-hardcover","Price not traced; “First Published in Great Britain in 1970” on copyright page; Rapp & Whiting, ISBN 0-85391-159-2, blue cloth with silver spine lettering, 255 pp. First hardcover edition.","https://www.nocloo.com/frank-herbert-first-edition-books-identification-points/");
 setPoints("Dune Messiah","first-paperback","95¢; “Berkley Medallion Edition, June, 1970”; catalog N1847, ISBN 0-425-01847-4, Jack Gaughan cover, 256 pp. Same catalog number and price persisted through several early reprints, so the June 1970 date statement is the tell.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?245+30");
 setPoints("Whipping Star","first-paperback","75¢; November 1970; Berkley S1909, ISBN 0-425-01909-8, Richard Powers cover, 176 pp., pre-revision text. The 1977 Berkley is revised.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?245+30");
 setPoints("The God Makers","first-paperback","95¢; “Berkley Medallion Edition, MAY, 1973,” retitled The Godmakers; ISBN 0-425-02344-3, Vincent Di Fate cover, 221 pp. Later Berkley issue is $1.25 (1975) under a new ISBN.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?245+30");
 setPoints("Soul Catcher","first-paperback","$1.25; December 1973; Bantam Q7616, Fred Pfeiffer cover, 216 pp. (ISBN 0-553-11516-2 belongs to a later 1977 Bantam issue at $1.50, not this first paperback.)","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+30");
 setPoints("Hellstrom's Hive","first-paperback","$1.50; March 1974; Bantam T8276, R. Shore cover, 312 pp. Many same-number, same-price reprints followed through 1975, so the March 1974 date is the tell.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+30");
 setPoints("Children of Dune","first-paperback","$1.95; February 1977; Berkley Medallion, ISBN 0-425-03310-4, Vincent Di Fate cover, 408 pp. Later Berkley price states include $2.25 and $2.50.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?245+30");
 setPoints("The Dosadi Experiment","first-paperback","$2.25; “Berkley Edition, OCTOBER, 1978”; ISBN 0-425-03834-3, Paul Alexander cover, printing not stated and no number line. Same price persisted into an undated third printing.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?245+30");
 setPoints("God Emperor of Dune","first-paperback","$3.95; May 1983, ISBN 0-425-06233-3, Vincent Di Fate cover, 423 pp. First domestic US mass market; Berkley international (1981) and trade-paperback (1982) issues precede it.","https://www.abebooks.com/book-search/isbn/9780425062333/");
 setPoints("The White Plague","first-paperback","$3.95; December 1983 domestic issue, ISBN 0-425-06555-3, John Berkey cover, 501 pp. Earlier March 1983 Berkley international edition is $3.50 (ISBN 0-425-06004-7, Abe Echevarria cover); Canadian issue $4.50.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?245+30");
 setPoints("Heretics of Dune","first-paperback","$4.50; April 1986, ISBN 0-425-08732-8, John Schoenherr cover, 471 pp. First US mass market; the Berkley trade paperback (1985) is not this issue.","https://isfdb.org/cgi-bin/title.cgi?1790");
 setPoints("Songs of Muad'Dib","original-candidate","$8.95; “Ace trade paperback edition: May 1992,” first printing with full number line 10–1; ISBN 0-441-77427-X, Frederic Marvin cover, edited by Brian Herbert. No mass-market edition; trade paperback shown.","https://isfdb.org/cgi-bin/pl.cgi?31232+c");
 setPoints("The Jesus Incident","first-paperback","$2.50; April 1980; Berkley, ISBN 0-425-04504-8, Paul Alexander cover, 416 pp.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?245+30");
 setPoints("The Priests of Psi","first-paperback","£1.35; May 1981; Orbit/Futura, ISBN 0-7088-8078-9, Tim White cover, 204 pp. Same ISBN was £2.25 by 1984; no US paperback traced.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("The Lazarus Effect","first-paperback","$3.50; August 1984; Berkley, ISBN 0-425-07129-4, 393 pp.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?245+30");
 setPoints("Chapterhouse: Dune","first-paperback","£2.95; March 1986; New English Library, ISBN 0-450-05886-7, 476 pp.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("Man of Two Worlds","first-paperback","$3.95; October 1987; Ace, ISBN 0-441-51857-5, John Schoenherr cover, 426 pp. Later same-ISBN issue is $4.50.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("The Ascension Factor","first-paperback","$4.50; “Ace edition / February 1989”; ISBN 0-441-03127-7, Ron Miller cover, 359 pp. Canadian-priced issue is C$5.95.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("The Collected Stories of Frank Herbert","first-paperback","$22.99; Tor trade paperback, 8 November 2016, ISBN 978-0-7653-3697-2, 704 pp. No mass-market edition; trade paperback shown.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("Eye","first-hardcover","£9.95 jacket; September 1986 Gollancz trade hardcover, ISBN 0-575-03906-X, Jim Burns jacket, 328 pp. Note: a Berkley/SFBC hardcover (June 1986, $8.98, catalog 01819) precedes it.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("The Green Brain","first-hardcover","$13.95; March 1981 Gregg Press library edition, ISBN 0-8398-2667-2, stated “First Printing,” xiii + 160 pp., plain boards, no jacket as issued.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?532+30");
 setPoints("The Worlds of Frank Herbert","first-hardcover","$13.50; August 1980 Gregg Press library edition, ISBN 0-8398-2649-4, xi + 247 pp., cloth, no dust jacket as issued; text offset from the 1977 Berkley edition with a new introduction by William M. Schuyler Jr.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?532+30");
 setPoints("Destination: Void","first-hardcover","Price not traced; 1981 Gregg Press library hardcover, ISBN 0-8398-2550-1, plain boards, no jacket as issued (Gregg Press format).","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?532+30");
 setPoints("The Book of Frank Herbert","first-hardcover","Price not traced; January 1997 Amereon House library hardcover, ISBN 0-8488-2101-7.","https://sf-encyclopedia.com/entry/herbert_frank");
 setPoints("The Best of Frank Herbert","first-paperback","55p each; no complete single-volume paperback was issued — Sphere split it in January 1976 into The Best of Frank Herbert: 1952–1964 (ISBN 0-7221-4523-3, 155 pp.) and The Best of Frank Herbert 1965–1970 (ISBN 0-7221-4528-4, 170 pp.). Neither volume alone is a complete reprint.","https://sf-encyclopedia.com/entry/herbert_frank");
}
{
 const author="Hank Searls";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("Never Kill a Cop","original-candidate","25¢; Pocket Books 1256, first printing of the paperback original, as by Lee Costigan, Darrel Greene cover. Searls's first book; remainder-marked copies circulate.","https://www.abebooks.com/servlet/BookDetailsPL?bi=30301445165&cm_sp=collections-_-4uJsaJ8MNP9wMrHnKpoNcf_item_1_4-_-bdp");
 setPoints("The Big X","original-candidate","$3.50; Harper & Brothers first edition (June 10, 1959), 241 pp., Ben Feder jacket, red-over-gray cloth with black spine titles. UK Heinemann same year at 15/- is not the US first.","https://www.isfdb.org/cgi-bin/title.cgi?12184+2");
 setPoints("The Crowded Sky","original-candidate","Cover price untraced; Harper & Brothers first edition (March 23, 1960), 274 pp., green-and-black cloth, Literary Guild selection for April. Book-club issue is shorter at 256 pp. — page count separates it.","https://www.hardtofind.co.nz/book/8302hs11/The-Crowded-Sky");
 setPoints("The Astronaut","original-candidate","35¢; Pocket Books 6093, August 1962, 149 pp., paperback original. The 1960 date in some references is an error.","https://sf-encyclopedia.com/gallery.php?id=Searls-Astronaut.jpg");
 setPoints("The New Breed","original-candidate","35¢; Fawcett Gold Medal s1186, first printing, as by Lee Costigan, billed “An Original Gold Medal Novel” with a rear-cover cast photo. TV tie-in to Searls's own ABC series, not a reprint.","https://www.readinkbooks.com/products/binding/Softcover/~/product_author_asc?page=7");
 setPoints("The Hard Sell","original-candidate","75¢; Midwood-Tower 44-429 (1964), as by Lee Costigan, paperback original. Scarce and often catalogued simply as Tower Books.","https://www.abebooks.co.uk/book-search/author/costigan-lee/");
 setPoints("The Pilgrim Project","original-candidate","$4.95; McGraw-Hill first edition (May 25, 1964), 274 pp., William Steinel jacket; a July 1964 impression shares price and jacket. November book-club issue is 221 pp. at $1.00 in blue leatherette, top edge stained purple.","https://www.isfdb.org/cgi-bin/title.cgi?20221");
 setPoints("The Penetrators","original-candidate","$4.95; G. P. Putnam's Sons first edition (1965), 314 pp., as by Anthony Gray, blue boards; jacket artist and a verified jacket image remain untraced. Dell paperback followed August 1966.","https://isfdb.org/cgi-bin/title.cgi?20224");
 setPoints("The Hero Ship","original-candidate","Cover price untraced; World Publishing first edition (1969), 304 pp., black quarter-cloth with blue boards under a pictorial jacket. Later impressions state their printing (a third is recorded), so check the copyright page.","https://www.abebooks.com/first-edition/Hero-Ship-Hank-Searls-World-Publishing/31608599281/bd");
 setPoints("Pentagon","original-candidate","Cover price untraced; Bernard Geis Associates, stated first edition (1971), jacket not price-clipped on recorded copies. Novelization-adjacent: based on a screenplay by Howard Sackler and Dorothy Tristan.","https://www.abebooks.com/signed-first-edition/Pentagon-Hank-Searls-First-Edition-Signed/30592390386/bd");
 setPoints("Overboard","original-candidate","$8.95 on the jacket flap; W. W. Norton first edition/first printing (March 28, 1977), ISBN 0393083640, 283 pp. A same-year book-club hardcover circulates — the flap price is the trade tell; 1978 dates are the Pocket paperback.","https://www.abebooks.com/9780393083644/OVERBOARD-SEARLS-HANK-0393083640/plp");
 setPoints("Jaws 2","original-candidate","$2.25; Bantam 11708-4 (ISBN 0553117084), April 1978 movie novelization, 293 pp., copyright page listing no other printings. Later printings keep the ISBN and price but state the printing (a fifth is recorded); the Scholastic school issue has no cover price.","https://www.abebooks.com/first-edition/JAWS-Book-Two-April1978-1st-Canadian/32246257845/bd");
 setPoints("Firewind","original-candidate","Cover price untraced (recorded copies note the original price intact on the flap, amount unrecorded); Doubleday first edition/first printing (1981), ISBN 038517084X, 348 pp.","https://www.abebooks.com/9780385170840/Firewind-Searls-Hank-038517084X/plp");
 setPoints("Sounding","original-candidate","$13.50; Random House/Ballantine first edition (May 1, 1982), ISBN 0394524713, jacket showing a whale's fluke as it sounds. A larger-format Ballantine paperback (0345298667, $3.50) appeared the same year — not the mass market.","https://www.thriftbooks.com/w/sounding_hank-searls/483594/");
 setPoints("Blood Song","original-candidate","Cover price untraced; Villard first edition/first printing (June 20, 1984), ISBN 0394535863, 335 pp. Price-clipped jackets are common in listings, so the printing statement carries the identification.","https://www.bookstellyouwhy.com/pages/books/105138/hank-searls/blood-song-1st-edition-1st-printing");
 setPoints("Jaws: The Revenge","original-candidate","$3.95 U.S. ($5.25 Canada); Berkley 0-425-10546-6, July 1987 movie novelization, 313 pp., first printing by number line. A June 1987 “Special Advance Edition — Not for sale” precedes it; a book-club hardcover also exists.","https://www.isfdb.org/cgi-bin/pl.cgi?287425");
 setPoints("Kataki","original-candidate","$17.95; McGraw-Hill first edition/first printing (September 21, 1987), ISBN 9780070560314, 345 pp.","https://www.publishersweekly.com/978-0-07-056031-4");
 setPoints("The Adventures of Mike Blair","original-candidate","Cover price untraced; Mysterious Press trade paperback original (1988), ISBN 0892969180, 214 pp., a Dime Detective Book collecting pulp stories from 1949–1950. No mass-market edition.","https://www.betweenthecovers.com/searchResults.php?action=browse&category_id=520&p=2");
 setPoints("Altitude Zero","original-candidate","$19.95; W. W. Norton first edition/first printing (June 10, 1991), ISBN 0393029891, 288 pp. Recorded firsts are distinguished from remainder-marked and book-club copies.","https://www.thriftbooks.com/w/altitude-zero_hank-searls/1049604/");
 setPoints("The Complete Cases of Mike Blair","original-candidate","$24.95; Steeger Books trade paperback (November 27, 2020), ISBN 9781618275585, about 290 pp., all seven Blair stories with Searls's own introduction; publisher also lists a $34.95 format. No mass-market edition.","https://steegerbooks.com/shop/the-complete-cases-of-mike-blair-the-dime-detective-library-hank-searls/");
 setPoints("The Big X","first-paperback","50¢; Dell F124, September 1960, “First Dell printing,” 288 pp., William Teason cover, black illustrated wrappers, all edges stained green. Often misdated 1959 from the copyright.","https://isfdb.org/cgi-bin/pl.cgi?333976");
 setPoints("The Crowded Sky","first-paperback","50¢; Dell F-121 (1960), first paperback printing, Tom Miller cover of pilot and flight attendant. Same-year as the Harper hardcover — check the Dell number, not the date.","https://www.biblio.com/booksearch/author/hank-searls/title/the-crowded-sky");
 setPoints("The Pilgrim Project","first-paperback","60¢; Fawcett Crest R798, “First Crest printing, April, 1965” stated, 224 pp., cover uncredited. Cover carries the Like FAIL-SAFE line and a New York Times quote, with no motion-picture billing — Countdown followed in 1968, so this is not a tie-in.","https://isfdb.org/cgi-bin/pl.cgi?210105");
 setPoints("The Hero Ship","first-paperback","Cover price untraced; Signet Q4286, first printing (1970), 238 pp., carrier-under-attack cover. UK Mayflower reprint followed in 1971.","https://www.biblio.com/booksearch/author/searls-hank/title/the-hero-ship");
 setPoints("Pentagon","first-paperback","Cover price untraced; Warner Paperback Library, first printing September 1972 stated, 356 pp., skull-in-a-general's-cap cover with Boston Herald Traveler and Library Journal quotes; no screenplay credit on the front cover (the Sackler/Tristan credit belongs to Jaws 2).","https://www.abebooks.com/servlet/BookDetailsPL?bi=31375047201&searchurl=an%3Dsearls%2Bhank%26sortby%3D17%26tn%3Dpentagon&cm_sp=snippet-_-srp1-_-title5");
 setPoints("Overboard","first-paperback","Cover price untraced; Pocket Books 0671813781, first printing March 1978 stated, 344 pp., blue pictorial cover recorded. Later Berkley reprint (1987) is a different edition.","https://www.abebooks.com/9780671813789/Overboard-Hank-Searls-0671813781/plp?cm_sp=plped-_-5-_-image");
 setPoints("Firewind","first-paperback","Cover price untraced; Berkley 0425053989, August 1982, flames-over-city cover with Santa Barbara fire map inside. UK Sphere paperback is the same year — publisher separates them.","https://www.ThriftBooks.com/w/firewind_hank-searls/1648924/");
 setPoints("Sounding","first-paperback","Cover price untraced; Ballantine 0345325265, September 1985 mass market, 288 pp. in most records. The 1982 Ballantine paperback (0345298667) was larger-format/trade and is not this edition.","https://www.abebooks.com/9780345325266/Sounding-Searls-Hank-0345325265/plp");
 setPoints("Blood Song","first-paperback","Cover price untraced; Ballantine 0345306635, May 1985, first Ballantine edition, mass-market format confirmed in seller/library records despite thin online coverage. Cover artist untraced.","https://openlibrary.org/books/OL15009802M/Blood_song.");
 setPoints("Kataki","first-paperback","Cover price untraced; Berkley 0425112527, first printing October 1988 stated, 340 pp. Frequently misdated 1987 from the copyright year.","https://www.abebooks.com/9780425112526/Kataki-Novel-Revenge-Searls-Hank-0425112527/plp");
 setPoints("The Penetrators","first-paperback","75¢; Dell 6873, August 1966, first paperback printing, 255 pp., Dean Ellis cover, as by Anthony Gray. Some listings misdate it 1965 from the Putnam copyright.","https://isfdb.org/cgi-bin/title.cgi?20224");
 setPoints("Altitude Zero","first-paperback","Cover price untraced; Jove 0515112704 (1993), 291 pp., originally published by Norton in 1991 as the copyright page notes.","https://openlibrary.org/books/OL24512858M/Altitude_zero");
 setPoints("Jaws 2","first-hardcover","No cover price (book-club issue); Nelson Doubleday (1978), ISBN 0553049909, 244 pp., red paper-covered boards with black spine lettering in a white illustrated jacket. Book club only — no trade hardcover was published, so this is the sole hardcover.","https://www.doullbooks.com/products/keyword/sharks");
}
{
 const author="Ingo Swann";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("Bigger than Life","original-candidate","$1.95; Party Books TCP-002 (Olympia Press), 1971, as Defence Eakens, 181 pp., no ISBN, no hardcover. Modern Olympia/Disruptive reprints are 128 pp. and are not the first edition.","https://openlibrary.org/works/OL15667938W/Bigger_than_Life");
 setPoints("Golden Balls","original-candidate","Price not traced; Ophelia Press OPH-261, 1971, as Hero Haubold, 190 pp., no ISBN, no hardcover.","https://www.isfdb.org/cgi-bin/pl.cgi?919218");
 setPoints("Star Fire","original-candidate","$1.95; May 1978 Eleanor Friede/Dell first paperback, ISBN 0-440-18219-0 (Dell 18219), John Berkey cover, 314 pp. Precedes the Sphere UK paperback (October 1978, £1.25).","https://www.isfdb.org/cgi-bin/pl.cgi?276628");
 setPoints("Purple Fables: Quartet","original-candidate","£6.75 RRP; Hampton Roads trade-paperback original, 1994, ISBN 1-57174-009-0, xi + 96 pp., no hardcover. 2018 Swann-Ryder reprint (116 pp., seascape art) is not the first edition. No mass-market edition; trade paperback shown.","https://openlibrary.org/books/OL855788M/Purple_fables_(quartet)");
 setPoints("The Windy Song","original-candidate","£9.99; Swann-Ryder Productions trade paperback, 2020, ISBN 9781949214802, 142 pp., cover art is Swann’s painting Reflection; written 1976, published posthumously. A parallel 2020 paperback (ISBN 9781949214024) shares the cover; no hardcover, no mass-market edition.","https://centerlane-rv.org/books/windy-song");
 setPoints("Master of Harmlessness","original-candidate","£9.99; Swann-Ryder Productions trade-paperback chapbook original, 2021, ISBN 9781949214048, 82 pp.; posthumous first publication, dictated Christmas–New Year 1993 as a Purple Fables companion. ISFDB also lists a parallel trade paperback (ISBN 9781949214338, 81 pp.); no hardcover, no mass-market edition.","https://www.isfdb.org/cgi-bin/title.cgi?2832569");
 setPoints("Star Fire","first-hardcover","Price not traced; Souvenir Press UK hardcover, April 1978, ISBN 0-285-62346-X, John Berkey jacket; page count given as both 314 and 320. First hardcover edition.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?1319+118287");
}
{
 const author="John Saul";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("Suffer the Children","original-candidate","Cover price untraced in ISFDB; Dell 18293, June 1977 first printing (second printing July 1977), 378 pp., paperback original with no US trade hardcover. Dell reused ISBN 044018293X across printings — $2.25 by October 1979, $4.50 in 1990, and the 1992 Shadows-era redesign — so price and banner decide.","https://www.isfdb.org/cgi-bin/title.cgi?15155");
 setPoints("Punish the Sinners","original-candidate","$2.25; Dell 17084, June 1978, 415 pp., paperback original. No US trade hardcover or book-club edition found; the earliest hardcover is Severn House UK, 1984. Later Dell printings keep ISBN 0440170842, so the $2.25 price is the first-printing tell.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?34+1452");
 setPoints("Cry for the Strangers","original-candidate","$2.50; Dell 11869, June 1979, 415 pp., paperback original. No US trade hardcover or book-club edition found; earliest hardcover is Severn House UK, 1984. The 1990s redesigns under later ISBNs carry later author-of banners.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?34+1452");
 setPoints("Comes the Blind Fury","original-candidate","$2.75; Dell 11428, June 1980, 383 pp., cover by John Melo, paperback original with no US trade hardcover. The 1980 Dell book-club hardcover is reset to 278 pp. and is not a trade first.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?34+1452");
 setPoints("When the Wind Blows","original-candidate","$3.50; Dell 19857, September 1981, cover by John Melo, paperback original with no US trade hardcover. The first hardcover form is the 1981 Dell Book Club Edition.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?34+1452");
 setPoints("The God Project","original-candidate","$13.95; Saul's first US trade hardcover, Bantam 1982, 311 pp., jacket by Don Brautigan. A simultaneous book-club edition shares the jacket design, its jacket identifying it as the Book Club Edition; the UK edition was retitled All Fall Down (Corgi, 1983).","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+1452");
 setPoints("Nathaniel","original-candidate","$3.95; Bantam 24172, July 1984, 343 pp., cover by Joseph Cellini, paperback original with no US trade hardcover. First hardcover form is the 1984 Bantam Book Club Edition; the Gregg Press 1985 library hardcover is later.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+1452");
 setPoints("Brainchild","original-candidate","$3.95; Bantam 24975, August 1985, cover by Hiram Richardson, jacket lettering reading “Brain Child,” paperback original with no US trade hardcover. First hardcover form is the 1985 Bantam Book Club Edition, also lettered Brain Child; later Bantam printings were renumbered (e.g. 26552 at $4.50).","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+1452");
 setPoints("Hellfire","original-candidate","$4.50; Bantam 25864, August 1986, 352 pp., jacket lettering reading “Hell Fire,” paperback original with no US trade hardcover. First hardcover form is the 1986 Bantam Book Club Edition, reset to 278 pp.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+1452");
 setPoints("The Unwanted","original-candidate","$4.50; Bantam 26657, August 1987, 339 pp., paperback original with no US trade hardcover. First hardcover form is the 1987 Bantam Book Club Edition, reset to 280 pp.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+1452");
 setPoints("The Unloved","original-candidate","$4.50; Bantam 27261, July 1988, 358 pp., cover by Lisa Falkenstern, US paperback original with no US trade hardcover. First hardcover is Severn House UK, 1989, jacket by Trevor Newman in different art.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+1452");
 setPoints("Creature","original-candidate","$12.95; Bantam, June 1989, 329 pp., first hardcover, first printing so stated; green boards with quarter black cloth, spine stamped in silver, glossy black dust jacket. A same-year book-club issue in the same jacket design is not the trade first.","https://www.abebooks.com/book-search/title/creature-novel/author/john-saul/first-edition/");
 setPoints("Faces of Fear","original-candidate","$26.00; Ballantine, August 2008, first hardcover. Pre-publication art read The Face of Fear, singular; listings dating it 2007 follow ISFDB's wrong date.","https://www.publishersweekly.com/9780345487056");
 setPoints("Second Child","original-candidate","$14.95; Bantam, July 1990, 341 pp., first hardcover, cover by Bob Hickson. The first paperback followed in July 1991 at $5.99 with the same Hickson art.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+1452");
 setPoints("Sleepwalk","original-candidate","$5.95; Bantam 28834, on sale November 1990 with a January 1991 imprint, 449 pp., cover by Tom Hallman, US paperback original with no US trade hardcover. First-printing banner read “Author of Second Child and Creature”; later printings under the same ISBN update the banner (e.g. to Darkness and Shadows).","https://www.penguinrandomhouse.com/books/160950/sleepwalk-by-john-saul/");
 setPoints("Darkness","original-candidate","$17.50; Bantam, July 1991, 341 pp., first hardcover, cover by Tom Hallman. First paperback followed June 1992 at $5.99, also Hallman.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+1452");
 setPoints("Shadows","original-candidate","$19.50; Bantam, July 1992, 390 pp., first hardcover, cover by Tom Hallman, in a 150,000-copy first printing. The jacket art differs completely from the paperback gate art; first paperback June 1993 at $5.99.","https://www.publishersweekly.com/9780553074741");
 setPoints("Guardian","original-candidate","$21.50; Fawcett Columbine, 1993, 390 pp., first hardcover, cover by Danilo Ducak. ISFDB omits this US hardcover and lists the 1994 UK Bantam Press edition (£14.99) first — that is not the first.","https://www.publishersweekly.com/9780449908624");
 setPoints("The Homing","original-candidate","$21.50; Fawcett Columbine, August 1994, 389 pp., first hardcover, cover by Danilo Ducak. First paperback August 1995 at $6.99.","https://www.isfdb.org/cgi-bin/title.cgi?10122");
 setPoints("Black Lightning","original-candidate","$23.00; Fawcett Columbine, August 1995, 392 pp., first hardcover, cover by Danilo Ducek. First paperback July 1996 at $6.99; later reprints under that ISBN use different art.","https://www.isfdb.org/cgi-bin/title.cgi?15166");
 setPoints("The Presence","original-candidate","$25.00; Fawcett Columbine, August 1997, first hardcover. Lists dating it 1998 use the paperback year; that first paperback ($7.99) has the typographic cover, the skull design being a 2001+ redesign.","https://www.isfdb.org/cgi-bin/title.cgi?10121");
 setPoints("The Blackstone Chronicles","original-candidate","$2.99 each for parts 1–5, $3.99 for part 6 (Asylum); six Fawcett Crest mass-market installments cover-dated February–July 1997, part 1 released December 1996: An Eye for an Eye: The Doll (0449227812), Twist of Fate: The Locket (0449227847), Ashes to Ashes: The Dragon's Flame (0449227863), In the Shadow of Evil: The Handkerchief (044922788X), Day of Reckoning: The Stereoscope (0449227898), Asylum (0449227944). These 82–97 pp. chapbooks are the true first paperback form, before any collected edition.","https://locusmag.com/index/t788.htm");
 setPoints("The Right Hand of Evil","original-candidate","$25.00; Ballantine, June 1999, 344 pp., first hardcover, art by Larry Lurin. The December 1999 SFBC issue ($12.50, 314 pp., same Lurin art) is a book-club reprint, not the trade first.","https://www.isfdb.org/cgi-bin/title.cgi?26778");
 setPoints("Nightshade","original-candidate","$25.95; Ballantine, June 2000, 308 pp., first hardcover, art by Phil Heffernan. First paperback June 2001 at $7.99 in the gold-top design; the green gates design is the 2006 $4.99 reprint under a new ISBN.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?19+1452");
 setPoints("The Manhattan Hunt Club","original-candidate","$25.95; Ballantine, August 2001, 313 pp., first hardcover, art by Phil Heffernan. First paperback May 2002 at $7.99; the 2006 $4.99 reprint carries a different ISBN.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?19+1452");
 setPoints("Midnight Voices","original-candidate","$25.95; Ballantine, June 2002, 341 pp., first hardcover, art by Phil Heffernan. First paperback March 2003 at $7.99.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?19+1452");
 setPoints("Black Creek Crossing","original-candidate","$25.95; Ballantine, March 2004, 358 pp., first hardcover, art by Phil Heffernan. Lists dating it 2003 use the copyright year; first paperback May 2005 at $7.99.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?19+1452");
 setPoints("Perfect Nightmare","original-candidate","$25.95; Ballantine, September 2005, 339 pp., first hardcover. ISBN 9780345486042 sometimes listed for it is the ebook, not this edition; first paperback April 2006 at $7.99.","https://www.publishersweekly.com/9780345467317");
 setPoints("In the Dark of the Night","original-candidate","$25.95; Ballantine, July 2006, 324 pp., first hardcover. First paperback July 2007 at $7.99.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?19+1452");
 setPoints("The Devil's Labyrinth","original-candidate","$25.95; Ballantine, July 2007, first hardcover, jacket art credited to Jupiterimages. First paperback July 2008 at $7.99.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?19+1452");
 setPoints("House of Reckoning","original-candidate","$26.00; Ballantine, October 2009, first hardcover and Saul's last novel. Jacket art is identical to the December 2010 first paperback ($7.99), so format and price, not art, separate them.","https://www.publishersweekly.com/9780345514240");
 setPoints("Creature","first-paperback","$4.95; Bantam 28411, June 1990, 377 pp., first paperback. Later printings under this ISBN carry author-of banners for later novels, so the banner dates the printing.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+1452");
 setPoints("The God Project","first-paperback","$3.95; Bantam 23336, May 1983, 340 pp., first paperback, cover by Lisa Falkenstern with silver title lettering. The common blue-lettering copy is the 1986 reprint — silver lettering is the first-paperback point.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+1452");
 setPoints("Faces of Fear","first-paperback","$7.99; Ballantine, July 2009, 401 pp., first paperback, following the August 2008 $26.00 hardcover.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?19+1452");
 setPoints("House of Reckoning","first-paperback","$7.99; Ballantine, December 2010, 354 pp., first paperback, same art as the $26.00 hardcover.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?19+1452");
 setPoints("Second Child","first-paperback","$5.99; Bantam 28730, July 1991, 355 pp., first paperback (rack edition), cover by Bob Hickson as on the hardcover.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+1452");
 setPoints("The Homing","first-paperback","$6.99; Fawcett Crest, August 1995, 423 pp., first paperback. The ISBN was reused for the July 1997 reissue at the same $6.99 (by then the fifth printing), so printing statement, not price or ISBN, decides.","https://www.isfdb.org/cgi-bin/title.cgi?10122");
 setPoints("Black Lightning","first-paperback","$6.99; Fawcett Crest, July 1996, 438 pp., first paperback. Later reprints under this ISBN use different art.","https://www.isfdb.org/cgi-bin/title.cgi?15166");
 setPoints("Nightshade","first-paperback","$7.99; Ballantine, June 2001, 399 pp., first paperback, art by Phil Heffernan in the gold-top design. The green gates design is the 2006 $4.99 reprint under a new ISBN.","https://www.penguinrandomhouse.com/books/160944/nightshade-by-john-saul/");
 setPoints("The Manhattan Hunt Club","first-paperback","$7.99; Ballantine, May 2002, 367 pp., first paperback, art by Phil Heffernan. The 2006 reprint is $4.99 under a different ISBN.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?19+1452");
 setPoints("Midnight Voices","first-paperback","$7.99; Ballantine, March 2003, 375 pp., first paperback, art by Phil Heffernan.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?19+1452");
 setPoints("Perfect Nightmare","first-paperback","$7.99; Ballantine, April 2006, first paperback, following the September 2005 $25.95 hardcover.","https://www.penguinrandomhouse.com/books/160945/perfect-nightmare-by-john-saul/");
 setPoints("Suffer the Children","first-hardcover","Book-club issue, no trade price traced; Dell Book Club Edition hardcover, 1977, ISBN 073940296X, 378 pp., the first hardcover, there being no US trade hardcover. Jacket shown is from a seller photo and matches the BCE design, but its ISBN tie is corroborated by design, not listing text — check the BCE imprint and ISBN on a physical copy.","https://isfdb.org/cgi-bin/ea.cgi?1452");
 setPoints("Punish the Sinners","first-hardcover","Jacket price untraced; Severn House UK hardcover, July 1984, ISBN 0727810111, 332 pp., the earliest hardcover, no US trade hardcover or book-club edition having been found. No cover image traced.","https://www.abebooks.com/9780727810113/Punish-Sinners-John-Saul-0727810111/plp");
 setPoints("Cry for the Strangers","first-hardcover","Jacket price untraced; Severn House UK hardcover, March 1984, ISBN 0727810049, 320 pp., the earliest hardcover, no US trade hardcover or book-club edition having been found. No cover image traced.","https://www.isfdb.org/cgi-bin/title.cgi?15162");
 setPoints("Comes the Blind Fury","first-hardcover","Book-club issue, no trade price traced; Dell Book Club Edition hardcover, 1980, reset to 278 pp. against the paperback's 383. Retail listings calling it a Dell hardcover refer to this BCE; there was no US trade hardcover.","https://archive.org/details/comesblindfury00saulrich");
 setPoints("When the Wind Blows","first-hardcover","Book-club issue, no trade price traced; Dell Book Club Edition hardcover, 1981, jacket traced from a seller photo of this BCE. There was no US trade hardcover; the $3.50 Dell paperback is the true first edition.","https://www.ebay.com/itm/317460725327");
 setPoints("Nathaniel","first-hardcover","Book-club issue, no trade price traced; Bantam Book Club Edition hardcover, 1984, jacket traced from an AbeBooks seller photo. The Gregg Press 1985 library hardcover is not the first hardcover, and there was no US trade hardcover.","https://isfdb.org/cgi-bin/ea.cgi?1452");
 setPoints("Brainchild","first-hardcover","Book-club issue, no trade price traced; Bantam Book Club Edition hardcover, 1985, jacket lettered “Brain Child” as on the $3.95 paperback. There was no US trade hardcover.","https://paperbackpalette.blogspot.com/2021/07/hiram-richardson.html");
 setPoints("Hellfire","first-hardcover","Book-club issue, no trade price traced; Bantam Book Club Edition hardcover, 1986, reset to 278 pp. against the paperback's 352. There was no US trade hardcover.","https://bookshopapocalypse.com/products/hellfire-by-john-saul-bce");
 setPoints("The Unwanted","first-hardcover","Book-club issue, no trade price traced; Bantam Book Club Edition hardcover, 1987, reset to 280 pp. against the paperback's 339, jacket traced from an AbeBooks seller photo. There was no US trade hardcover.","https://www.abebooks.com/servlet/BookDetailsPL?bi=22520868502");
 setPoints("The Unloved","first-hardcover","Jacket price untraced; Severn House UK hardcover, 1989, ISBN 0727817914, 358 pp., first hardcover, jacket by Trevor Newman in different art from the US $4.50 paperback. There was no US trade hardcover.","https://isfdb.org/cgi-bin/ea.cgi?1452");
 setPoints("Sleepwalk","first-hardcover","Jacket price untraced; Inner Circle Books UK hardcover, November 1992, ISBN 1850180946, 464 pp., first hardcover, jacket reusing the US paperback art. Book-club and library bindings are not this trade hardcover, and there was no US trade hardcover.","https://isfdb.org/cgi-bin/ea.cgi?1452");
 setPoints("Darkness","first-paperback","$5.99; Bantam 29726, June 1992, 373 pp., first paperback, cover by Tom Hallman as on the $17.50 hardcover.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+1452");
 setPoints("Shadows","first-paperback","$5.99; Bantam 56027, June 1993, 393 pp., first paperback, cover by Tom Hallman. Its gate art differs completely from the $19.50 hardcover jacket.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+1452");
 setPoints("Guardian","first-paperback","$5.99; Fawcett Crest, July 1994, 370 pp., first paperback, cover by Danilo Ducak. The ISBN was reused for the July 1997 reissue at $6.99 (357 pp., fourteenth printing), so price and pagination separate them.","https://www.isfdb.org/cgi-bin/title.cgi?10123");
 setPoints("The Presence","first-paperback","$7.99; Fawcett Crest, June 1998, 421 pp., first paperback with the typographic cover. The skull design is a 2001+ redesign, not the first paperback.","https://www.isfdb.org/cgi-bin/title.cgi?10121");
 setPoints("The Blackstone Chronicles","first-hardcover","$12.98 club price, no price printed on the jacket; Science Fiction Book Club hardcover, November 1997, ISBN 1568654073, SFBC number 15186 on the back jacket, xii+416 pp., art by Danilo Ducak. First collected hardcover and first single-volume publication, but a book-club edition — no US trade hardcover (first trade hardcover Severn House UK, 1998); first collected paperback Fawcett Columbine trade paperback, 1998, $14.95.","https://locusmag.com/index/t788.htm");
 setPoints("The Right Hand of Evil","first-paperback","$7.99; Ballantine, May 2000, 427 pp., first paperback, art by Larry Lurin, dark embossed-hand cover. The house design is a later redesign.","https://www.penguinrandomhouse.com/books/160958/the-right-hand-of-evil-by-john-saul/");
 setPoints("Black Creek Crossing","first-paperback","$7.99; Ballantine, May 2005, 459 pp., first paperback, art by Phil Heffernan, following the March 2004 $25.95 hardcover.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?19+1452");
 setPoints("In the Dark of the Night","first-paperback","$7.99; Ballantine, July 2007, 390 pp., first paperback, following the July 2006 $25.95 hardcover.","https://www.penguinrandomhouse.com/books/160937/in-the-dark-of-the-night-by-john-saul/");
 setPoints("The Devil's Labyrinth","first-paperback","$7.99; Ballantine, July 2008, first paperback, following the July 2007 $25.95 hardcover.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?19+1452");
 setPoints("The Blackstone Chronicles","first-paperback","$14.95; Fawcett Columbine trade paperback, February 1998, ISBN 044900192X, 527 pp., first collected paperback and first trade edition. The true first paperback form is the six 1997 Fawcett Crest installments at $2.99/$3.99; no mass-market edition exists, so this trade paperback is the collected paperback to seek.","https://www.penguinrandomhouse.com/books/160952/the-blackstone-chronicles-by-john-saul/");
}
{
 const author="Michael Crichton";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("Odds On","original-candidate","60¢; Signet P3068 paperback original as John Lange, no contemporary hardcover. Hard Case Crime (2013) is a reprint; first hardcover is Blackstone, 2023.","https://en.wikipedia.org/wiki/Odds_On");
 setPoints("Scratch One","original-candidate","60¢; Signet P3238 paperback original as John Lange, September 1967, no contemporary hardcover. Bantam Q7884 copies sold as firsts are reprints.","https://en.wikipedia.org/wiki/Scratch_One");
 setPoints("Easy Go","original-candidate","60¢; Signet T3571 paperback original as John Lange, no contemporary hardcover. Retitled The Last Tomb for Bantam Q8076 (1974).","https://en.wikipedia.org/wiki/Easy_Go_(novel)");
 setPoints("A Case of Need","original-candidate","$5.95 jacket; hardcover as Jeffery Hudson, pre-ISBN, preceding the paperback despite listings that reverse the order.","https://en.wikipedia.org/wiki/A_Case_of_Need");
 setPoints("The Andromeda Strain","original-candidate","$5.95; “First Edition” stated on copyright page, Paul Bacon jacket, cream quarter-cloth over black boards, date code at foot of rear flap. Book-club issue lacks flap price and date code and carries a blind rear-board stamp.","https://newmexicoliteracyproject.org/first-edition/author/michael-crichton");
 setPoints("The Terminal Man","original-candidate","$6.95; “First Edition” stated, no number line (Knopf practice of the period), Paul Bacon jacket. Book-club copies lack the printed flap price and carry a blind rear-board stamp.","https://newmexicoliteracyproject.org/first-edition/author/michael-crichton");
 setPoints("The Great Train Robbery","original-candidate","$7.95; stated first edition, Paul Bacon jacket. Later printings drop the statement; book-club copies are unpriced on the flap.","https://www.abebooks.com/9780394494016/plp");
 setPoints("Congo","original-candidate","$10.95; stated first edition, Paul Bacon jacket. The Franklin Library edition, also 1980, is a separate signed limited issue, not the trade first.","https://www.abebooks.com/9780394513922/plp");
 setPoints("Sphere","original-candidate","$17.95; “First Edition” stated on copyright page (number line not yet reliable at Knopf), white/green Paul Bacon jacket with metallic “SPHERE” in a green ring of numbers. Book-club/SFBC issue is 335 pp. against the trade 385 pp. and lacks the flap price.","https://www.isfdb.org/cgi-bin/title.cgi?6353+1");
 setPoints("Jurassic Park","original-candidate","$19.95 (Canada $26.00); “First Trade Edition” stated, Chip Kidd T. rex-skeleton jacket, blue cloth spine over blue paper boards; copyright page notes the separate signed Franklin Library edition. Book-club copies lack the flap price; no movie tie-in text on the first.","https://www.isfdb.org/cgi-bin/title.cgi?140495+1");
 setPoints("Rising Sun","original-candidate","$22.00; “First Trade Edition” stated, jacket by Melissa Hayden; a signed Franklin Library edition was issued separately. August 1993 paperback, not this issue, is the movie tie-in.","https://www.isfdb.org/cgi-bin/title.cgi?30342");
 setPoints("Disclosure","original-candidate","$24.00; “First Trade Edition” stated with full descending number line, Chip Kidd jacket, red cloth spine over white boards. Preceded by the 1993 signed Franklin Library leather edition; book-club copies lack price and statement.","https://www.isfdb.org/cgi-bin/title.cgi?110540+0");
 setPoints("The Lost World","original-candidate","$25.95; “First Trade Edition” stated, Chip Kidd jacket without bestseller badge, “Something Has Survived” on the flap. A signed Franklin Library edition was issued separately.","https://www.isfdb.org/cgi-bin/title.cgi?140495+1");
 setPoints("Airframe","original-candidate","“First Trade Edition” stated on copyright page, Chip Kidd jacket with printed flap price, quarter cloth over boards. Preceded only by the signed Franklin Library leather edition; jacket price untraced here.","https://newmexicoliteracyproject.org/first-edition/author/michael-crichton");
 setPoints("Timeline","original-candidate","$26.95; “First Trade Edition” stated, first printing without number line, Chip Kidd armor jacket, black spine over dark gray boards. Later printings add bestseller/tie-in banners.","https://www.abebooks.com/9780679444811/plp");
 setPoints("Zero Cool","original-candidate","75¢; Signet T3746 paperback original as John Lange, no contemporary hardcover. Text was expanded for later reissues, so the short 192 pp. setting is a tell.","https://en.wikipedia.org/wiki/Zero_Cool");
 setPoints("The Venom Business","original-candidate","$5.95; as John Lange, first Lange hardcover, stated first printing May 1969, jacket by Ed Jacoby.","https://en.wikipedia.org/wiki/The_Venom_Business");
 setPoints("Drug of Choice","original-candidate","75¢; Signet T4116 paperback original as John Lange, January 1970, no contemporary hardcover. Retitled Overkill for Sphere UK (1972).","https://en.wikipedia.org/wiki/Drug_of_Choice");
 setPoints("Grave Descend","original-candidate","75¢; Signet T4214 paperback original as John Lange, April 1970, no contemporary hardcover.","https://en.wikipedia.org/wiki/Grave_Descend");
 setPoints("Binary","original-candidate","$5.95; as John Lange, stated first edition July 1972, Paul Bacon jacket. Heinemann London (1972) is the UK first; a Knopf book-club issue also exists, unpriced on the flap.","https://www.abebooks.com/9780394479877/plp");
 setPoints("Eaters of the Dead","original-candidate","$6.95; stated first edition, Paul Bacon jacket. Retitled The 13th Warrior only for the 1999 film tie-in, never on the first.","https://en.wikipedia.org/wiki/Eaters_of_the_Dead");
 setPoints("Prey","original-candidate","$26.95; “First Edition” stated above full number line 10 9 8 7 6 5 4 3 2 1, gray/slate boards stamped in silver. Book-club copies lack statement, line and flap price, with blind rear-board stamp.","https://newmexicoliteracyproject.org/first-edition/author/michael-crichton");
 setPoints("State of Fear","original-candidate","$27.95; “First Edition” stated above complete number line ending in 1, white-top jacket with red author name. Book-club/reprint copies lack statement and line and are unpriced on the flap.","https://newmexicoliteracyproject.org/first-edition/author/michael-crichton");
 setPoints("Next","original-candidate","$27.95; “First Edition” stated above complete number line ending in 1, red monkey/author jacket, white boards with black cloth spine stamped in neon green. Last novel published in Crichton's lifetime.","https://newmexicoliteracyproject.org/first-edition/author/michael-crichton");
 setPoints("Westworld","original-candidate","$1.25; Bantam Q8441, March 1974, published screenplay with photo portfolio, paperback original. Never issued in hardcover.","https://www.abebooks.com/9780553084412/plp");
 setPoints("Twister","original-candidate","$10.00 list; Ballantine film-tie-in screenplay paperback, July 1996, mass-market format. Screenplay text, not a novelization.","https://camelcamelcamel.com/product/0345408330");
 setPoints("Pirate Latitudes","original-candidate","$27.99; first edition November 24, 2009, posthumous, cover by Will Staehle. HarperLuxe trade paperback and SFBC issue followed; neither is the trade first.","https://isfdb.org/cgi-bin/title.cgi?1039409");
 setPoints("Micro","original-candidate","$28.99; first edition November 2011, completed by Richard Preston, cover by Will Staehle.","https://www.abebooks.com/9780060873028/plp");
 setPoints("Dragon Teeth","original-candidate","$28.99; first edition May 2017, posthumous. Mass-market paperback followed the same year, trade paperback in 2018.","https://www.abebooks.com/9780062473356/plp");
 setPoints("Eruption","original-candidate","First edition June 2024, completed by James Patterson, Little, Brown hardcover; jacket price untraced here. Trade paperback followed July 2025, with no US mass-market edition.","https://www.abebooks.com/9780316565073/plp");
 setPoints("A Murder in Hollywood","original-candidate","$29.99; John Lange novel written 1973, first published May 5, 2026, foreword by Sherri Crichton, uniform Blackstone Lange jacket design.","https://www.blackstonepublishing.com/collections/michael-crichton-writing-as-john-lange%E2%84%A2");
 setPoints("Dealing","original-candidate","$5.95; with Douglas Crichton as Michael Douglas, January 1971 (copyright 1970), stated first edition. Bantam paperback followed January 1972 with film stills.","https://www.abebooks.com/9780394421685/plp");
 setPoints("The Andromeda Evolution","original-candidate","$28.99; by Daniel H. Wilson, estate-authorized sequel, not authored by Crichton; Harper first edition November 2019.","https://www.abebooks.com/9780062473271/plp");
 setPoints("A Case of Need","first-paperback","95¢; first Signet printing July 1969 (Q3924), following the 1968 hardcover. Cover not yet traced; images filed under this ISBN online show later reprints, so verify by date/price, not art.","https://openlibrary.org/search?q=A+Case+of+Need+Signet+1969");
 setPoints("The Andromeda Strain","first-paperback","$1.25; Dell 0199, June 1970, pre-movie design. The 1971 Dell issue is the film tie-in.","https://myreadingvintage.com/products/the-andromeda-strain-a-novel-by-michael-crichton-1970-paperback");
 setPoints("The Venom Business","first-paperback","$1.25; Signet Y4238 first paperback, 1970. Cover design documented but no verified image traced yet.","https://openlibrary.org/search?q=The+Venom+Business+Signet+Y4238");
 setPoints("Dealing","first-paperback","$1.25; Bantam Q8979, January 1972, film stills on back cover. Cover image not yet traced.","https://www.isfdb.org/cgi-bin/title.cgi?13340");
 setPoints("Binary","first-paperback","$1.25; Bantam Q7613, June 1973, first paperback of the Lange novel.","https://www.abebooks.com/first-edition/Binary-First-PB-Edition-pseudonym-Michael/31717586766/bd");
 setPoints("The Terminal Man","first-paperback","$1.75; Bantam X7545, April 1973, die-cut cover. Same-date Q4926 is the export edition, not the US first paperback.","https://www.isfdb.org/wiki/images/2/2d/THTRMNLMNC1973.jpg");
 setPoints("The Great Train Robbery","first-paperback","$1.95; Bantam first paperback, June 1976.","https://www.abebooks.com/9780553024247/plp");
 setPoints("Eaters of the Dead","first-paperback","$1.95; Bantam, April 1977, illustrated edition, cover by Ian Miller. The 13th Warrior retitling belongs to the 1999 tie-in only.","https://www.abebooks.com/9780553102374/plp");
 setPoints("Congo","first-paperback","$2.95; Avon, October 1981, cover by Stanislaw Fernandes.","https://www.isfdb.org/cgi-bin/pl.cgi?238505");
 setPoints("Disclosure","first-paperback","$6.99; Ballantine first US paperback, October 1994, black Seattle-skyline design. The Michael Douglas/Demi Moore photo cover is the later movie tie-in.","https://www.isfdb.org/cgi-bin/title.cgi?110540+0");
 setPoints("Timeline","first-paperback","$7.99; Ballantine first US paperback, November 2000. The June 2000 International edition preceded it with different art.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?19+482");
 setPoints("Prey","first-paperback","Avon first paperback, November 2003, 544 pp.; cover price untraced here. Earlier large-print/trade issues are not the mass-market first.","https://www.abebooks.com/9780061015724/plp");
 setPoints("State of Fear","first-paperback","$7.99; Avon first paperback, November 2005, 688 pp., white-lightning cover. The red NEXT burst with blue lightning is a post-2006 printing (Next published 2006), not the first paperback.","https://www.abebooks.com/9780061015731/plp");
 setPoints("Next","first-paperback","Harper first paperback, November 2007, 560 pp.; simultaneous large-print excluded. Cover price untraced here.","https://www.abebooks.com/9780060873165/plp");
 setPoints("Pirate Latitudes","first-paperback","Harper first US paperback, September 2010; the simultaneous 2009 trade issue is the international edition. Cover price untraced here.","https://www.abebooks.com/9780061929380/plp");
 setPoints("Micro","first-paperback","Harper first US paperback, September 2012; the earlier 2012 issue is the international printing. Cover price untraced here.","https://www.abebooks.com/9780060873172/plp");
 setPoints("Dragon Teeth","first-paperback","Harper mass-market first paperback, November 2017; trade paperback followed May 2018, so format/date separate the first. Cover price untraced here.","https://www.abebooks.com/9780062473363/plp");
 setPoints("Eruption","first-paperback","$19.99; Little, Brown trade paperback, July 2025, first paperback; no US mass-market edition exists.","https://www.abebooks.com/9781538743157/plp");
 setPoints("Sphere","first-paperback","$4.95; Ballantine first US paperback, August 1988, “3 MONTHS” banner. The February 1988 International edition ($4.50, different ISBN) preceded it; later printings add Jurassic Park banners and rise to $5.95/$5.99.","https://www.isfdb.org/cgi-bin/title.cgi?6353+1");
 setPoints("Rising Sun","first-paperback","$5.99; Ballantine first paperback, January 1993. The August 1993 $6.99 issue is the movie tie-in.","https://www.isfdb.org/cgi-bin/title.cgi?30342");
 setPoints("Jurassic Park","first-paperback","$5.99; Ballantine first US paperback, December 1991, Chip Kidd art, no tie-in text. International edition (September 1991) preceded it; 1993 printings add “Soon to be a major motion picture”/tie-in balloons at $5.99–$6.99.","https://www.isfdb.org/cgi-bin/title.cgi?140495+1");
 setPoints("The Lost World","first-paperback","$7.99; Ballantine first US paperback, October 1996. The June 1996 International edition preceded it.","https://www.isfdb.org/cgi-bin/title.cgi?140495+1");
 setPoints("Airframe","first-paperback","Ballantine first US paperback, November 1997; the January 1997 International edition preceded it. Cover price untraced here.","https://isfdb.stoecker.eu/downloads/images-eu.ssl-images-amazon.com/images/I/51MMZIElCFL.jpg");
 setPoints("Odds On","first-hardcover","$29.99; Blackstone first hardcover, November 21, 2023, decades after the 1966 Signet paperback original, new introduction by Sherri Crichton, uniform Lange-set jacket. Simultaneous large-print hardcover carries a separate ISBN.","https://www.blackstonepublishing.com/collections/michael-crichton-writing-as-john-lange%E2%84%A2");
 setPoints("Scratch One","first-hardcover","$29.99; Blackstone first hardcover, December 5, 2023, decades after the 1967 Signet paperback original, new introduction by Sherri Crichton, uniform Lange-set jacket. Simultaneous large-print hardcover carries a separate ISBN.","https://www.blackstonepublishing.com/collections/michael-crichton-writing-as-john-lange%E2%84%A2");
 setPoints("Easy Go","first-hardcover","$29.99; Blackstone first hardcover, August 22, 2023, decades after the 1968 Signet paperback original, new introduction by Sherri Crichton, uniform Lange-set jacket. Simultaneous large-print hardcover carries a separate ISBN.","https://www.blackstonepublishing.com/collections/michael-crichton-writing-as-john-lange%E2%84%A2");
 setPoints("Zero Cool","first-hardcover","$29.99; Blackstone first hardcover, July 25, 2023, decades after the 1969 Signet paperback original, new introduction by Sherri Crichton, uniform Lange-set jacket. Simultaneous large-print hardcover carries a separate ISBN.","https://www.blackstonepublishing.com/collections/michael-crichton-writing-as-john-lange%E2%84%A2");
 setPoints("Drug of Choice","first-hardcover","$29.99; Blackstone first hardcover, October 24, 2023, decades after the 1970 Signet paperback original, new introduction by Sherri Crichton, uniform Lange-set jacket. Simultaneous large-print hardcover carries a separate ISBN.","https://www.blackstonepublishing.com/collections/michael-crichton-writing-as-john-lange%E2%84%A2");
 setPoints("Grave Descend","first-hardcover","$29.99; Blackstone first hardcover, June 27, 2023, decades after the 1970 Signet paperback original, new introduction by Sherri Crichton, uniform Lange-set jacket. Simultaneous large-print hardcover carries a separate ISBN.","https://www.blackstonepublishing.com/collections/michael-crichton-writing-as-john-lange%E2%84%A2");
 setPoints("The Andromeda Evolution","first-paperback","Harper first US paperback, May 2020; the April 2020 issue is the international edition. Cover price untraced here.","https://www.abebooks.com/9780062473349/plp");
}
{
 const author="Robert Byrne";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("Memories of a Non-Jewish Childhood","original-candidate","First edition January 1970, red paper over boards with black spine lettering, 192 pp.; jacket price untraced here. Records dated 1971 are later printings.","https://www.mainstreetfinebooks.com/searchResults.php?action=search&browseLetter=A&cat_conj=or&orderBy=author&recordsLength=25&view=list&browseLetter=A&p=115");
 setPoints("The Tunnel","original-candidate","$8.95; first edition June 1977, jacket by John Sposato, 214 pp. Jacket shown from a first-printing copy; the second printing shares the art, so check the printing statement, not the jacket; UK hardcover Michael Joseph, September 1977.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?267+9319");
 setPoints("The Dam","original-candidate","First edition March 1981, Atheneum, 302 pp.; jacket price untraced here. Wikipedia wrongly attaches the Berkley paperback ISBN to this hardcover; a Reader's Digest Condensed Books version also appeared in 1981.","https://www.abebooks.com/9780689111235/Dam-Byrne-Robert-0689111231/plp");
 setPoints("Always a Catholic","original-candidate","$2.50; Pinnacle paperback original, September 1981, cover by John Solie, no hardcover. Cover is printed 42-035-8; ISBN 0523411669 in databases is a phantom pre-publication number.","https://openlibrary.org/books/OL24515302M/Always_a_Catholic");
 setPoints("Skyscraper","original-candidate","$14.95; Atheneum first edition, 1984. Wikipedia wrongly attaches the Signet paperback ISBN to this hardcover.","https://www.isfdb.org/cgi-bin/title.cgi?1536265");
 setPoints("Mannequin","original-candidate","$18.95; Atheneum first edition, August 1988, jacket by Jon Weiman. British and large-print editions are titled Death Train (Ulverscroft, 1990).","https://www.abebooks.com/9780689118364/Mannequin-Byrne-Robert-0689118368/plp");
 setPoints("Thrill","original-candidate","$19.95; Carroll & Graf first edition, July 1995, adapted as an NBC Monday Night Movie in May 1996. No paperback traced; listings reusing the hardcover ISBN are merged metadata.","https://www.abebooks.com/9780786701995/Thrill-Byrne-Robert-0786701994/plp");
 setPoints("Memories of a Non-Jewish Childhood","first-paperback","95¢; Signet Q4922 first paperback, February 1972. Retitled Once a Catholic for Pinnacle, June 1981 (ISBN 0523411650).","https://www.abebooks.com/9780451049223/Memories-Non-Jewish-Childhood-Byrne-Robert-0451049225/plp");
 setPoints("The Tunnel","first-paperback","$1.95; first Dell printing, February 1979; listings dated 1977 use the copyright year. A UK Sphere paperback also appeared in 1979, month unverified.","https://www.abebooks.com/9780440186090/Tunnel-Robert-Byrne-0440186099/plp");
 setPoints("The Dam","first-paperback","Berkley first paperback, July 1982, same artwork as the Atheneum hardcover; cover price untraced here.","https://openlibrary.org/books/OL7501436M/The_Dam");
 setPoints("Skyscraper","first-paperback","$3.95; Signet AE3557 first paperback, May 1985.","https://blackwells.co.uk/bookshop/product/Skyscraper-by-Robert-Byrne/9780451135575");
 setPoints("Mannequin","first-paperback","$3.95; Pinnacle first paperback, late 1989. Every ISBN-keyed image online is a labelled placeholder, so the cover remains untraced — verify by imprint/date/price.","https://www.abebooks.com/9781558173002/Mannequin-Byrne-Robert-9781558172/plp");
 setPoints("Byrne's Book of Great Pool Stories","original-candidate","Harvest trade-paperback original, 1995, billiards anthology (Tolstoy to Tevis), no hardcover and no mass-market edition; cover price untraced here. First-edition statement on copyright page is the tell.","https://www.biblio.com/book/byrnes-book-great-pool-stories-byrne/d/931933370");
}
{
 const author="Dan Simmons";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("Song of Kali","original-candidate","$15.95 jacket; copyright page states “First Bluejay Printing: November, 1985”; Jill Bauman cover. Bluejay hardcover is the true first, ahead of the Tor paperback.","https://www.isfdb.org/cgi-bin/title.cgi?1170");
 setPoints("Song of Kali","first-paperback","$3.95; Tor, November 1986, same Jill Bauman art in a red redesign. The Canadian issue carries a different ISBN (0-812-52567-1) and is not the US first paperback.","http://abebooks.com/9780812525663/Song-Kali-Simmons-Dan-0812525663/plp");
 setPoints("Carrion Comfort","original-candidate","$21.95 trade jacket; Dark Harvest, February 1989. The signed slipcased numbered limited (450 copies, $48, plus 26 lettered) is the same edition under ISBN 0-913165-38-7 — the limitation leaf, not the text, distinguishes it.","https://www.isfdb.org/cgi-bin/title.cgi?2279");
 setPoints("Carrion Comfort","first-paperback","$5.95; Warner, October 1990, Don Brautigam skeleton cover. The “1990 Bram Stoker Award Winner” line is correct on the first printing — the 1989 award was presented in 1990, before this paperback.","https://www.isfdb.org/cgi-bin/title.cgi?2279");
 setPoints("Hyperion","original-candidate","$18.95 jacket; “First Edition” stated with a full number line ending in 1; pale pink paper boards over dark blue spine cloth lettered in gilt. US Doubleday Foundation hardcover precedes the UK Headline edition (1990).","https://newmexicoliteracyproject.org/first-edition/author/dan-simmons");
 setPoints("Hyperion","first-paperback","$4.95; Bantam Spectra, March 1990, Gary Ruddell cover, Isaac Asimov's Science Fiction Magazine quote and no Hugo seal. Seal copies are later printings under the same ISBN — the Hugo was won later in 1990; the simultaneous Doubleday trade paperback (1989) is a different issue.","https://www.isfdb.org/cgi-bin/title.cgi?1749");
 setPoints("Phases of Gravity","first-hardcover","£13.95 jacket; Headline UK hardcover, December 1990 — the first hardcover, but after the US paperback original. A simultaneous Headline trade paperback (£7.99) shares the art.","https://www.abebooks.com/9780747202578/Phases-Gravity-Dan-Simmons-0747202575/plp");
 setPoints("Phases of Gravity","original-candidate","$4.50; Bantam Spectra Special Editions, May 1989, Tony Randazzo cover, full number line ending in 1 — the paperback original and true first. Text was revised from the 2nd Bantam printing (1991) under the same ISBN, so the unrevised text marks the first.","https://www.abebooks.com/products/isbn/9780553277647?ref_=pd_offer-1-v");
 setPoints("The Fall of Hyperion","original-candidate","$19.95 jacket (Canada $24.95); “First Edition” stated March 1990, no number line; brown cloth spine over magenta boards, Gary Ruddell jacket. First-printing point: page 305 unprinted and page 306 printed twice, with an errata slip laid in; book-club copies lack the statement and printed price.","https://www.biblio.com/9780385249508");
 setPoints("The Fall of Hyperion","first-paperback","$5.95; Bantam Spectra, March 1991, Gary Ruddell cover, white lettering reading “The sequel to the Hugo Award-winning Hyperion.” The grey-lettered “sequel to Hyperion” design is the Doubleday hardcover/trade jacket, not the mass market.","https://isfdb.org/cgi-bin/title.cgi?1970");
 setPoints("Prayers to Broken Stones","original-candidate","$21.95 trade jacket; Dark Harvest, Harlan Ellison introduction, Lindahn cover, dated January 1991 by ISFDB/Locus (1990 elsewhere). Signed limited and lettered states share this ISBN — a limitation leaf marks those, its absence the trade issue.","https://www.isfdb.org/cgi-bin/title.cgi?36907+2");
 setPoints("Prayers to Broken Stones","first-paperback","$5.99; Bantam Spectra Special Editions, May 1992, Gary Ruddell cover, mass-market size. UK Headline trade (1992) and the later Bantam trade (1997) are separate issues.","https://www.isfdb.org/cgi-bin/title.cgi?36907");
 setPoints("Entropy's Bed at Midnight","original-candidate","$50; Lord John Press, March 1990, vi+35 pp., no dust jacket as issued. Issued only as 300 signed numbered copies plus 100 deluxe signed, specially bound and slipcased — there is no unsigned trade issue.","https://www.isfdb.org/cgi-bin/title.cgi?14873");
 setPoints("Summer of Night","original-candidate","$22.95 jacket; full number line 1 through 10, Hector Garrido jacket with a Stephen King blurb on the rear panel; black cloth spine over grey paper boards. Book-club copies lack the number line and printed jacket price.","https://newmexicoliteracyproject.org/first-edition/author/dan-simmons");
 setPoints("Summer of Night","first-paperback","$5.99; Warner, March 1992, Peter Mueller cover (boys on bicycles through a curtained window) bannered “Award-winning author of Carrion Comfort.” Later printings reuse the ISBN with updated banners; the schoolhouse cover citing A Winter Haunting is the 2002 Aspect redesign.","https://www.isfdb.org/cgi-bin/title.cgi?1083");
 setPoints("Children of the Night","original-candidate","$21.95 jacket; Hector Garrido cover, full number line. The Lord John Press signed limited (726 total, slipcased, no jacket) is a post-first limited, not the trade first.","https://www.isfdb.org/cgi-bin/title.cgi?2246+1");
 setPoints("Children of the Night","first-paperback","$5.99; Warner, June 1993, first US mass market. The UK Headline trade paperback (1992) precedes it but is a different issue.","https://www.isfdb.org/cgi-bin/title.cgi?2246");
 setPoints("The Hollow Man","original-candidate","$20.00 jacket; John Jude Palencar cover, full number line ending in 1. The Lord John Press signed limited (726, slipcased, no jacket, errata card for transposed pp. 1/17 in some copies) is post-first.","https://www.isfdb.org/cgi-bin/title.cgi?1771");
 setPoints("The Hollow Man","first-paperback","$5.99; Bantam, October 1993, John Jude Palencar cover, bannered “Award-winning author of Hyperion and Summer of Night.” Copies citing Endymion are later printings under the same ISBN.","https://www.isfdb.org/cgi-bin/title.cgi?1771");
 setPoints("Lovedeath","original-candidate","$19.95 jacket; “First Printing: November 1993” stated above a full number line 10 to 1; grey spine over red boards, silver spine lettering, Alexa Garbarino jacket. UK Headline edition was simultaneous — no priority within the month is established.","https://newmexicoliteracyproject.org/first-edition/lovedeath");
 setPoints("Lovedeath","first-paperback","$5.99; Warner Vision, November 1994, John Jude Palencar cracked-statue cover. The UK Headline trade paperback (1993, neon-green lettering) is a separate issue.","https://www.isfdb.org/cgi-bin/pubs_not_in_series.cgi?1883+1");
 setPoints("Fires of Eden","original-candidate","$22.95 priced jacket; Hector Garrido cover, full number line to 1.","https://isfdb.org/cgi-bin/title.cgi?1942");
 setPoints("Fires of Eden","first-paperback","$5.99; HarperPrism, September 1995, Rick Lieder cover, first US mass market; the UK Headline paperback (1995) is a separate issue.","https://www.isfdb.org/cgi-bin/pl.cgi?13733");
 setPoints("Endymion","original-candidate","$22.95 jacket; Gary Ruddell cover, number line to 1, orange boards with blue quarter cloth.","https://www.isfdb.org/cgi-bin/title.cgi?11");
 setPoints("Endymion","first-paperback","$5.99; Bantam Spectra, December 1996, Gary Ruddell cover. The ISBN was reused for later $6.50 and $7.99 printings — price is the quickest tell.","https://www.isfdb.org/cgi-bin/title.cgi?11");
 setPoints("The Rise of Endymion","original-candidate","$23.95 jacket; Gary Ruddell cover, number line to 1. The Easton Press signed leather limited (900 numbered, Signed First Editions of Science Fiction #119) was a simultaneous limited issue, not the trade first.","https://www.isfdb.org/cgi-bin/title.cgi?12");
 setPoints("The Rise of Endymion","first-paperback","$6.50; Bantam Spectra, July 1998, Gary Ruddell cover, first US mass market; the UK Headline trade paperback (1997) is a separate issue.","http://www.isfdb.org/cgi-bin/title.cgi?12");
 setPoints("The Crook Factory","original-candidate","$24.00 jacket; full number line, deckled edges, Nadine Badalaty cover.","https://www.isfdb.org/cgi-bin/pl.cgi?37608");
 setPoints("The Crook Factory","first-paperback","$6.99; HarperTorch, August 2000, first US mass market.","https://www.isfdb.org/cgi-bin/title.cgi?19783");
 setPoints("Darwin's Blade","original-candidate","$25.00 jacket; stated first edition, number line to 1.","https://www.isfdb.org/cgi-bin/title.cgi?21011");
 setPoints("Darwin's Blade","first-paperback","$7.50; HarperTorch, October 2001, first US mass market.","https://www.isfdb.org/cgi-bin/title.cgi?21011");
 setPoints("Hardcase","original-candidate","$23.95 jacket; “First Edition: July 2001” stated, number line to 1, Scott Levine cover.","https://www.isfdb.org/cgi-bin/pl.cgi?186081");
 setPoints("Hardcase","first-paperback","$6.99; St. Martin's, August 2002, first printing per the number line.","https://www.isfdb.org/cgi-bin/pl.cgi?16367");
 setPoints("A Winter Haunting","original-candidate","$25.95 jacket; stated first edition, number line to 1, Thomas Tafuri cover.","https://www.isfdb.org/cgi-bin/title.cgi?22036");
 setPoints("A Winter Haunting","first-paperback","$7.50; HarperTorch, January 2003, first US mass market.","https://www.isfdb.org/cgi-bin/title.cgi?22036");
 setPoints("Worlds Enough & Time","original-candidate","$40; Subterranean Press trade hardcover, March 2002, fully cloth-bound, Hubble/NASA cover, no number line. Signed limited ($100) and lettered ($400) states were simultaneous.","https://www.isfdb.org/cgi-bin/pl.cgi?55404");
 setPoints("Worlds Enough & Time","first-paperback","$14.95; “First Eos trade paperback printing: December 2002” stated, subtitled Five Tales of Speculative Fiction. Trade-only in paperback — no mass-market edition exists.","https://www.isfdb.org/cgi-bin/title.cgi?36908");
 setPoints("Hard Freeze","original-candidate","$24.95 jacket; first edition with full number line, black boards with chrome spine lettering, Miro Fnovcic cover.","https://www.isfdb.org/cgi-bin/title.cgi?178948");
 setPoints("Hard Freeze","first-paperback","$6.99; St. Martin's Minotaur, September 2003, first US mass market.","https://www.isfdb.org/cgi-bin/title.cgi?178948");
 setPoints("Hard as Nails","original-candidate","$24.95 jacket; St. Martin's Minotaur, October 2003, Sarah Delson / Tony Hutchings cover.","https://isfdb.stoecker.eu/cgi-bin/title.cgi?178949+0");
 setPoints("Hard as Nails","first-paperback","$6.99; St. Martin's Paperbacks, September 2004, first US mass market.","https://isfdb.stoecker.eu/cgi-bin/title.cgi?178949+0");
 setPoints("Ilium","original-candidate","$25.95 jacket; Gary Ruddell cover, full number line. Traps: simultaneous Subterranean Press signed limited ($75), SFBC book-club hardcover (August 2003), and UK Gollancz hardcover with Larry Rostant art.","https://www.isfdb.org/cgi-bin/title.cgi?23854");
 setPoints("Ilium","first-paperback","$7.99; HarperTorch, July 2005, Gary Ruddell cover, first US mass market; the UK Gollancz trade paperback (2003) is a separate issue.","https://www.isfdb.org/cgi-bin/title.cgi?23854");
 setPoints("Olympos","original-candidate","$25.95 jacket; Gary Ruddell cover. Traps: Subterranean Press signed limited (August 2005, $75) and SFBC book-club hardcover (August 2005).","https://www.locusmag.com/index/yr2005/b48.htm");
 setPoints("Olympos","first-paperback","$7.99; HarperTorch, 2006, Gary Ruddell cover, first US mass market; the UK Gollancz trade paperback (2005) is a separate issue.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?254+170");
 setPoints("The Terror","original-candidate","$25.99 jacket; number line ending in 1, black quarter cloth over grey boards with Franklin Expedition map endpapers. Traps: SFBC book-club hardcover (February 2007, $12.99, no number line or jacket price) and UK Bantam Press hardcover (£20).","https://newmexicoliteracyproject.org/first-edition/the-terror");
 setPoints("The Terror","first-paperback","$7.99; Little, Brown, January 2009, cover touting Drood (published the following month). The Back Bay trade paperback (2007) precedes it; this is the first mass market.","https://isfdb.org/cgi-bin/title.cgi?220141");
 setPoints("Muse of Fire","original-candidate","$35; Subterranean Press trade state, December 2008, 1,500 copies in cloth, John Picacio cover; signed numbered limited of 250 in leather at $60. First published in The New Space Opera (2007); a second printing followed in 2009, and no paperback is verified.","https://subterraneanpress.com/muse-of-fire/");
 setPoints("Drood","original-candidate","$26.99 jacket; “First Edition: February 2009” stated with a complete number line ending in 1. Traps: SFBC book-club hardcover (March 2009), Subterranean Press limited, and a simultaneous export trade paperback.","https://www.publishersweekly.com/9780316007023");
 setPoints("Drood","first-paperback","$9.99; Little, Brown, January 2011, silhouetted top-hat cover, first US mass market; UK Quercus trade (2009) and US trade (2010) are separate issues.","https://www.abebooks.com/book-search/isbn/9780316120616/");
 setPoints("Black Hills","original-candidate","$25.99 jacket; “First Edition” stated with a complete number line descending to 1. Traps: UK Quercus hardcover (April 2010) and simultaneous Little, Brown export trade paperbacks.","https://newmexicoliteracyproject.org/first-edition/author/dan-simmons");
 setPoints("Black Hills","first-paperback","$9.99; Reagan Arthur / Little, Brown, December 2011, block-letter BLACK HILLS cover, first US mass market. The US trade paperback (red-script cover, reading-group guide) is a different issue.","https://www.abebooks.com/book-search/isbn/9780316186650/");
 setPoints("Flashback","original-candidate","$27.99 jacket; “First Edition” stated with a complete descending number line ending in 1. Traps: large-print hardcover and a simultaneous export trade paperback; expanded from the 1993 Lovedeath novelette.","https://newmexicoliteracyproject.org/first-edition/author/dan-simmons");
 setPoints("Flashback","first-paperback","$9.99; Reagan Arthur / Little, Brown, April 2013, first US mass market; UK Quercus trade (2012) and US trade (2012) are separate issues.","https://www.publishersweekly.com/978-0-316-00696-5");
 setPoints("The Guiding Nose of Ulfänt Banderōz","original-candidate","$35; Subterranean Press, June 2013, Tom Kidd cover and illustrations, Simmons afterword on Jack Vance. First published in Songs of the Dying Earth (2009); an ebook preceded the hardcover, which is why some databases date it 2012. No paperback verified.","https://subterraneanpress.com/guiding-nose-of-ulfant-banderoz");
 setPoints("The Abominable","original-candidate","£18.99 jacket; Sphere UK hardcover, 10 October 2013 — twelve days before the US Little, Brown hardcover, so US “first edition” statements mean first US edition. A Sphere trade paperback (£13.99) was simultaneous; the large-print hardcover is a trap.","https://www.isfdb.org/cgi-bin/title.cgi?1632548+2");
 setPoints("The Abominable","first-paperback","$18.00; Back Bay trade paperback, 2 December 2014, first US paperback — the UK Sphere trade paperback (January 2014, £6.99) precedes it. Trade-only; no mass-market edition.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?5785+170");
 setPoints("The Fifth Heart","original-candidate","£18.99 jacket; UK Sphere / Little, Brown first hardcover, 5 March 2015, ISBN 9780751560954, 624 pp., arches jacket with Sherlock Holmes and Henry James silhouettes. The US Little, Brown edition ($28, Allison J. Warner silhouettes) followed on 24 March 2015; the Subterranean Press signed limited is a separate state.","https://www.waterstones.com/book/the-fifth-heart/dan-simmons/9780751560954");
 setPoints("The Fifth Heart","first-paperback","$17.99; Back Bay trade paperback, 8 December 2015. UK paperback followed in January 2016; trade-only, no mass-market edition.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?5785+170");
 setPoints("This Year's Class Picture","original-candidate","$20; Subterranean Press, March 2016, David Palumbo cover. The signed numbered leather limited of 250 ($50) shares the trade ISBN — limitation leaf distinguishes it. Story first published 1992; the 2015 ebook is why ISFDB dates the chapbook 2015.","https://www.isfdb.org/cgi-bin/title.cgi?48351");
}
{
 const author="Robin Cook";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("Coma","original-candidate","$8.95 jacket; March 1977 first, Paul Bacon cover, 306 pp.","https://www.isfdb.org/cgi-bin/title.cgi?430931");
 setPoints("The Year of the Intern","original-candidate","$6.75 on front flap; stated “first edition” with letter line (B C D E on signed copies), orange cloth stamped black on spine, 246 pp. Author's first book; second printing so stated.","https://thefirstedition.com/product/the-year-of-the-intern/?srsltid=AfmBOooQf-Ic2oOFsD1zpYYd1ePxPYIls82AnvLStSFTsGMlyrRCmToB");
 setPoints("Sphinx","original-candidate","$10.95 jacket; May 23, 1979 first, 323 pp.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510");
 setPoints("Brain","original-candidate","$11.95 jacket; February 1981 first, Gillian Hills cover (some records backdate to Dec 1980). Jacket should bill him as author of Coma and Sphinx, not yet Fever.","https://hawes.com/1981/1981-05-10.pdf");
 setPoints("Fever","original-candidate","$13.95 jacket; February 1982 first, Janet Watt cover.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510");
 setPoints("Godplayer","original-candidate","$14.95 jacket; 1983 Putnam hardcover first — not a Signet paperback original, despite junk listings claiming so.","https://www.kaliber38.de/autoren/robin_cook/robin_cook_godplayer.htm");
 setPoints("Mindbend","original-candidate","$15.95 jacket; March 20, 1985 first, Norman Walker cover.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510");
 setPoints("Outbreak","original-candidate","$17.95 jacket; January 1987 first, Don Brautigam cover, opening his long Brautigam-jacket run.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510");
 setPoints("Mortal Fear","original-candidate","$17.95 jacket; January 1988 first, Don Brautigam cover, number line 1–10 with date code 8801. 1989/UK-ISBN data in some articles is not the US first.","http://isfdb.org/cgi-bin/pl.cgi?453139");
 setPoints("Mutation","original-candidate","$18.95 jacket; January 1989 first, Don Brautigam cover.","https://www.publishersweekly.com/9780399134029");
 setPoints("Harmful Intent","original-candidate","$18.95 jacket; January 1990 first, Don Brautigam cover.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510");
 setPoints("Vital Signs","original-candidate","$21.95 jacket; January 1991 first, Don Brautigam cover (1990 dates are copyright/announcement, not publication).","https://www.publishersweekly.com/9780399135750");
 setPoints("Blindsight","original-candidate","$21.95 jacket; January 6, 1992 first, Don Brautigam cover, 429 pp.; 1991 is the copyright year.","https://www.publishersweekly.com/9780399136450");
 setPoints("Terminal","original-candidate","$21.95 jacket; first edition, Jan 4, 1993, 445 pp. (Dec 1992 copies are pre-publication shipping; 321-pp. records are book-club contamination).","https://www.kirkusreviews.com/book-reviews/robin-cook/terminal/");
 setPoints("Fatal Cure","original-candidate","$22.95 jacket; first edition Jan 1994, full number line on signed copies. Copyright 1993 and a UK Macmillan 1993 hardcover explain earlier dates elsewhere.","https://www.isfdb.org/cgi-bin/title.cgi?990798");
 setPoints("Acceptable Risk","original-candidate","$23.95 jacket; first edition Jan 1995.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510");
 setPoints("Contagion","original-candidate","$24.95 jacket; first edition Jan 1996, full number line (signed copy dated Jan 18, 1996); 1995 is the copyright year.","https://www.abebooks.com/signed-first-edition/Contagion-Robin-Cook-Putnam-Adult-January/32334359066/bd");
 setPoints("Chromosome 6","original-candidate","$24.95 on unclipped jacket; stated first edition, first printing with full number line 1–10, Mar 1997, red cloth over purple boards, red endpapers.","https://www.abebooks.com/servlet/BookDetailsPL?bi=31874539583&searchurl=an%3Drobin%2Bcook%26ds%3D30%26rollup%3Don%26sortby%3D17%26tn%3Dchromosome&cm_sp=snippet-_-srp0-_-image22");
 setPoints("Toxin","original-candidate","$24.95 jacket; first edition Mar 1998, 357 pp. (some records 356 pp.).","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?696+1510");
 setPoints("Vector","original-candidate","$24.95 jacket; first edition Mar 1999 (PW lists 416 pp. against the 404-pp. record).","https://www.publishersweekly.com/9780399144714");
 setPoints("Shock","original-candidate","$24.95 jacket; first edition Aug 2001 (PW lists 368 pp.).","https://www.publishersweekly.com/9780399146008");
 setPoints("Seizure","original-candidate","$24.95 jacket; first edition Jul 2003; page counts vary across retail/PW records, so go by stated first/full number line.","https://www.publishersweekly.com/9780399148767");
 setPoints("Marker","original-candidate","$25.95 jacket; first edition May 24, 2005.","https://www.publishersweekly.com/9780399152931");
 setPoints("Crisis","original-candidate","$25.95 jacket; first edition Jul/Aug 2006, viii+468 pp.","https://www.isfdb.org/cgi-bin/title.cgi?715049");
 setPoints("Critical","original-candidate","$25.95 jacket; first edition Aug 7, 2007 (PW/retail list 464 pp.).","https://publishersweekly.com/9780399154232");
 setPoints("Invasion","original-candidate","$6.99 cover; Berkley paperback original, first printing Apr 1997 with full number line, 338 pp. Premium taller reprint Nov 2007 is a different format/ISBN; SFBC hardcover Aug 1997 is book-club, not trade.","https://www.isfdb.org/cgi-bin/title.cgi?574257");
 setPoints("Abduction","original-candidate","$7.99 cover; Berkley paperback original Nov 2000, Danilo Ducak cover, 404 pp. US book-club hardcover same year is not a trade first.","https://www.publishersweekly.com/978-0-425-17736-5");
 setPoints("Foreign Body","original-candidate","$25.95 jacket; first edition Aug 2008, 448 pp., edition no. 1. Check stated first/full number line against book-club copies.","https://www.publishersweekly.com/9780399155024");
 setPoints("Intervention","original-candidate","$25.95 jacket; first edition 2009, 400 pp. (PW listed 387 pp.).","https://www.publishersweekly.com/9780399155703");
 setPoints("Cure","original-candidate","$26.95 jacket; first edition 2010, 416 pp. (library count xv+396 pp.).","https://www.publishersweekly.com/9780399156625");
 setPoints("Death Benefit","original-candidate","$26.95 jacket; first edition Dec 27, 2011, stated first edition with full number line on seller copies.","https://www.publishersweekly.com/9780399157462");
 setPoints("Nano","original-candidate","$26.95 jacket; first edition 2012, 448 pp. (some listings 436 pp.).","https://www.publishersweekly.com:443/9780399160820");
 setPoints("Cell","original-candidate","$26.95 jacket; first edition, on sale Feb 4, 2014, 416 pp.; ebook page count is not the hardcover count.","https://www.publishersweekly.com/pw/authorpage/robin-cook.html");
 setPoints("Host","original-candidate","$26.95 jacket; first edition Oct 2015, 416 pp. publisher count (library counts exclude front matter).","https://www.publishersweekly.com/pw/authorpage/robin-cook.html");
 setPoints("Charlatans","original-candidate","$27.00 jacket; first edition/first printing, on sale Aug 22, 2017, 448 pp., despite the new 0735 ISBN block. Official site wrongly pairs paperback ISBN with this date.","https://www.publishersweekly.com/978-0-7352-1248-0");
 setPoints("Pandemic","original-candidate","$27.00 jacket; first edition Dec 2018, 400 pp. (library/Google Books 386 pp.).","https://www.publishersweekly.com/9780525535331");
 setPoints("Genesis","original-candidate","$27.00 jacket; first edition 2019, 400 pp.; the neighbouring ISBN ending 2162 is the ebook, not a print variant.","https://www.publishersweekly.com/9780525542155");
 setPoints("Viral","original-candidate","$27.00 jacket; first edition 2021, 432 pp. (library x+418 pp.). Official site wrongly pairs this description with the paperback ISBN.","https://www.publishersweekly.com:443/9780593328293");
 setPoints("Night Shift","original-candidate","$29.00 jacket; first edition Dec 6, 2022, 352 pp. UK/Pan ISBN 9781529098778 is not the US Putnam hardcover.","https://www.publishersweekly.com/9780593540183");
 setPoints("Manner of Death","original-candidate","$29.00 jacket; first edition Dec 5, 2023, 352 pp.","https://www.penguinrandomhouse.com/books/730043/manner-of-death-by-robin-cook/");
 setPoints("Bellevue","original-candidate","$30.00 jacket; first edition Dec 3, 2024, 352 pp.","https://www.penguinrandomhouse.com/books/749074/bellevue-by-robin-cook/");
 setPoints("Spasm","original-candidate","$32.00 jacket; first edition Dec 9, 2025, 352 pp. PRH count, in the new 9798 ISBN block; no US paperback yet traced.","https://www.penguinrandomhouse.com/books/778475/spasm-by-robin-cook/");
 setPoints("Bleed","original-candidate","$32.00 jacket; first edition Dec 1, 2026, 368 pp., 9798 ISBN block — published, not merely announced; no US paperback yet traced.","https://www.penguinrandomhouse.com/books/822092/bleed-by-robin-cook/");
 setPoints("The Year of the Intern","first-paperback","Cover price unverified; “First Signet Printing, September 1973” on copyright page, ISBN 0-451-05599-3. Later Signet ISBNs and the 320-pp. reset are reprints, however early PRH backdates them.","https://www.abebooks.com/9780451055996/Year-Intern-Cook-Robin-0451055993/plp");
 setPoints("Brain","first-paperback","$3.95 cover; Signet AE1260, Jan 1982, 307 pp. ISBN 0-451-15797-4 is a later redesigned-cover reissue, not the first paperback.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?9+1510");
 setPoints("Mutation","first-paperback","Cover price unverified; US first paperback Feb 1990, first printing, 352 pp., ISBN 0-425-11965-3. The Oct 1989 Berkley 0-425-11999-8, 338 pp., is the earlier International Edition — do not substitute it.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?92+1510");
 setPoints("Harmful Intent","first-paperback","$5.95 U.S. cover (Canada higher); first printing Feb 1991, number line 10–1, Dan Brautigam illustration dated 1989 as printed. Banner: “By the author of Mutation and Vital Signs” — Vital Signs was then new in hardcover.","https://www.biblio.com/book/harmful-intent-robin-cook/d/1522928547");
 setPoints("Acceptable Risk","first-paperback","Cover price unverified; “First Paperback Edition, First Printing February 1996,” number line ending 3 2 1, 388 pp. Alternate retail ISBN is a duplicate/export record.","https://www.biblio.com/book/acceptable-risk-medical-thriller-cook-robin/d/1615656345");
 setPoints("Fever","first-paperback","$3.95 cover; Signet AE1993, Jan 1983, 310 pp.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?9+1510");
 setPoints("Godplayer","first-paperback","$4.50 U.S. cover (Canada higher); Signet AE2950, June 1984, 319 pp. ISBN 0-451-15728-1 is a later printing.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?9+1510");
 setPoints("Mindbend","first-paperback","$4.95 U.S. cover (Canada higher); “First Signet Printing, January, 1986,” Signet AE4108, 351 pp.","https://www.isfdb.org/cgi-bin/pl.cgi?580408+c");
 setPoints("Outbreak","first-paperback","Cover price unverified; Berkley first paperback Feb 1, 1988, ISBN 0-425-10687-X, 352 pp. — imprint is Berkley though PRH metadata now says Putnam; later uniform-redesign copies carry higher cover prices.","https://www.penguinrandomhouse.com/books/334619/outbreak-by-robin-cook/");
 setPoints("Mortal Fear","first-paperback","$4.95 cover; Berkley first paperback Feb 1989, 364 pp. Same ISBN reprinted Aug 1996 and Jul 1998 at higher prices, so price/number line, not ISBN alone, identifies the first.","https://www.isfdb.org/cgi-bin/title.cgi?19263+1");
 setPoints("Blindsight","first-paperback","Cover price unverified; Berkley first paperback Feb 1, 1993, ISBN 0-425-13619-1, 352 pp.; later printings under this ISBN were repriced/redesigned.","https://www.penguinrandomhouse.com/books/334975/blindsight-by-robin-cook/");
 setPoints("Chromosome 6","first-paperback","Cover price unverified; Berkley first paperback Apr 1998, ISBN 0425161242; page counts vary 456–484 across records, so check first-printing statement/number line.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?92+1510");
 setPoints("Bellevue","first-paperback","$24.00 cover; trade paperback Sep 9, 2025, about 5-3/16 × 8 in. — no US mass market exists, third title in Cook's trade track, with a Spasm teaser inside.","https://www.penguinrandomhouse.com/books/749074/bellevue-by-robin-cook/");
 setPoints("Manner of Death","first-paperback","$22.00 cover; trade paperback Sep 17, 2024, about 5-3/16 × 8 in. — no US mass market, second trade-track title, Bellevue teaser inside (not a cover banner).","https://www.penguinrandomhouse.com/books/730043/manner-of-death-by-robin-cook/");
 setPoints("Night Shift","first-paperback","$18.00 cover; trade paperback Sep 26, 2023, about 5-3/16 × 8 in. — first trade-track title, no US mass market; listings calling it mass market are mislabelled.","https://images1.penguinrandomhouse.com/cover/9780593717189");
 setPoints("Viral","first-paperback","$9.99 cover; mass market Jun 28, 2022, 512 pp. — Cook's last US mass-market paperback; from Night Shift on, US paperbacks are trade.","https://www.penguinrandomhouse.com/books/667077/viral-by-robin-cook/");
 setPoints("Genesis","first-paperback","Cover price unverified for the first printing (current list is higher); mass market Aug 4, 2020, 512 pp., ISBN 9780525542179 — check number line, as repriced later printings share the ISBN.","https://penguinrandomhouse.com/books/607784/genesis-by-robin-cook");
 setPoints("Pandemic","first-paperback","Cover price unverified for the first printing (current list is higher); mass market Aug 27, 2019, 544 pp. ISBN ending 5348 is the ebook, not a print edition.","https://www.penguinrandomhouse.com/books/isbn/9780525535355");
 setPoints("Charlatans","first-paperback","$9.99 cover; mass market Aug 7, 2018, 512 pp., about 4-3/16 × 7-1/2 in. despite the 0735 ISBN block; imprint shown as Putnam from here on.","https://www.penguinrandomhouse.com/books/549614/charlatans-by-robin-cook/");
 setPoints("Host","first-paperback","Cover price unverified for the first printing (current list is higher); Berkley mass market Jul 5, 2016, 464 pp., 0425 ISBN block — printed title page reads Berkley though PRH now lists Putnam; check number line.","https://www.penguinrandomhouse.com/books/317063/host-by-robin-cook/");
 setPoints("Cell","first-paperback","$9.99 cover; Berkley mass market Dec 2, 2014, 480 pp., 0425 block/title page Berkley despite PRH Putnam metadata; ISBN alone does not prove first printing.","https://www.penguinrandomhouseretail.com/book/?isbn=9780425136195");
 setPoints("Nano","first-paperback","Cover price unverified for the first printing (current list is higher); Berkley mass market Jul 2, 2013, 544 pp., 0425 block/title page Berkley; check number line against repriced printings.","https://penguinrandomhouse.com/books/311973/nano-by-robin-cook");
 setPoints("Death Benefit","first-paperback","$9.99 cover; Berkley first paperback printing Aug 7, 2012, 544 pp. (seller copy 530 pp. counted differently), 0425 block; current list price is much higher on later printings.","https://atlanticbooks.com/collections/college/products/death-benefit-9780425250365");
 setPoints("Cure","first-paperback","$9.99 cover; Berkley mass market Jul 26, 2011, 528 pp.; title-page scan for this ISBN reads “BERKLEY BOOKS / NEW YORK” despite PRH Putnam metadata.","https://www.penguinrandomhouse.com/books/307114/cure-by-robin-cook/");
 setPoints("Intervention","first-paperback","$9.99 cover; Berkley mass market Jun 29, 2010, 448 pp., 0425 block/title page Berkley; check number line.","http://www.penguinrandomhouse.com/books/302040/intervention-by-robin-cook/");
 setPoints("Foreign Body","first-paperback","$9.99 cover; Berkley mass market Jul 28, 2009, 528 pp., 4-1/4 × 7-1/2 in., 0425 block/title page Berkley; check number line.","https://www.penguinrandomhouse.com/books/302039/foreign-body-by-robin-cook");
 setPoints("Critical","first-paperback","$9.99 cover; Berkley premium taller mass market, first paperback Aug 26, 2008, 544 pp. — premium format, not trade, and not Putnam despite catalog metadata.","https://www.penguinrandomhouse.com/books/298209/critical-by-robin-cook/paperback/");
 setPoints("Seizure","first-paperback","$7.99 cover; Berkley first paperback Oct 5, 2004, 448 pp. Alternate Jan 2004 ISBN in retail data is an unused/duplicate record.","https://www.penguinrandomhouse.com/books/286684/seizure-by-robin-cook/");
 setPoints("Shock","first-paperback","$7.99 cover; Berkley first paperback Sep 2002, 352 pp.; later ISBN 9780307348104 is a reprint.","https://www.publishersweekly.com/9780399146008");
 setPoints("Terminal","first-paperback","$5.99 cover; Berkley first paperback Feb 1994, Don Brautigam cover, 370 pp. The 1996 ISBN/reissue and same-ISBN repriced printings are later.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?92+1510");
 setPoints("Vital Signs","first-paperback","Cover price unverified; “First Paperback Edition, First Printing February 1992,” Berkley, 352 pp., variant cover from the reprint. Copies bannered “author of Harmful Intent and Blindsight” at a higher spine price are later printings.","https://www.biblio.com/book/vital-signs-mass-market-paperback-cook/d/1523179566");
 setPoints("Coma","first-paperback","$2.50 cover; Signet E7881, Dec 1977, 309 pp. Movie tie-in ISBN 0-451-08202-8 is a separate later issue.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?9+1510");
 setPoints("Sphinx","first-paperback","$2.95 cover; Signet E9194, May 1980, Ron Walotsky cover, 313 pp. Revised “Sphinx: Movie Edition” (1981) and Signet 0-451-15949-7 are later.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?9+1510");
 setPoints("Fatal Cure","first-paperback","$6.99 cover; Berkley first paperback Feb 1995, 449 pp. (retail sometimes 464 pp.).","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?92+1510");
 setPoints("Contagion","first-paperback","Cover price unverified; Berkley first paperback Dec 1996, 496 pp., ISBN 0425155943; some retail records mislabel it a reissue.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?92+1510");
 setPoints("Invasion","first-hardcover","Cover price unverified; first trade hardcover, Macmillan UK, Nov 7, 1997, 393 pp. US was a Berkley paperback original Apr 1997; earlier US SFBC hardcover Aug 1997 is book-club, and its “First time in print!”/NBC jacket is not the Macmillan jacket.","https://www.abebooks.co.uk/Invasion-Cook-Robin-Macmillan/32539867932/bd");
 setPoints("Toxin","first-paperback","$7.99 cover; Berkley first paperback Feb 1999, 432 pp. (author site says 448 pp.).","https://robincook.com/product/toxin");
 setPoints("Vector","first-paperback","Cover price unverified; Berkley first paperback Jan 2000, 395 pp., first-printing listings under ISBN 0425172996; author site lists 416 pp.","https://robincook.com/product/vector");
 setPoints("Abduction","first-hardcover","£16.99 jacket; first trade hardcover, Macmillan UK, May 24, 2002, 409 pp. US was a Berkley paperback original Nov 2000; earlier US hardcover 2000 is book-club, not a trade first.","https://www.locusmag.com/index/yr2002/b11.htm");
 setPoints("Marker","first-paperback","$9.99 cover; Berkley premium taller mass market (about 7.5 in.), first paperback Jul 25, 2006, 658 pp. — first/only US paperback format, counted mass market not trade.","https://www.penguinrandomhouse.com/books/291321/marker-by-robin-cook/");
 setPoints("Crisis","first-paperback","$9.99 cover; Berkley premium taller mass market, first paperback Aug 7, 2007, viii+560 pp. UK Pan paperback Jul 2007 is not the US first.","https://www.penguinrandomhouse.com/books/298208/crisis-by-robin-cook/");
}
{
 const author="Stephen King";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("Carrie","original-candidate","$5.95 jacket price; “First Edition” stated on copyright page, gutter code P6 on p.199. Book-club issue (Aug 1975, catalog 1191) has no jacket price.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("'Salem's Lot","original-candidate","$8.95, then $7.95 jacket states; “First Edition” stated, gutter code Q37 on p.439. Three jackets: $8.95 “Father Cody” error (rare), price-clipped/$7.95 Cody, and $7.95 corrected to Father Callahan; Dec 1975 book-club issue is 405 pp.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Shining","original-candidate","$8.95 jacket price; “First Edition” stated, gutter code R49 on p.447, Dave Christensen jacket. Later printings keep the price but change the gutter code; book-club jackets are unpriced.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Rage","original-candidate","$19.95 jacket price; “First (Omnibus) Printing, October 1985” with number line 1 2 3 4 5 6 7 8 9. No standalone Rage hardcover exists — this four-novel Bachman omnibus is its first hardcover appearance.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Stand","original-candidate","$12.95 jacket price; “First Edition” stated, gutter code T39 on p.823, John Cayea jacket art. Book-club issue is catalog 2138 with unpriced jacket; the revised Complete & Uncut text is a separate 1990 edition.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Long Walk","original-candidate","$19.95 jacket price; “First (Omnibus) Printing, October 1985” with number line 1 2 3 4 5 6 7 8 9. No standalone Long Walk hardcover exists — this four-novel Bachman omnibus is its first hardcover appearance.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Dead Zone","original-candidate","$11.95 jacket price; “First published in 1979 by the Viking Press” standing alone on the copyright page, no number line, One Plus One Studio jacket. A number line or later-printing line means a reprint; book-club jackets are unpriced.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Firestarter","original-candidate","$35 signed limited issue, preceding the trade edition by about a month; the counted trade first is $13.95 with “First published in 1980 by the Viking Press” and no number line. Unpriced jacket = book club.","https://www.isfdb.org/cgi-bin/title.cgi?1940");
 setPoints("Cujo","original-candidate","$13.95 jacket price; “First published in 1981 by the Viking Press” standing alone, no number line, Steven Stroud jacket art. Later printings add a number line; book-club jackets are unpriced.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Roadwork","original-candidate","$19.95 jacket price; “First (Omnibus) Printing, October 1985” with number line 1 2 3 4 5 6 7 8 9. No standalone Roadwork hardcover exists — this four-novel Bachman omnibus is its first hardcover appearance.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Running Man","original-candidate","$19.95 jacket price; “First (Omnibus) Printing, October 1985” with number line 1 2 3 4 5 6 7 8 9. No standalone Running Man hardcover exists — this four-novel Bachman omnibus is its first hardcover appearance.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Christine","original-candidate","$16.95 jacket price; “First published in 1983 by the Viking Press,” no number line, first-issue flap code 04163083. The Grant signed limited followed in July 1983; unpriced jacket = book club.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Pet Sematary","original-candidate","$15.95 jacket price with 1183 code on rear flap; “First Edition” stated, gutter code Y38 on p.374. First jacket state lists Tabitha King’s “Caretakers” as 1982, second state as 1983.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Thinner","original-candidate","$12.95 jacket price; “First Printing, November 1984” with number line 1 2 3 4 5 6 7 8 9, credited to Richard Bachman only. Book-club jacket (catalog 6494) has no price.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("It","original-candidate","$22.95 jacket price; “First published in 1986 by Viking Penguin, Inc.” standing alone, no number line, Bob Giusti jacket art. Later printings add printing lines; book-club jackets are unpriced.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Misery","original-candidate","$18.95 jacket price; “First published in 1987 by Viking Penguin, Inc.” standing alone, no number line, Bob Giusti jacket. Unpriced jacket = book club.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Night Shift","original-candidate","$8.95 jacket price; “First Edition” stated, gutter code S52 on p.336, Fred Marcellino jacket. Book-club issue (catalog 2228) has an unpriced jacket.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Different Seasons","original-candidate","$16.95 jacket price; “First published in 1982 by the Viking Press” standing alone, no number line, Kinuko Y. Craft jacket art. The book club shares the copyright wording, so the priced jacket is the tell.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Talisman","original-candidate","$18.95 jacket price; “First published in 1984 by Viking Penguin, Inc.,” no number line, in two simultaneous jacket states with the author name in red or in gold. Grant signed limited followed in Feb 1985.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Dark Half","original-candidate","$21.95 jacket price; “First published in 1989 by Viking Penguin” with full number line 1 3 5 7 9 10 8 6 4 2. A line missing the 1 is a later printing.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Four Past Midnight","original-candidate","$22.95 jacket price; “First published in 1990 by Viking Penguin” with number line 10 9 8 7 6 5 4 3 2 1, Rob Wood jacket. First state has “SK” in gold on the front board; second state lacks the gold.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Needful Things","original-candidate","$24.95 jacket price (C$29.99); “First published in 1991 by Viking Penguin” with full number line 1 3 5 7 9 10 8 6 4 2, Rob Wood jacket with foil front element in the first state.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Gerald's Game","original-candidate","$23.50 jacket price; “First published in 1992 by Viking Penguin” with full number line 1 3 5 7 9 10 8 6 4 2, Rob Wood jacket.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Dolores Claiborne","original-candidate","$23.50 jacket price; “First published in 1993 by Viking Penguin” with full number line 1 3 5 7 9 10 8 6 4 2, Rob Wood jacket.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Nightmares & Dreamscapes","original-candidate","$27.50 jacket price; “First published in 1993 by Viking Penguin” with full number line 1 3 5 7 9 10 8 6 4 2, Rob Wood jacket.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Insomnia","original-candidate","$75 signed limited issue, preceding the trade edition; the counted trade first is $27.95 with “First published in 1994 by Viking Penguin,” full number line 1 3 5 7 9 10 8 6 4 2, and two jacket states with red/white reversed. The book club shares the number line — the priced jacket distinguishes it.","https://www.isfdb.org/cgi-bin/title.cgi?1710");
 setPoints("Rose Madder","original-candidate","$25.95 jacket price; “First published in 1995 by Viking Penguin” with full number line 1 3 5 7 9 10 8 6 4 2, George Kerrigan jacket, jacket code 0795.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Desperation","original-candidate","$75 limited issue (deluxe $175), Don Maitz art, preceding the trade edition; the counted trade first is $27.95 with “First published in 1996 by Viking Penguin,” number line 10 9 8 7 6 5 4 3 2 1, and Mark Ryden jacket.","https://www.isfdb.org/cgi-bin/title.cgi?3155");
 setPoints("Skeleton Crew","original-candidate","$18.95 jacket price; full number line 1 2 3 4 5 6 7 8 9 10, Don Brautigam monkey jacket, copyright page noting the Scream/Press limited. That signed limited followed in Oct 1985, after the trade first.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Tommyknockers","original-candidate","$19.95 jacket price; full number line 1 2 3 4 5 6 7 8 9 10 and “Permissions to come” on the copyright page. Two simultaneous jacket states, author name in red or in gold.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Dark Tower: The Gunslinger","original-candidate","$20 jacket price, with dual $20/$60 pricing on the first-issue jacket; “FIRST EDITION” stated, Michael Whelan illustrations, 10,000-copy trade issue. The 1984 second trade printing jacket shows the single $20 price; signed limited was $60, 500 numbered.","https://www.isfdb.org/cgi-bin/title.cgi?2165");
 setPoints("The Dark Tower: The Drawing of the Three","original-candidate","$35 jacket price; “FIRST EDITION” stated, Phil Hale jacket. Simultaneous signed limited was $100 (ISBN 0-937986-90-9).","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Dark Tower: The Waste Lands","original-candidate","$38 jacket price; “FIRST EDITION” stated, Ned Dameron jacket, red cloth. Signed limited (ISBN 0-937986-16-X) was simultaneous.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Dark Tower: Wizard and Glass","original-candidate","$45 jacket price; “First Edition” stated, Dave McKean jacket and plates, black cloth with gilt. Signed limited two-volume set was $175 (ISBN 1-880418-37-1), simultaneous.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Dark Tower: Wolves of the Calla","original-candidate","$35 jacket price; “FIRST TRADE EDITION” stated with full number line 1 3 5 7 9 10 8 6 4 2, Bernie Wrightson illustrations. Grant signed limited and artist editions were issued alongside, not as the trade first.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Dark Tower: Song of Susannah","original-candidate","$30 jacket price; “FIRST TRADE EDITION” stated with full number line 1 3 5 7 9 10 8 6 4 2, Darrel Anderson illustrations. Grant signed limited and artist editions were simultaneous.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Dark Tower","original-candidate","$35 jacket price; “FIRST TRADE EDITION” stated with full number line 1 3 5 7 9 10 8 6 4 2, Michael Whelan illustrations and illustrated endpapers. Grant signed limited and artist editions were simultaneous.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Regulators","original-candidate","$24.95 jacket price; “First Trade Printing, October 1996” with number line 10 9 8 7 6 5 4 3 2 1, credited to Richard Bachman, Mark Ryden jacket. Its jacket pairs with Desperation’s to form one image.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Black House","original-candidate","$28.95 jacket price; “First Trade Edition” stated with the Random House number line 2 4 6 8 9 7 5 3 — no 1, by design. Silver spine lettering and the priced jacket separate it from the gold-lettered, unpriced book club; Grant limited followed in 2002.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Blockade Billy","original-candidate","$25 jacket price; “First Edition” stated, Glen Orbik cover, first 10,000 copies shrinkwrapped with the William “Blockade Billy” Blakely baseball card. Second printing drops the card; Scribner’s later hardcover adds “Morality.”","https://www.cemeterydance.com/blockade-billy.html");
 setPoints("Gwendy's Button Box","original-candidate","$25 jacket price; “First Edition” stated, Ben Baldwin cover art, Keith Minnion interior art, cloth binding with hot-foil stamping. Signed limited/lettered are separate Lonely Road deluxe editions; the Nocturnal Reader’s Box club issue has an alternate cover.","https://www.cemeterydance.com/gwendys-button-box.html");
 setPoints("Carrie","first-paperback","$1.75 cover price; Signet E6410, first-printing number line running 1–9, early copies with no ISBN. Cover art carries no title or author text.","https://www.isfdb.org/cgi-bin/title.cgi?766");
 setPoints("'Salem's Lot","first-paperback","$1.95 cover price; Signet J7112, Jim Plumeri art — black embossed face with a red blood drop and no title or author text.","https://www.isfdb.org/cgi-bin/title.cgi?1272");
 setPoints("The Shining","first-paperback","$2.50 cover price; Signet E7872, silver-foil mirror cover billed “Author of Carrie and ’Salem’s Lot.” The $2.95 1980 printing and movie-era printings are later states.","https://www.isfdb.org/cgi-bin/title.cgi?1234");
 setPoints("Night Shift","first-paperback","$2.50 cover price; Signet E8510, “First Signet Printing, February, 1979,” Don Brautigam bandaged-hand/eyes cover. Same ISBN was reused for later printings, so check the number line.","https://www.isfdb.org/cgi-bin/title.cgi?36906");
 setPoints("The Stand","first-paperback","$2.95 cover price; Don Brautigam black cover with crow/face and glowing red-orange eyes, billed “From the author of The Shining & The Dead Zone.” Same ISBN reused at higher prices — the $4.50 state carries ISBN 0-451-12159-7.","https://www.isfdb.org/cgi-bin/title.cgi?1148");
 setPoints("The Dead Zone","first-paperback","$3.50 cover price; Signet E9338, “First Signet Printing, August, 1980” with number line starting at 1, One Plus One Studio roulette-wheel cover. Movie tie-in covers are later.","https://www.isfdb.org/cgi-bin/title.cgi?2136");
 setPoints("Firestarter","first-paperback","$3.95 cover price; Signet E9964, white/cream cover background billed “#1 From the Author of The Dead Zone.” Black-background and F9964 “Cujo” states, the 1984 ISBN, and movie tie-ins are later.","https://www.isfdb.org/cgi-bin/title.cgi?1940");
 setPoints("Cujo","first-paperback","$3.95 cover price; Signet AE1729, “First Signet Printing, August 1982” with full number line, Steven Stroud snarling-dog cover billed “From the Author of Firestarter.” Movie tie-in printings followed in 1983.","https://www.isfdb.org/cgi-bin/title.cgi?2292");
 setPoints("Different Seasons","first-paperback","$3.95 cover price (Canada $4.95); Signet AE2434, issued in four simultaneous color variants — blue, yellow, orange, and green. All four are first-printing states.","https://www.isfdb.org/cgi-bin/title.cgi?36905");
 setPoints("Christine","first-paperback","$3.95 cover price; Signet AE2837. The AE2838 issue a month later, with a movie-photo insert, is the tie-in variant, not the first paperback.","https://www.isfdb.org/cgi-bin/title.cgi?2241");
 setPoints("Pet Sematary","first-paperback","$4.50 cover price (Canada $4.95); Signet AE3237, Linda Fennimore cover art. The simultaneous Canadian first printing’s number line starts at 2.","https://www.isfdb.org/cgi-bin/title.cgi?1396");
 setPoints("It","first-paperback","$4.95 cover price (C$5.95); Signet AE4951, “First Signet Printing, September, 1987,” first printing by number line, Bob Giusti paper-boat/storm-drain cover.","https://www.isfdb.org/cgi-bin/pl.cgi?18774");
 setPoints("Misery","first-paperback","$4.95 cover price (C$6.95); Signet AE5355, “First Signet Printing, June 1988.” Early printings carry the step-back Misery’s Return insert.","https://www.isfdb.org/cgi-bin/pl.cgi?425813");
 setPoints("Skeleton Crew","first-paperback","$4.95 cover price (Canada $5.95); Signet AE4293, monkey cover billed “Nationwide Bestseller.” Later ISBN 9780451223296 reuses the art in stock images.","https://www.isfdb.org/cgi-bin/title.cgi?36904");
 setPoints("The Tommyknockers","first-paperback","$5.95 cover price (C$6.95); Signet AE5660, “First Signet Printing, November 1988.” ISBN 0-451-15981-0 at the same date and price is the international edition.","https://isfdb.org/cgi-bin/title.cgi?987");
 setPoints("The Dark Half","first-paperback","$5.95 cover price (C$7.95); “First Signet Printing, October 1990,” Don Brautigam cover.","https://www.isfdb.org/cgi-bin/pl.cgi?625279");
 setPoints("Needful Things","first-paperback","$6.99 cover price (C$7.99); Signet AE7281, “First Signet Printing, July 1992,” metallic embossed lettering.","https://www.isfdb.org/cgi-bin/title.cgi?1481");
 setPoints("Gerald's Game","first-paperback","$6.99 cover price; “First Signet Printing, July 1993,” red cover with gold embossed title and Rob Wood handcuff/bedpost art.","https://www.isfdb.org/cgi-bin/pl.cgi?425837");
 setPoints("Dolores Claiborne","first-paperback","$6.99 cover price (C$7.99); Signet AE7709, “First Signet Printing, December 1993,” Don Brautigam cover, with a new King foreword exclusive to this edition.","https://www.isfdb.org/cgi-bin/pl.cgi?10528");
 setPoints("Rage","first-paperback","$1.50 cover price; Signet W7645 paperback original as Richard Bachman, “First Signet Printing, September, 1977” with number line 1 2 3 4 5 6 7 8 9. The only standalone edition.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Long Walk","first-paperback","$1.95 cover price (Canadian $2.25); Signet J8754 paperback original as Richard Bachman, “First Signet Printing, July, 1979” with number line 1 2 3 4 5 6 7 8 9.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Roadwork","first-paperback","$2.25 cover price; Signet 451-E9668 paperback original as Richard Bachman, number line 1 2 3 4 5 6 7 8 9.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Running Man","first-paperback","$2.50 cover price; Signet 451-AE1508 paperback original as Richard Bachman, “First Printing May 1982” with number line 1 2 3 4 5 6 7 8 9.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Dark Tower: The Gunslinger","first-paperback","$4.95 cover price; first US mass market, full number line. The earlier Plume trade paperback ($10.95, Sep 1988) was the first paperback of any kind.","https://www.isfdb.org/cgi-bin/title.cgi?2165");
 setPoints("The Talisman","first-paperback","$4.95 cover price (Canada $6.50); Berkley mass market, black cover with red STEPHEN KING / pale THE TALISMAN / red PETER STRAUB and shattered-glass graphic, billed “Sensational #1 Bestseller.”","https://www.isfdb.org/cgi-bin/title.cgi?1050");
 setPoints("Thinner","first-paperback","$4.50 cover price (Canada $4.95); Signet AE3796, already credited “Stephen King writing as Richard Bachman” with red handprint — the Bachman-only credit is the hardcover state. Canadian first printing’s number line starts at 2; ISBN 0-451-16134-3 is a reprint.","https://www.isfdb.org/cgi-bin/title.cgi?513");
 setPoints("The Dark Tower: The Drawing of the Three","first-paperback","$5.95 cover price (C$6.95); Signet AE6352, “First Signet Printing, January 1990.” The Plume trade paperback ($12.95, Mar 1989) was the first paperback of any kind.","https://www.isfdb.org/cgi-bin/pl.cgi?8984");
 setPoints("Four Past Midnight","first-paperback","$6.99 cover price (C$7.99); “First Signet Printing, September 1991,” first printing by number line.","https://www.isfdb.org/cgi-bin/pl.cgi?432099");
 setPoints("The Dark Tower: The Waste Lands","first-paperback","$6.99 cover price; “First Signet Printing, January 1993.” The Plume trade paperback ($15.00, Jan 1992) was the first paperback of any kind.","https://www.isfdb.org/cgi-bin/title.cgi?2163");
 setPoints("Nightmares & Dreamscapes","first-paperback","$6.99 cover price (C$8.99); “First Signet Printing, September 1994,” number line 10 to 1.","https://www.isfdb.org/cgi-bin/pl.cgi?425840+c");
 setPoints("Insomnia","first-paperback","$7.50 cover price (C$8.99); Signet AE8496, “First Signet Printing, September 1995,” full number line.","https://www.isfdb.org/cgi-bin/pl.cgi?18311+c");
 setPoints("Rose Madder","first-paperback","$7.50 cover price; “First Signet Printing, June 1996,” first printing by number line, Mark Geyer frontispiece.","https://www.isfdb.org/cgi-bin/pl.cgi?28512");
 setPoints("Desperation","first-paperback","$7.99 cover price (C$9.99); “First Signet Printing, August 1997,” John Jude Palencar cover. ISBN 0-451-19191-9 is the international edition.","https://www.isfdb.org/cgi-bin/pl.cgi?425885");
 setPoints("The Regulators","first-paperback","$7.99 cover price; “First Signet Printing, September 1997,” John Jude Palencar cover, embossed cover with step-back. ISBN 0-451-19192-7 is the international edition.","https://www.isfdb.org/cgi-bin/title.cgi?187971");
 setPoints("The Dark Tower: Wizard and Glass","first-paperback","$7.99 cover price; “First Signet Printing, November 1998.” The Plume trade paperback (Nov 1997) was the first paperback of any kind.","https://www.isfdb.org/cgi-bin/title.cgi?2164");
 setPoints("Black House","first-paperback","$7.99 cover price; “First Ballantine Mass Market Domestic Edition.” The May 2002 ISBN 0-345-45121-X is the export issue, not the domestic first.","https://www.isfdb.org/cgi-bin/pl.cgi?657436");
 setPoints("The Dark Tower: Wolves of the Calla","first-paperback","$9.99 cover price; extra-tall premium rack format, Cliff Nielsen cover. The Scribner trade paperback ($18.95, Jan 2005) preceded the mass market.","https://www.isfdb.org/cgi-bin/pl.cgi?605071");
 setPoints("The Dark Tower: Song of Susannah","first-paperback","$9.99 cover price; extra-tall premium rack format. The Scribner trade paperback ($16.95, Apr 2005) preceded the mass market.","https://www.locusmag.com/index/yr2006/b28.htm");
 setPoints("The Dark Tower","first-paperback","$9.99 cover price; oversized premium paperback. The Scribner trade paperback ($18.95, Nov 2005) preceded the mass market.","https://www.locusmag.com/index/yr2006/b28.htm");
 setPoints("Gwendy's Button Box","first-paperback","$14.99 cover price at issue (later $17.99); “First Gallery Books trade paperback edition.” No mass-market edition exists.","https://www.isfdb.org/cgi-bin/title.cgi?2167503");
}
{
 const author="Stephen King";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("Gwendy's Final Task","original-candidate","$28.00 jacket price; “First Edition” on copyright page, no number line; cloth binding with hot-foil stamping, Ben Baldwin jacket, Keith Minnion interiors. Signed/limited states are separate deluxe issues; the Gallery trade paperback followed.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Bag of Bones","original-candidate","$28.00 jacket price; no edition statement — first printing identified by the full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings) alone. Orange boards with cream cloth spine, John Fontana jacket. Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Girl Who Loved Tom Gordon","original-candidate","$16.95 jacket price; no edition statement — first printing identified by the full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings) alone. Small-format Scribner issue, jacket by Shasti O'Leary. Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Hearts in Atlantis","original-candidate","$28.00 jacket price; no edition statement — first printing identified by the full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings) alone. Jacket by Phil Heffernan. Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Dreamcatcher","original-candidate","$28.00 jacket price; no edition statement — first printing identified by the full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings) alone. Book-club copies lack the printed jacket price and run smaller. The 2003 movie tie-in paperback is a later, separate issue.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("From a Buick 8","original-candidate","$28.00 jacket price; no edition statement — first printing identified by the full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings) alone. Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Everything's Eventual","original-candidate","$28.00 jacket price; no edition statement — first printing identified by the full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings) alone. Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Cell","original-candidate","$26.95 jacket price; no edition statement — first printing identified by the full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings) alone. Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Lisey's Story","original-candidate","$28.00 jacket price; no edition statement — first printing identified by the full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings) alone. Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Blaze","original-candidate","$25.00 jacket price; “First Scribner hardcover edition June 2007” on copyright page with number line “1 2 3 4 5 6 7 8 9 10”; published as by Richard Bachman. Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Duma Key","original-candidate","$28.00 jacket price; “First Scribner hardcover edition January 2008” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Just After Sunset","original-candidate","$28.00 jacket price; “First Scribner hardcover edition November 2008” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Under the Dome","original-candidate","$35.00 jacket price; “First Scribner hardcover edition November 2009” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Jacket art direction by Rex Bonomelli; a very thick 1,074-page trade issue — book-club copies are noticeably smaller and unpriced on the jacket.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Full Dark, No Stars","original-candidate","$27.99 jacket price; “First Scribner hardcover edition November 2010” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Some listings round the price to $27.95; the jacket itself reads $27.99.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("11/22/63","original-candidate","$35.00 jacket price; “First Scribner hardcover edition November 2011” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Red boards with black backstrip; simultaneous signed limited of 1,000 had a variant jacket and is a separate issue. Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Dark Tower: The Wind Through the Keyhole","original-candidate","$75.00 issue price; Grant Artist Edition of 5,000 signed by Jae Lee only, in stamped slipcase, with limitation page and Jae Lee illustrations (6 color, 11 black-and-white) absent from the trade. The 800-copy Deluxe signed by King and Lee in traycase is the higher state; Scribner's $27.00 trade hardcover followed two months later.","https://www.isfdb.org/cgi-bin/title.cgi?1388080");
 setPoints("Doctor Sleep","original-candidate","$30.00 jacket price; “First Scribner hardcover edition September 2013” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Cemetery Dance signed/limited editions followed and are separate issues. Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Mr. Mercedes","original-candidate","$30.00 jacket price; “First Scribner hardcover edition: June 2014” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Revival","original-candidate","$30.00 jacket price; “First Scribner hardcover edition: November 2014” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Finders Keepers","original-candidate","$30.00 jacket price; “First Scribner hardcover edition: June 2015” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Bazaar of Bad Dreams","original-candidate","$30.00 jacket price; “First Scribner hardcover edition: November 2015” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). First print appearance of the revised “UR.” Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("End of Watch","original-candidate","$30.00 jacket price; “First Scribner hardcover edition: June 2016” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Sleeping Beauties","original-candidate","$32.50 jacket price; “First Scribner hardcover edition: November 2017” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Co-written with Owen King; Cemetery Dance illustrated limiteds came later. Note the statement month reads November though publication was late September.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Outsider","original-candidate","$30.00 jacket price; “First Scribner hardcover edition: May 2018” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Elevation","original-candidate","$19.95 jacket price; “First Scribner hardcover edition October 2018” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Small-format novella issue (about 5½ × 7¼ in.), not a full-size novel trim.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Institute","original-candidate","$30.00 jacket price; “First Scribner hardcover edition September 2019” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("If It Bleeds","original-candidate","$30.00 jacket price; “First Scribner hardcover edition May 2020” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Statement month reads May though publication was April 21. Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Billy Summers","original-candidate","$30.00 jacket price; “First Scribner hardcover edition August 2021” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Fairy Tale","original-candidate","$32.50 jacket price; “First Scribner hardcover edition September 2022” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Holly","original-candidate","$30.00 jacket price; “First Scribner hardcover edition September 2023” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("You Like It Darker","original-candidate","$30.00 jacket price; “First Scribner hardcover edition May 2024” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Book-club copies lack the printed jacket price and run smaller.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Green Mile","original-candidate","$25.00 jacket price; “First Scribner edition 2000” on copyright page; jacket by John Fontana. This collected hardcover follows the 1996 six-part Signet serial — it is the first hardcover, not the first edition of the text.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("The Colorado Kid","original-candidate","$50.00 (£25) issue price; unsigned state, 3,333 copies with Edward Miller jacket and interiors — the J.K. Potter and Glenn Chadbourne states (own ISBNs) are equal firsts. Artist-signed, slipcased signed, and lettered states are higher issues; the 2010 reprint uses a single ISBN for all three covers and drops the interior art.","https://stephenkingcollector.com/uklimited/coloradokid.html");
 setPoints("Joyland","original-candidate","$40.00 issue price; unsigned gift state of 1,500 with limitation page, Robert McGinnis jacket (different from the paperback), nine McGinnis plates and park map. Numbered/signed 724 at $75 and lettered 26 at $200 in traycase are higher states; the paperback original preceded it by a week.","https://stephenking.com/works/limited/joyland.html");
 setPoints("Later","original-candidate","$50.00 issue price; unsigned state of 2,500, Gregory Manchess jacket (different from Paul Mann's paperback cover), Rob Gale illustrations and mapback. Numbered/signed 374 and lettered 26 are higher states; no trade hardcover exists.","https://stephenking.com/works/limited/later.html");
 setPoints("Other Worlds Than These","original-candidate","$35.00 jacket price; illustrated with thirty-six black-and-white illustrations by Gabriel Rodriguez, 704 pages as published (early listings said 624). First-printing statement/number line not yet documented in collector references — identify for now by the priced jacket and October 2026 Scribner issue.","https://flyleafbooks.com/book/9781668233092?ic_referral=TMqypxtFiuWi3a9n-jJSq21BhSoUUBz9efdIwWkdgngwMy_p_S77L6NHsm5wuhxKjvwOfKbRbqPMjtQ0m1oeI5psKVhm5i9Jan0WLqla");
 setPoints("Cycle of the Werewolf","original-candidate","$28.95 jacket price; oversize quarto (8¾ × 11¼ in.) trade issue, orange jacket, Berni Wrightson illustrations throughout, no limitation page or signatures. The signed limited (ISBN 0-9603828-1-X) at $100 is the higher state; this trade ISBN ending -2-8 is the common first.","https://stephenking.com/works/limited/cycle-of-the-werewolf.html");
 setPoints("Cycle of the Werewolf","first-paperback","$8.95 cover price; Signet 451-XE211 trade paperback (Canada $9.95), Wrightson art retained; no mass-market edition exists. Some first-printing copies carry a publisher-applied “Silver Bullet” movie tie-in sticker — a state of this printing, not a separate edition.","https://studylib.net/doc/28486009/justin-brooks---stephen-king-a-primary-bibliography--2013-");
 setPoints("The Eyes of the Dragon","original-candidate","$18.95 jacket price; “First published in 1987 by Viking Penguin, Inc.” on copyright page, no number line; green boards, cream quarter binding, green endpapers, David Palladini illustrations. The embossed dragon-scale jacket texture is the first-printing point — the large second run lacks it. True first publication was the 1984 Philtrum Press signed limited, slipcased without jacket.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("UR","original-candidate","No cover price — Kindle e-book original (February 2009), never issued as a standalone print hardcover or paperback. The heavily revised print text in The Bazaar of Bad Dreams (2015) is not a standalone edition of “UR.”","https://www.isfdb.org/cgi-bin/title.cgi?1848105");
 setPoints("The Dark Man","original-candidate","$25.00 jacket price; landscape-format illustrated-poem trade hardcover. The slipcased state at $49.95 (first 5,000) has a different blue house/tree jacket and is a separate state, not this issue.","https://www.cemeterydance.com/the-dark-man-an-illustrated-poem.html");
 setPoints("Never Flinch","original-candidate","$32.00 jacket price; “First Scribner hardcover edition May 2025” on copyright page with full number line “1 3 5 7 9 10 8 6 4 2” (the 1 present = first printing; it drops on later printings). Book-club copies lack the printed jacket price and run smaller.","https://www.stephenking1sts.com/product/never-flinch-united-states/");
 setPoints("The Eyes of the Dragon","first-paperback","$4.50 cover price; Signet AE5125 (Canada $5.95), dark teal/green dragon cover; look for the stated first Signet printing with a full number line including 1. Later Signet reprints raise the price and drop the 1.","https://www.isfdb.org/cgi-bin/title.cgi?764");
 setPoints("The Green Mile","first-paperback","$2.99 cover price (Part 6 $3.99); each of the six Signet installments states “First Printing, [month], 1996” (March through August) with number line “10 9 8 7 6 5 4 3 2 1.” The September boxed set and 1997 Plume one-volume trade paperback are later collected issues.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Bag of Bones","first-paperback","$7.99 cover price; “First Pocket Books printing June 1999” with number line running 10 to 1; Tom Hallman cover and a new author's note at the end. Later printings keep the statement but drop the 1.","https://www.isfdb.org/cgi-bin/pl.cgi?3543");
 setPoints("The Girl Who Loved Tom Gordon","first-paperback","$6.99 cover price; first Pocket Books printing (February 2000), Lisa Litwack cover; look for the stated first printing with a full number line including 1.","https://www.isfdb.org/cgi-bin/title.cgi?20335");
 setPoints("Hearts in Atlantis","first-paperback","$7.99 cover price; “First Pocket Books printing August 2000” with full number line “10 9 8 7 6 5 4 3 2 1”; Tom Hallman cover. The 2001 movie tie-in is a different ISBN with film art.","https://isfdb.org/cgi-bin/pl.cgi?16682");
 setPoints("Dreamcatcher","first-paperback","$7.99 cover price; “First Pocket Books printing December 2001” with a full number line including 1. Reject the 2003 movie tie-in (different ISBN, film banner art).","https://www.abebooks.com/9780743436274/Dreamcatcher-King-Stephen-074343627X/plp");
 setPoints("From a Buick 8","first-paperback","$7.99 cover price; first Pocket Books printing (late 2003) with a full number line including 1. Traps: a July 2003 export issue and a 2005 $5.99 reissue under different ISBNs.","https://isfdb.org/cgi-bin/title.cgi?22280");
 setPoints("Everything's Eventual","first-paperback","$7.99 cover price; first Pocket Books printing (January 2003) with a full number line including 1. The 2005 $5.99 reissue and later trade/movie states are separate issues.","https://www.locusmag.com/2003/Monitor/NewInPaperback01a.html");
 setPoints("The Colorado Kid","first-paperback","$5.99 cover price; Hard Case Crime HCC-013 paperback original, Glen Orbik cover; no edition statement or number line — the first printing is told by the back-cover supplemental UPC code “50599” (later printings read “05584”) and the running head on page 159 erroneously reading “Grifter's Game.”","https://www.11scribes.com/books/the-colorado-kid");
 setPoints("Cell","first-paperback","$9.99 cover price; first Pocket Star printing (late 2006) in the tall premium rack format, full number line including 1.","https://www.locusmag.com/index/yr2006/b28.htm");
 setPoints("Lisey's Story","first-paperback","$9.99 cover price; first Pocket Books printing (June 2007) in the tall premium rack format, full number line including 1.","https://www.thriftbooks.com/w/liseys-story_stephen-king/284664/?isbn=1416523359");
 setPoints("Blaze","first-paperback","$9.99 cover price; “First Pocket Books paperback edition February 2008” with number line running 10 to 1 (Canada $12.99), as by Richard Bachman, with the novelette “Memory” noted on the back cover. Reject the January 2008 export issue.","https://isfdb.org/cgi-bin/pl.cgi?325721");
 setPoints("Duma Key","first-paperback","$9.99 cover price; first Pocket Books printing (fall 2008) in the tall premium rack format, full number line including 1. Reject the Canadian/export issue under a different ISBN.","https://www.isfdb.org/cgi-bin/title.cgi?72203");
 setPoints("Just After Sunset","first-paperback","$9.99 cover price; first Pocket Books printing (September 2009) in the tall premium rack format, full number line including 1.","https://www.thriftbooks.com/w/just-after-sunset-by-stephen-king/246632/all-editions/");
 setPoints("Under the Dome","first-paperback","$8.99 cover price; per part — the mass market was split in two (Part 1 February 2014, Part 2 March 2014, separate ISBNs), each a first Pocket printing with full number line including 1. The Gallery trade paperback (2010, $19.99) was the first paperback overall; the single-volume mass market did not arrive until 2017.","https://www.fictiondb.com/book/under-the-dome~stephen-king~257392.htm");
 setPoints("Full Dark, No Stars","first-paperback","$9.99 cover price; first Pocket Books printing (September 2011) in the tall premium format, full number line including 1; the Gallery trade paperback (May 2011) preceded it. Reject the July 2011 export issue.","https://www.bookweb.org/national-indie-bestsellers_extended-mass-market/2011-11-03%2000%3A00%3A00");
 setPoints("11/22/63","first-paperback","$9.99 cover price; first Pocket Books paperback edition (February 2016), first printing by number line including 1; the Gallery trade paperback (2012) was the first paperback overall.","https://www.isfdb.org/cgi-bin/pl.cgi?547923+f");
 setPoints("The Dark Tower: The Wind Through the Keyhole","first-paperback","$9.99 cover price; first Pocket Books printing (February 2013) in the tall premium format, Cliff Nielsen art, full number line including 1; the Gallery trade paperback (November 2012, $16.00) preceded it.","https://www.isfdb.org/cgi-bin/title.cgi?1388080");
 setPoints("Joyland","first-paperback","$7.99 cover price; at issue (price later raised to $9.99) — first mass-market printing (May 2014), full number line including 1. The true first is the 2013 trade paperback original, HCC-112 at $12.95, Glen Orbik cover; later covers add a red “#1 New York Times Bestseller!” band.","https://www.penguinrandomhouse.com/books/223361/joyland-by-stephen-king/");
 setPoints("Doctor Sleep","first-paperback","$11.99 cover price; list at issue — first Pocket Books mass-market printing (July 2016), full number line including 1; the Scribner/Gallery trade paperback (June 2014) was the first paperback overall. Some checklists misstate the price as $9.99.","https://broadwaybooks.net/book/9781451698862");
 setPoints("Mr. Mercedes","first-paperback","$9.99 cover price; at issue (later list $11.99) — first US mass market (December 2015), tall rack format, full number line including 1; a trade paperback preceded it earlier in 2015.","https://www.abebooks.com/9781501125607/Mr-Mercedes-Novel-Stephen-King-1501125605/plp");
 setPoints("Revival","first-paperback","$9.99 cover price; at issue — first US domestic mass market (November 2017), full number line including 1. The 2015 trade paperback preceded it, and a 2015 Pocket issue under another ISBN is the export edition.","https://www.abebooks.com/9781501168901/Revival-Novel-King-Stephen-1501168908/plp");
 setPoints("Finders Keepers","first-paperback","$9.99 cover price; at issue (later $11.99) — “First Pocket Books paperback edition” (March 2016), tall rack format, full number line including 1.","https://www.abebooks.com/9781501100123/Finders-Keepers-Paperback-Stephen-King-1501100122/plp");
 setPoints("The Bazaar of Bad Dreams","first-paperback","$9.99 cover price; first US mass market (October 2016), full number line including 1.","https://www.abebooks.com/9781501127878/Bazaar-Bad-Dreams-Stories-King-150112787X/plp");
 setPoints("End of Watch","first-paperback","$9.99 cover price; at issue — first US mass market (March 2017), full number line including 1.","https://pictures.abebooks.com/isbn/9781501134135-us.jpg");
 setPoints("Sleeping Beauties","first-paperback","$19.99 cover price; first US paperback (September 2018), trade format — no US domestic mass market exists. Mass-market-looking copies under other ISBNs (2018, 2020) are export editions.","https://www.isfdb.org/cgi-bin/title.cgi?2236614+1");
 setPoints("The Outsider","first-paperback","$9.99 cover price; at issue — first US domestic mass market (June 2020), full number line including 1; the 2019 trade paperback preceded it and an export mass market under another ISBN should be rejected.","https://pictures.abebooks.com/isbn/9781501180996-us.jpg");
 setPoints("Elevation","first-paperback","$14.00 cover price; first paperback (November 2019), trade format; no mass-market edition exists for this short novella.","https://pictures.abebooks.com/isbn/9781982102326-us.jpg");
 setPoints("The Institute","first-paperback","$9.99 cover price; at issue — first US mass market (June 2021), tall rack format, full number line including 1; the 2020 trade paperback preceded it.","https://www.biblio.com/9781982110574");
 setPoints("If It Bleeds","first-paperback","$9.99 cover price; at issue (now $11.99) — first US mass market (July 2022), full number line including 1; the 2021 trade paperback preceded it.","https://www.abebooks.com/9781982138004/Bleeds-Harrigans-Phone-Life-Chuck-1982138009/plp");
 setPoints("Later","first-paperback","$14.95 cover price; Hard Case Crime HCC-147 paperback original, Paul Mann cover; “First Hard Case Crime edition: March 2021” on copyright page. This — not the limited hardcover — is the true first edition.","https://stephenking.com/other/identifying_first_editions.pdf");
 setPoints("Billy Summers","first-paperback","$10.99 cover price; at issue — first US mass market (June 2023), full number line including 1; the 2022 trade paperback preceded it.","https://pictures.abebooks.com/isbn/9781668010129-us.jpg");
 setPoints("Gwendy's Final Task","first-paperback","$17.99 cover price; first paperback (May 2022), Gallery trade format; no mass-market edition exists. The Cemetery Dance hardcover is the true first.","https://pictures.abebooks.com/isbn/9781982191559-us.jpg");
 setPoints("Fairy Tale","first-paperback","$10.99 cover price; at issue — first US mass market (June 2024), full number line including 1; the 2023 trade paperback preceded it.","https://pictures.abebooks.com/isbn/9781668052679-us.jpg");
 setPoints("Holly","first-paperback","$11.99 cover price; first US mass market (July 2025), tall rack format, full number line including 1; the September 2024 trade paperback preceded it.","https://pictures.abebooks.com/isbn/9781668087824-us.jpg");
 setPoints("You Like It Darker","first-paperback","$20.00 cover price; first US paperback (September 2025), trade format, adding the bonus story “The Music Room”; no US domestic mass market traced — a similar ISBN is the ebook, not a mass market.","https://www.isfdb.org/cgi-bin/pl.cgi?1065342");
 setPoints("Never Flinch","first-paperback","$20.00 cover price; first US paperback (May 2026), trade format. A 2026 Pocket mass-market-looking issue under another ISBN is the export edition, not a US mass market.","https://bnccatalist.ca/ViewTitle.aspx?id=88371059");
}
{
 const author="Thomas N. Scortia";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("What Mad Oracle?","original-candidate","50¢ cover price; Regency RB 111, paperback original December 1961, 159 pp., cover credited W. J. Smith (ISFDB/SFE) or W. A. Smith (checklists) — unresolved. No hardcover traced.","https://www.bolerium.com/pages/books/335515/thomas-n-scortia/what-mad-oracle-a-novel-of-the-world-as-it-is");
 setPoints("Artery of Fire","original-candidate","$4.95 jacket price; “First Edition” stated, Richard Schneider jacket, 181 pp., ISBN 0385086598, expanded from March 1960 magazine novella. Doubleday gutter code corroborates; book-club copies unpriced/blind-stamped.","https://www.abebooks.com/9780385086592/Artery-fire-Scortia-Thomas-N-0385086598/plp");
 setPoints("Earthwreck!","original-candidate","95¢ cover price; Fawcett Gold Medal M2963, paperback original May 1974, 224 pp., wraparound John Berkey cover. Trap: 1981 Fawcett reissue $2.50, Wayne Barlowe art, Gold Crew banner.","https://x.sf-encyclopedia.com/gal/Scortia-Earthwreck.jpg");
 setPoints("The Glass Inferno","original-candidate","$7.95 jacket price; stated first edition, May 1974, Shig Ikeda jacket, 435 pp., ISBN 0385051476, no film banner (predates Dec 1974 film), with Frank M. Robinson. Trap: 1975 book-club edition, same jacket, 375 pp., no price.","https://pictures.abebooks.com/isbn/9780385051477-us-300.jpg");
 setPoints("The Prometheus Crisis","original-candidate","$8.95 jacket price; “First Edition” stated, William Maughan cover, 321 pp., ISBN 0385096534, with Frank M. Robinson. Trap: 1976 book-club edition, same art, 275 pp., no price.","https://www.bookstellyouwhy.com/pages/books/107018/thomas-n-scortia-frank-m-robinson/the-prometheus-crisis-1st-edition-1st-printing");
 setPoints("Caution! Inflammable!","original-candidate","$5.95 jacket price; “First Edition” stated, July 1975, One Plus One Studio jacket, 228 pp., ISBN 0385028199, introduction by Theodore Sturgeon. Often misdated 1976, the paperback year.","https://pictures.abebooks.com/isbn/9780385028196-us.jpg");
 setPoints("The Nightmare Factor","original-candidate","$10.00 jacket price; Doubleday first, February 1978, Fred Marcellino jacket, 335 pp., ISBN 0385114621, with Frank M. Robinson. Book-club copies unpriced; gutter code corroborates.","https://pictures.abebooks.com/inventory/32537949862.jpg");
 setPoints("The Gold Crew","original-candidate","$11.95 jacket price; Warner first, May 1980, Paul Alexander cover, 435 pp., ISBN 0446512028, no Stephen King blurb (that is the paperback), with Frank M. Robinson.","https://www.rarebookcellar.com/pages/books/196571/frank-m-robinson-thomas-n-scortia/the-gold-crew");
 setPoints("The Best of Thomas N. Scortia","original-candidate","$11.95 jacket price; “First Edition” stated, July 1981, Robert Aulicino jacket, 244 pp., ISBN 0385146957, edited by George Zebrowski. No paperback traced.","https://pictures.abebooks.com/isbn/9780385146951-us.jpg");
 setPoints("Blow Out!","original-candidate","$16.95 jacket price; Franklin Watts first, April 1987, Lawrence Ratzkin jacket, full number line to 1, 393 pp., ISBN 0531150305. Posthumous, completed by Frank M. Robinson; cover styles title Blow-Out!.","https://pictures.abebooks.com/inventory/30582394125.jpg");
 setPoints("The Glass Inferno","first-paperback","$1.75 cover price; Pocket first paperback, December 1974, ISBN 0671787683, 424 pp., issued as Towering Inferno tie-in from the start — film banner is original to this edition, not a later reissue tell.","https://pictures.abebooks.com/isbn/9780671787684-us-300.jpg");
 setPoints("The Prometheus Crisis","first-paperback","$1.95 cover price; Bantam first paperback, August 1976, ISBN 0553027700, 418 pp., die-cut oval cover. Traps: 1979 Bantam reissues under new ISBNs.","https://pictures.abebooks.com/inventory/30819975134.jpg");
 setPoints("The Nightmare Factor","first-paperback","$2.50 cover price; Bantam first paperback, January 1979, ISBN 0553123815, 337 pp., first printing stated on traced copies.","https://pictures.abebooks.com/isbn/9780553123814-us-300.jpg");
 setPoints("The Gold Crew","first-paperback","$2.95 cover price; Warner 83-522, first US paperback March 1981, ISBN 0446835226, 435 pp., Stephen King Firestarter blurb, first printing by number line. Trap: UK Grafton design with red top band.","https://pictures.abebooks.com/isbn/9780446835220-us-300.jpg");
 setPoints("Artery of Fire","first-paperback","95¢ cover price; Popular Library 00535, first paperback December 1973 (1972 is copyright year), 238 pp., Paul Lehr cover, uncredited.","https://www.isfdb.org/cgi-bin/titlecovers.cgi?22928");
 setPoints("Caution! Inflammable!","first-paperback","$1.50 cover price; Bantam first paperback, August 1976, ISBN 0553025805, 270 pp., Gene Szafran cover.","https://pictures.abebooks.com/inventory/11155647344.jpg");
 setPoints("Blow Out!","first-paperback","$3.95 cover price; St. Martin's first paperback, March 1988, ISBN 0312910401, 393 pp., cover reads Blow-Out! though ISFDB records title as Blowout.","https://pictures.abebooks.com/isbn/9780312910402-us-300.jpg");
}
{
 const author="Thomas Page";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("The Hephaestus Plague","original-candidate","$5.95; G. P. Putnam's Sons first hardcover, October 1973, ISBN 0-399-11184-0, 191 pp. Later Putnam impressions through January 1974 share ISBN and jacket, so the front alone does not prove first impression. Filmed as Bug (1975).","https://www.abebooks.com/first-edition/Hephaestus-Plague-Thomas-Page-First-Edition/32384154379/bd");
 setPoints("The Spirit","original-candidate","$8.95; Rawson Associates first hardcover, September 23, 1977, ISBN 0-89256-032-0, 252 pp., jacket by Wendell Minor.","https://www.ebay.com/itm/235680046006");
 setPoints("Sigmet Active","original-candidate","$7.95; Times Books first hardcover, September 1978, ISBN 0-8129-0774-4, 184 pp., jacket credited to Don Carroll. Jacket image is an honest gap: circulating online images are the title page, not the dust jacket.","https://www.isfdb.org/cgi-bin/title.cgi?955252");
 setPoints("The Man Who Would Not Die","original-candidate","Cover price and jacket artist untraced; Seaview Books first hardcover (1981), ISBN 0-87223-716-8, 263 pp., subtitled An Unusual Ghost Story, released November 16, 1981. Jacket image is an honest gap: circulating online images are the title page, not the dust jacket.","https://www.valancourtbooks.com/the-man-who-would-not-die-1981.html");
 setPoints("The Hephaestus Plague","first-paperback","$1.25; Bantam Q4943, January 1975, 217 pp., cream cover with no Bug banner. Trap: the familiar red Bantam X8550 at $1.75 (ISBN 0-553-08550-6) is a later reprint whose copyright page still says January 1975.","https://essef.nl/boeken/en/P.html");
 setPoints("The Spirit","first-paperback","$1.95; Ballantine 27639 (ISBN 0-345-27639-6), September 1978, 218 pp., George Ziel cover, edge reading Ballantine/Novel 27639. Often misdated 1977 from the copyright year; Valancourt's 2019 Paperbacks from Hell trade is a reissue.","https://www.iberlibro.com/9780345276391/Spirit-Page-Thomas-0345276396/plp");
 setPoints("Sigmet Active","first-paperback","$2.25; Charter Books 0-441-76330-8, March 1980, 275 pp., first printing by number line. Often misdated 1978 or listed as Ace under the same ISBN; UK Hamlyn followed in May 1980.","https://www.abebooks.com/9780441763306/Sigmet-Active-Thomas-Page-0441763308/plp");
 setPoints("The Man Who Would Not Die","first-paperback","$3.50; Signet AE1763 (ISBN 0-451-11763-8), copyright page stating “First Printing, September 1982,” 278 pp. in seller records (ISFDB gives 279). Valancourt's 2019 trade is a reissue.","https://www.isfdb.org/cgi-bin/pl.cgi?279798");
 setPoints("Recall","original-candidate","$9.95 on the jacket flap; Seaview Books first hardcover (1979), ISBN 0-87223-542-4, 361 pp., published as by Thomas Walker, Page's pseudonym — the byline is the first tell. Jacket artist untraced.","https://www.oldscrolls.com/assets/images/product/022041.jpg");
 setPoints("Recall","first-paperback","$3.25; Popular Library 04725-9 (ISBN 0-445-04725-9), 1982, seller-recorded first printing, again as by Thomas Walker. Traced copy image carries pen scribble across the title, flagged for a cleaner swap.","https://vintagebookseller.myshopify.com/products/recall");
}
{
 const author="Peter Benchley";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("Jaws","original-candidate","$6.95 at the upper front-flap corner; stated First Edition, O44 gutter code on p. 311, and blue endpapers — all three needed. Paul Bacon jacket, Ray Cruz lettering, Alex Gotfryd design and back-panel portrait; later printings and book-club issues wear near-identical jackets.","https://www.isfdb.org/cgi-bin/pl.cgi?710209+c");
 setPoints("Jaws","first-paperback","$1.95; Bantam Y8500, January 1975, Roger Kastel cover, and no motion-picture line — the first state. Later 1975 printings add the Universal film banner; copies dated 1974 are copying the hardcover year.","https://www.abebooks.com/servlet/BookDetailsPL?bi=32309143018");
 setPoints("The Deep","original-candidate","$7.95 jacket; Doubleday, May 1976, William Maughan jacket illustration, Alex Gotfryd design. The UK André Deutsch edition is a separate jacket and pagination.","https://www.abebooks.com/Deep-Peter-Benchley-Doubleday-Company/32539512165/bd");
 setPoints("The Deep","first-paperback","$2.25; Bantam 10422-5, April 1977, with the Columbia motion-picture line — first-state, not a later tie-in addition: Bantam launched it as a coordinated tie-in ahead of the June 1977 film.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25+2424");
 setPoints("The Island","original-candidate","$8.95 jacket; Doubleday, May 1979, jacket by Alex Gotfryd and Fred Marcellino. UK André Deutsch and book-club issues share database records with the US first.","https://www.isfdb.org/cgi-bin/pl.cgi?857761");
 setPoints("The Island","first-paperback","$2.75; Bantam 13396-9, March 1980, “Soon to be a major motion picture” line present — first-state, ahead of the June 1980 film.","https://www.abebooks.com/servlet/BookDetailsPL?bi=31887039945");
 setPoints("The Girl of the Sea of Cortez","original-candidate","$13.95 jacket; Doubleday, 1982, 237 pp., gilt on black covers in a blue dust jacket. The book-club issue is 185 pp.; the UK André Deutsch jacket (sunset, leaping manta) and large-print jacket are not the US first.","https://www.thriftbooks.com/w/the-girl-of-the-sea-of-cortez_peter-benchley/368588/item/#edition=4367334");
 setPoints("The Girl of the Sea of Cortez","first-paperback","$3.50; Berkley 06005-5, June 1983. The same-art Berkley 0-425-06307-0 is the Canadian issue, not the US first paperback.","https://pictures.abebooks.com/inventory/31201574936.jpg");
 setPoints("Q Clearance","original-candidate","$16.95 jacket; stated first edition, grey boards stamped in silver with quarter grey cloth stamped in gold, glossy grey jacket, title styled “Q” Clearance. Book-club (June 1986) and UK André Deutsch (344 pp.) issues are separate.","https://www.abebooks.com/servlet/BookDetailsPL?bi=31049662988");
 setPoints("Q Clearance","first-paperback","$4.50; Charter 69400-4, 1987, flags-and-Capitol Q art, spine reading Charter despite Ace/Jove metadata. Berkley 0-425-10156-8 is an export edition; the hardcover tennis-racket art in stock images is not this cover.","https://www.abebooks.com/book-search/isbn/9780441694006/");
 setPoints("Rummies","original-candidate","$18.95 jacket; Random House, September 1989. The UK edition is titled Lush (Hutchinson, 1989).","https://www.abebooks.com/book-search/isbn/9780394576671/");
 setPoints("Rummies","first-paperback","$5.95; Fawcett Crest 21945-3, October 1990, first US mass market — some databases misdate it 1989.","https://pictures.abebooks.com/isbn/9780449219454-us.jpg");
 setPoints("Beast","original-candidate","$21.00 jacket; Random House, June 1991, Jerry Lofaro jacket painting, Mike Lam design.","https://www.abebooks.com/book-search/isbn/9780679403555/");
 setPoints("Beast","first-paperback","$5.99; Fawcett Crest 22089-3, May 1992, Lofaro tentacle art with no television burst. The red NBC burst marks the 1996 TV tie-in state under the same ISBN; title is Beast, not The Beast.","https://www.abebooks.com/book-search/isbn/9780449220894/");
 setPoints("White Shark","original-candidate","$23.00 jacket; Random House, May 1994, titled White Shark in both US and UK. Creature is the later television retitling.","https://pictures.abebooks.com/isbn/9780679403562-us.jpg");
 setPoints("White Shark","first-paperback","$6.50; St. Martin's Paperbacks, August 1995, first US mass market. Peter Benchley's Creature (May 1998, $6.99) is a retitled television tie-in reissue, not the first paperback.","https://www.isfdb.org/cgi-bin/title.cgi?2817");
}
{
 const author="Greg Bear";
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("Hegira","original-candidate","$1.75 — first printing June 1979, Dell 13473 paperback original; James Fox cover, Stephen Fabian interiors, map by Bear. No 1979 hardcover exists despite some infoboxes; the first hardcover is Severn House 1988, in revised text.","https://www.isfdb.org/cgi-bin/pl.cgi?164321+c");
 setPoints("Hegira","first-hardcover","£9.95 — February 1988 Severn House first hardcover, Trevor Newman cover, 222 pp.; text is the revised version following the 1987 VGSF/Gollancz paperback. Sellers often misdate it 1987 and give 224 pp.","https://www.isfdb.org/cgi-bin/title.cgi?521");
 setPoints("Psychlone","original-candidate","$2.25 — first Ace printing October 1979, paperback original, cover by Edward (Ed) Soyka; a pre-publication cover state had the title in red. The 1982 Charter retitling as Lost Souls, Don Brautigam cover, is not this edition.","https://www.isfdb.org/cgi-bin/pl.cgi?164331");
 setPoints("Psychlone","first-hardcover","£12.95 — June 1990 Severn House first world hardcover, Martin Buchan cover, 312 pp. in ISFDB. Sources vary (320 pp. and US $18.95 in Locus; a July 1990 US-priced $12.95 issue also recorded), so verify imprint and ISBN 0-7278-4050-9.","https://isfdb.stoecker.eu/cgi-bin/title.cgi?520");
 setPoints("Beyond Heaven's River","original-candidate","$1.95 — first printing May 1980, Dell 10654 paperback original, Charles Moll cover. The Tor January 1987 paperback is a reprint, and 1982 datings of the Dell edition are erroneous.","https://www.isfdb.org/cgi-bin/title.cgi?519");
 setPoints("Beyond Heaven's River","first-hardcover","£10.95 — September 1989 Severn House first world hardcover, Martin Buchan cover; follows the slightly revised 1988 Gollancz/VGSF text and runs 256 pp. against the original 192 pp.","https://www.isfdb.org/cgi-bin/title.cgi?519");
 setPoints("Strength of Stones","original-candidate","$2.50 — December 1981 Ace 79069-0 paperback original (fixup novel), John Harris cover. The January 1986 Ace reprint, 79066-6 at $2.75, reuses the Harris art — check catalog number and price.","https://www.isfdb.org/cgi-bin/title.cgi?2829");
 setPoints("Strength of Stones","first-hardcover","£12.99 — April 1991 Severn House first world hardcover, 221 pp., cover artist uncredited; some sources give June 1991 and 224 pp. A 1988 copyright suggests the revised Gollancz text, though that is explicitly documented only for the November 1991 Warner Questar paperback.","https://www.isfdb.org/cgi-bin/title.cgi?2829");
 setPoints("The Wind from a Burning Woman","original-candidate","$13.95 — March 1983 Arkham House first edition, xii+270 pp., Vincent Di Fate cover, Dennis Neal Smith interiors, 3,046 copies. A 1983 second printing of 1,503 copies shares the ISBN — reject copies stating second printing; a signed state also exists.","https://www.isfdb.org/cgi-bin/pl.cgi?50036+c");
 setPoints("The Wind from a Burning Woman","first-paperback","$2.75 (Canada $3.25 on spine) — October 1984 Ace 89212, xii+226 pp., John Harris cover, printing not stated and no number line. The cover reads “Includes the Nebula winner Hardfought” (a pre-publication state advertised “Petra”); Questar 1990 and Century's The Venging (1992) are later.","https://www.isfdb.org/cgi-bin/pl.cgi?50037+c");
 setPoints("Corona","original-candidate","$2.95 — April 1984 Pocket Books paperback original, Boris Vallejo cover, Star Trek Pocket Books #15; a Canadian-priced C$3.50 variant shares the ISBN. Later Pocket reprints (1986, 1990, 2000) reuse the Vallejo art under new ISBNs.","https://www.isfdb.org/cgi-bin/title.cgi?3824");
 setPoints("Corona","first-hardcover","$11.95 — December 1985 Gregg Press, “First Gregg Press printing” stated, Boris Vallejo cover; counted as the hardcover slot because its cover is traced. A UK Firecrest/Chivers library hardcover of October 1985 at £8.50 predates it by about two months, but no cover for that issue could be traced.","https://www.isfdb.org/cgi-bin/title.cgi?3824");
 setPoints("The Infinity Concerto","original-candidate","$2.95 — October 1984 Berkley paperback original, Kinuko Y. Craft cover (one copyright page misspells her “Kinuko Kraft”). Berkley's March 1986 second printing and Ace's February 1987 issue, both $3.50, reuse the Craft art; the Tor 1995 Songs of Earth & Power omnibus is a rewritten combined edition.","https://isfdb.org/cgi-bin/title.cgi?1717");
 setPoints("The Infinity Concerto","first-hardcover","£11.95 — January 1988 Century first hardcover, cover signed only “G. U.” A Century trade paperback at £5.95 was issued simultaneously and must not substitute for either slot; gregbear.com mislabels the G. U. art as a German edition.","https://www.isfdb.org/cgi-bin/pl.cgi?262853+c");
 setPoints("Blood Music","original-candidate","$14.95 — April 1985 Arbor House first edition, Frances Jetter cover, complete number line “10 9 8 7 6 5 4 3 2 1”. The SFBC book-club issue (November 1985, catalog 02354, $4.98, 215 pp., gutter code P043, unpriced jacket) shares the art and is often listed under the trade ISBN — reject it; a trade second printing also exists.","https://www.isfdb.org/cgi-bin/pl.cgi?4919");
 setPoints("Blood Music","first-paperback","$2.95 — March 1986 Ace 06796-4, Don Brautigam cover. Reprints under 0-441-06797-2 at $2.95–$4.99 reuse the art and add banners naming later novels; references to the 1983 novelette's awards are period-correct, later-book banners are not.","https://www.isfdb.org/cgi-bin/pl.cgi?4920");
 setPoints("Eon","original-candidate","$16.95 — “First Bluejay Printing: August 1985” stated, Ron Miller cover, 504 pp. The Bluejay/SFBC book-club issue (April 1986, catalog 04938, $6.50, 436 pp.) shares the Miller art and is sometimes listed under the trade ISBN — reject it; St. Martin's Press and 439 pp. in seller metadata are errors.","https://www.isfdb.org/cgi-bin/pl.cgi?12474+f");
 setPoints("Eon","first-paperback","$3.50 — “First Tor printing August 1986” stated, Ron Miller cover with an “author of Blood Music” banner and no sequel banner; the Canadian issue is 0-812-53171-X at $4.50. Later printings reuse this ISBN and price (a fourth is recorded) before $3.95+ ISBNs, so the printing statement decides.","https://isfdb.org/cgi-bin/title.cgi?1997");
 setPoints("The Serpent Mage","original-candidate","$3.50 (Canada $4.75) — November 1986 Berkley paperback original, Julek Heller cover (not “Jack Heller”). The Ace January 1987 reprint at the same price reuses the Heller art — check imprint and catalog number.","https://www.isfdb.org/cgi-bin/title.cgi?1251");
 setPoints("The Serpent Mage","first-hardcover","£11.95 — January 1988 Century, stated “First published in Great Britain in 1988 (simultaneously in paperback and hardcover)”; cover artist uncredited in ISFDB. The simultaneous Century trade paperback (£5.95) and Legend mass market (£2.99) are traps for both slots.","https://www.isfdb.org/cgi-bin/title.cgi?1251");
 setPoints("The Forge of God","original-candidate","$17.95 — “First printing: September 1987” with complete number line ending in 1, Alan Gutierrez cover, 474 pp.; the Gollancz UK hardcover (John Harris) was simultaneous. The SFBC issue (January 1988, catalog 11710, $5.98, 372 pp.) shares the Gutierrez art — reject it.","https://isfdb.org/cgi-bin/title.cgi?1910");
 setPoints("The Forge of God","first-paperback","$4.50 — first mass-market printing June 1988, Tor, Alan Gutierrez cover; two title-color variants are both first-printing states. Later Tor ISBNs and prices are reprints.","https://isfdb.org/cgi-bin/title.cgi?1910");
 setPoints("Eternity","original-candidate","$16.95 — “First printing: October 1988” stated with complete number line “10 9 8 7 6 5 4 3 2 1”, Ron Miller cover, 399 pp. The SFBC issue (November 1988, catalog 14228, $5.98, 339 pp.) shares the Miller art, and the Gollancz hardcover followed in January 1989.","https://isfdb.org/cgi-bin/title.cgi?1990");
 setPoints("Eternity","first-paperback","$3.95 — first Popular Library printing November 1989, Questar, Ron Miller cover. The earlier VGSF UK trade paperback (October 1989) is not the US mass market, and later printings rise to $4.99.","https://isfdb.org/cgi-bin/title.cgi?1990");
 setPoints("Tangents","original-candidate","$18.95 — first printing August 1989, Warner Books, Jim Burns cover (a variant of his Eon art). The SFBC issue (October 1989, catalog 15227, $4.98, 242 pp.) and the Gollancz UK edition are later.","https://www.isfdb.org/cgi-bin/title.cgi?36848+2");
 setPoints("Tangents","first-paperback","$4.95 — first printed in paperback August 1990, Questar/Popular Library, Jim Burns cover. The earlier VGSF UK paperback is not the US mass-market slot.","https://www.isfdb.org/cgi-bin/pl.cgi?34483");
 setPoints("Queen of Angels","original-candidate","$19.95 — “First Printing: July 1990” with number line “10 9 8 7 6 5 4 3 2 1”, Bob Eggleton's 1990 spaceship art, cloth-backed boards. Easton Press, Gollancz (Paul Damon art) and BOMC ($17.95, 432 pp.) issues are not the first trade edition.","https://www.isfdb.org/cgi-bin/title.cgi?1357+1");
 setPoints("Queen of Angels","first-paperback","$4.95 — “First Printed in Paperback: March, 1991” stated, Bob Eggleton's 1990 art; check the number line runs to 1, as later printings share the ISBN. The December 1994 Aspect reissue uses different Eggleton art at $5.99/$6.99 — do not merge them.","https://www.isfdb.org/cgi-bin/title.cgi?1357+1");
 setPoints("Heads","original-candidate","£8.99 — September 1990 Legend/Century UK-first hardcover, Fred Gambino cover and interiors, 125 pp., preceding the St. Martin's US hardcover of September 1991. The August 1990 Legend Limited signed slipcase issue at £25 is a limited edition, not the trade first.","https://www.isfdb.org/cgi-bin/title.cgi?1808");
 setPoints("Heads","first-paperback","$3.99 — June 1992 Tor mass market, Bob Eggleton cover. The Legend UK trade paperback (September 1990) and UK mass market (November 1991) are earlier but are not the US mass-market slot.","https://www.isfdb.org/cgi-bin/title.cgi?1808");
 setPoints("Anvil of Stars","original-candidate","£14.99 — February 1992 Legend UK-first hardcover, Nick Rodgers cover; the Warner US hardcover (May 1992, Bob Eggleton) is later and a Legend trade paperback was simultaneous.","https://www.isfdb.org/cgi-bin/title.cgi?2418");
 setPoints("Anvil of Stars","first-paperback","$5.99 — February 1993 Questar/Warner mass market, Bob Eggleton cover. Later printings are $6.50/$6.99, and the UK Legend paperbacks are not the US slot.","https://www.isfdb.org/cgi-bin/title.cgi?2418");
 setPoints("Moving Mars","original-candidate","$23.95 — November 1993 Tor hardcover, Wayne Barlowe cover. The Legend UK hardcover and trade paperback, Nick Rodgers art, were simultaneous in November 1993.","https://www.isfdb.org/cgi-bin/title.cgi?1493");
 setPoints("Moving Mars","first-paperback","$5.99 — first mass-market edition December 1994, Tor, Wayne Barlowe cover. Later printings are $6.99, and the Legend UK paperback is not the US slot.","https://www.isfdb.org/cgi-bin/title.cgi?1493");
 setPoints("Legacy","original-candidate","$22.95 — June 1995 Tor hardcover, Bob Eggleton cover in its US painting. The UK Legend edition of August 1995 uses a different Eggleton painting.","https://www.isfdb.org/cgi-bin/title.cgi?2830");
 setPoints("Legacy","first-paperback","$6.99 — first mass-market edition June 1996, Tor, Bob Eggleton cover, first printing by number line. Later printings are $7.99.","https://www.isfdb.org/cgi-bin/pl.cgi?20098+c");
 setPoints("Slant","original-candidate","£16.99 — June 1997 Legend UK-first hardcover, Jim Burns cover. The Tor US hardcover of July 1997, titled “/”, is the first US edition, not the first overall.","https://www.isfdb.org/cgi-bin/title.cgi?8549");
 setPoints("Slant","first-paperback","$6.99 — June 1998 Tor mass market, Jim Burns cover; the Orbit UK paperback of the same month is not the US slot. The 2006 Tor reissue keeps the same ISBN, price and design, so check printing and date.","https://www.isfdb.org/cgi-bin/title.cgi?8549");
 setPoints("Foundation and Chaos","original-candidate","$24.00 — February 1998 HarperPrism hardcover, Jean Pierre Targete cover. Easton Press, SFBC and Orbit UK (Fred Gambino) issues are not the first trade edition.","https://www.isfdb.org/cgi-bin/title.cgi?11651");
 setPoints("Foundation and Chaos","first-paperback","$6.99 — first paperback printing May 1999, HarperPrism, Jean Targete cover, first printing by number line. Later Eos printings share the ISBN at $7.99.","https://www.isfdb.org/cgi-bin/pl.cgi?216745+c");
 setPoints("Dinosaur Summer","original-candidate","$23.00 — first edition February 1998, Aspect/Warner, cover and interior art by Tony DiTerlizzi.","https://www.isfdb.org/cgi-bin/title.cgi?11650");
 setPoints("Dinosaur Summer","first-paperback","$6.99 US / $8.99 Canada — first paperback printing February 1999, stated and first by number line, Tony DiTerlizzi cover. The “author of Eternity” line and Science Fiction Age quote distinguish this state from the hardcover.","https://www.isfdb.org/cgi-bin/pl.cgi?10182");
 setPoints("Darwin's Radio","original-candidate","£16.99 — true first edition May 1999, HarperCollins UK, Tony Stone cover, typographic embryo-in-the-O design with no award banner. The US hardcover followed in September 1999.","https://www.isfdb.org/cgi-bin/title.cgi?19920");
 setPoints("Darwin's Radio","first-paperback","$6.99 US / $9.99 Canada — first mass-market edition July 2000, Ballantine, cover artist uncredited, carrying only “New York Times bestselling author” and no Nebula wording, the win not being announced until 2001. Later same-ISBN printings add “Nebula Award Winner” and rise to $7.50 — check the number line.","https://www.isfdb.org/cgi-bin/title.cgi?19920");
 setPoints("Rogue Planet","original-candidate","$26.00 — first edition May 2000, Del Rey/LucasBooks, David Stevenson cover, 341 pp. Retail records giving 352 pp. are in error.","https://www.isfdb.org/cgi-bin/title.cgi?25017");
 setPoints("Rogue Planet","first-paperback","$6.99 US / $9.99 Canada — first mass-market edition May 2001, stated and first by number line, David Stevenson cover, “The New York Times Bestseller” line and no Legends branding; 330 + [16] pp. including preview material.","https://isfdb.stoecker.eu/cgi-bin/pl.cgi?28446");
 setPoints("Vitals","original-candidate","$24.95 — first edition January 2002, Del Rey, Tony Greco cover with a red “author of Darwin's Radio” banner.","https://www.isfdb.org/cgi-bin/title.cgi?22269");
 setPoints("Vitals","first-paperback","$7.50 US / $10.99 Canada — first mass-market edition April 2003, stated, number line OPM 10-1, Tony Greco cover uncredited in the paperback. The “author of Darwin's Children” banner is first-state, that novel appearing the same month; retail counts of 416 pp. exceed the 396 pp. book.","https://www.isfdb.org/cgi-bin/pl.cgi?53448");
 setPoints("The Collected Stories of Greg Bear","original-candidate","$29.95 — first edition September 2002, Tor, jacket design by Drive Communications with a New York Daily News quote on the jacket.","https://www.isfdb.org/cgi-bin/pl.cgi?37306");
 setPoints("The Collected Stories of Greg Bear","first-paperback","$17.95 — first paperback March 2003, Orb trade paperback, no mass-market edition ever issued; the same Drive Communications design without the Daily News quote.","https://www.isfdb.org/cgi-bin/pl.cgi?37307");
 setPoints("Darwin's Children","original-candidate","$24.95 — first edition April 2003, stated, number line 10 to 1, Ben Perini cover art and David Stevenson jacket design, “New York Times bestselling author of Darwin's Radio” banner.","https://www.isfdb.org/cgi-bin/title.cgi?23584");
 setPoints("Darwin's Children","first-paperback","$7.50 US / $10.99 Canada — first mass-market edition June 2004, stated, number line OPM 10-1, Ben Perini cover; 493 + [12] pp. including a Dead Lines excerpt. The “National Bestseller / author of Darwin's Radio and Dead Lines” state is proven first-state by ISFDB's scan of the first printing, Dead Lines appearing the same month.","https://isfdb.stoecker.eu/cgi-bin/pl.cgi?62358+c");
 setPoints("Dead Lines","original-candidate","£17.99 — true first edition May 2004, HarperCollins UK, cover credited to Bettmann; black jacket with a blue electric chair and the “Ring ring” tagline.","https://www.isfdb.org/cgi-bin/title.cgi?152063");
 setPoints("Dead Lines","first-paperback","$7.50 — first US mass-market edition July 2005, Ballantine, Dreu Pennington-McNeil cover, subtitled “A Novel of Life … After Death”; 299 + [10] pp. including a Quantico preview.","https://isfdb.stoecker.eu/cgi-bin/pl.cgi?70307+c");
 setPoints("Quantico","original-candidate","£17.99 — true first edition November 2005, HarperCollins UK, full printing line ending in 1, cover artist untraced; “Three FBI agents. One Armageddon.” design.","https://www.isfdb.org/cgi-bin/title.cgi?211011");
 setPoints("Quantico","first-paperback","$7.99 US / $8.99 Canada — first US mass-market edition March 2008, Vanguard, first Vanguard printing by number line, Charles Doswell III photo-collage cover. The “Includes Dramatic New Material from the Author” burst is first-state, this issue containing new material and a restored chapter.","https://www.isfdb.org/cgi-bin/pl.cgi?241381");
 setPoints("City at the End of Time","original-candidate","£18.99 — true first edition July 2008, Gollancz, Steve Lailey cover, 470 pp. in ISFDB. Retail and Google Books records give 576 pp. for the same ISBN.","https://www.isfdb.org/cgi-bin/title.cgi?174650");
 setPoints("City at the End of Time","first-paperback","£12.99 — first paperback issued simultaneously with the hardcover in July 2008, Gollancz trade format (234 × 153 mm), Steve Lailey cover in the same design as the hardcover. No mass-market edition exists.","https://www.isfdb.org/cgi-bin/pl.cgi?263707");
 setPoints("Mariposa","original-candidate","$25.95 — first edition November 2009, Vanguard, cover artist untraced. A second printing was ordered before publication, so check the number line.","https://www.isfdb.org/cgi-bin/title.cgi?1077712");
 setPoints("Mariposa","first-paperback","$7.99 — first mass-market paperback November 2010, Vanguard, same cover design as the hardcover; ISFDB leaves the price blank and retail records supply $7.99 (and sometimes 384 pp. for the 380 pp. book).","https://www.isfdb.org/cgi-bin/title.cgi?1077712");
 setPoints("Hull Zero Three","original-candidate","$19.99 (C$22.50) — stated First Edition with number line to 1, Orbit, 22 November 2010, cover credited to Shutterstock stock imagery, blue-black typographic jacket with a Vernor Vinge quote. The SFBC issue shares date and art at $11.99 — check price and imprint.","https://www.isfdb.org/cgi-bin/pl.cgi?331051+c");
 setPoints("Hull Zero Three","first-paperback","$13.99 — first paperback 7 October 2011, Orbit trade paperback, no US mass market ever issued; green-and-white recolour of the typographic design with an Alastair Reynolds quote, not the hardcover state.","https://www.isfdb.org/cgi-bin/title.cgi?1171167+0");
 setPoints("Halo: Cryptum","original-candidate","$24.99 — first hardcover 4 January 2011, Tor, Nicolas Bouvier (Sparth) cover; the top line “An exciting new trilogy in the New York Times bestselling universe based on the Xbox games” is first-state, not a later tie-in. The Gallery Books 2019 reissue reuses the art in different trade dress.","https://www.halopedia.org/Halo:_Cryptum");
 setPoints("Halo: Cryptum","first-paperback","$16.99 — first paperback 13 September 2011, Tor trade format, the Forerunner Saga launching in trade with a mass market only in 2015. The top line now adds “The New York Times bestseller”, distinguishing the paperback state from the hardcover.","https://www.abebooks.com/9780765330048/Halo-Cryptum-Book-Forerunner-Saga-0765330040/plp");
 setPoints("Halo: Primordium","original-candidate","$25.99 — first hardcover 3 January 2012, Tor, Nicolas Bouvier cover; the “Book Two in the bestselling Forerunner Saga based on the Xbox game” top line is first-state. The Gallery 2019 reissue runs 400 pp. and is a later state.","https://www.isfdb.org/cgi-bin/title.cgi?1456970+1");
 setPoints("Halo: Primordium","first-paperback","$15.99 — first paperback 30 October 2012, Tor trade format with no contemporary mass market, Sparth art and layout identical to the hardcover, so format and ISBN rather than artwork separate the states. Later copies under the same ISBN list at $17.99, and the UK Tor paperback is a separate edition.","https://www.isfdb.org/cgi-bin/title.cgi?1456970+1");
 setPoints("The Mongoliad: Book One","original-candidate","$40.00 — collector's hardcover 25 September 2012, 47North, red-arrow design with billing reordered alphabetically (Erik Bear first) and including “Sinner”, the prequel novella. The extra content means it is not a straight first-hardcover equivalent and should not be slotted as the original.","https://www.isfdb.org/cgi-bin/title.cgi?1458225");
 setPoints("The Mongoliad: Book One","first-paperback","$14.95 — 24 April 2012 47North trade paperback, the paperback-first publication of Book One, 450 pp. The September 2012 collector's hardcover is later and adds the “Sinner” novella.","https://www.publishersweekly.com/9781612182360");
 setPoints("Halo: Silentium","original-candidate","$25.99 — first hardcover 19 March 2013, Tor (slipped from January), Nicolas Bouvier cover with Gabriel Garza, 330 pp. of text within 336 pp. with apparatus. The UK Tor paperback of 28 March 2013 pollutes ISBN searches and is not the US first; the Gallery 2019 reissue is later.","https://www.isfdb.org/cgi-bin/title.cgi?1553348");
 setPoints("Halo: Silentium","first-paperback","$16.99 — first US paperback 18 February 2014, Tor trade format as with the earlier Forerunner volumes, 368 pp. including the embedded-data extras. The artwork matches the hardcover with a marginally wider crop.","https://www.fictiondb.com/book/halo-silentium~greg-bear~385932.htm");
 setPoints("War Dogs","original-candidate","$25.00 — first hardcover October 2014, Orbit, cover credited to Arcangel Images/Shutterstock; soldier before a red Mars with the author name above the title, 291 pp. (retail counts of 320 include blanks).","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25520+9");
 setPoints("War Dogs","first-paperback","$16.00 — first paperback 21 July 2015, Orbit trade format only, no US mass market; the redesign moves Bear's name below the art and adds the Publishers Weekly “tempest of rousing SF adventure” quote.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25520+9");
 setPoints("Killing Titan","original-candidate","$26.00 — first hardcover October 2015, Orbit, cover credited to Arcangel Images/Shutterstock; silhouetted soldier over Titan with a New York Daily News quote at the foot, 326 pp. in ISFDB against 336 in Publishers Weekly.","https://www.publishersweekly.com/9780316224000");
 setPoints("Killing Titan","first-paperback","$15.99 — first paperback 5 July 2016, Orbit trade format, no mass market; the same art re-laid-out with Bear's name below the figure and the Publishers Weekly quote carried over from War Dogs.","https://www.isfdb.org/cgi-bin/publisher_one_author.cgi?25520+9");
 setPoints("Take Back the Sky","original-candidate","$26.00 — first hardcover 20 December 2016, Orbit. The UK Gollancz trade paperback of January 2017 is a separate edition.","https://www.isfdb.org/cgi-bin/title.cgi?2083477");
 setPoints("Take Back the Sky","first-paperback","$15.99 — first US paperback 9 May 2017, Orbit trade format, no mass market; same art with the name below the figure and the Publishers Weekly quote now specified as “on War Dogs”. The one-volume War Dogs Trilogy omnibus of September 2017 is not a first paperback of this title.","https://www.isfdb.org/cgi-bin/title.cgi?2083477");
 setPoints("The Unfinished Land","original-candidate","$26.00 — first hardcover 16 February 2021, John Joseph Adams Books/Houghton Mifflin Harcourt, Jim Tierney jacket art and design (dragonfly-wing typography over a star chart); 365 pp. of text within the 384 pp. book, Bear's final novel.","https://www.isfdb.org/cgi-bin/title.cgi?2819764");
 setPoints("The Unfinished Land","first-paperback","$15.99 — first paperback 15 February 2022, trade format with no mass market, same Jim Tierney art. The imprint is given variously as Harper Voyager and Mariner Books in records after the HMH trade sale — same ISBN and edition, so check the spine imprint on a physical copy.","https://www.isfdb.org/cgi-bin/title.cgi?2819764");
}

// Arthur C. Clarke reference-standard pass: 45 fiction titles (novels and
// collections, juveniles included), first hardcover + first paperback, US mass
// market preferred. Reprint omnibuses Across the Sea of Stars and From the
// Ocean, from the Stars and the nonfiction-mixed The Lost Worlds of 2001 are
// excluded and documented in Collector Notes.
{
 const author="Arthur C. Clarke", id=t=>author+"::"+t;
 data[author]=[[1951, "Prelude to Space", "Novel; Clarke's first book publication. Text revised for the 1953 UK hardcover."], [1951, "The Sands of Mars", "Novel; Clarke's first hardcover novel. Space Trilogy (loosely)."], [1952, "Islands in the Sky", "JUVENILE/YA novel (Winston Science Fiction #4). Same-year UK Sidgwick & Jackson edition; precedence not fully settled \u2014 "], [1953, "Against the Fall of Night", "Novel; first version Startling Stories, Nov 1948. Later revised/expanded as The City and the Stars (1956) \u2014 different te"], [1953, "Childhood's End", "Novel. Simultaneous Ballantine cloth and wrappers, no priority between them."], [1953, "Expedition to Earth", "Short story collection, 11 stories including 'The Sentinel'. Simultaneous Ballantine cloth and wrappers, no priority."], [1955, "Earthlight", "Novel, expanded from Thrilling Wonder Stories novella, Aug 1951. Simultaneous Ballantine cloth and wrappers, no priority"], [1956, "Reach for Tomorrow", "Short story collection, 12 stories including 'Rescue Party'. Simultaneous Ballantine cloth and wrappers, no priority (se"], [1956, "The City and the Stars", "Novel; revised/expanded rewrite of Against the Fall of Night. SCOTT OWNS A VINTAGE COPY, edition unknown \u2014 candidates: H"], [1957, "Tales from the White Hart", "Linked short story collection, 15 stories; paperback original. First hardcover 13 years later (1970)."], [1957, "The Deep Range", "Novel, expanded from 1954 story (Argosy UK Apr 1954 / Star SF #3). UK Frederick Muller same year."], [1958, "The Other Side of the Sky", "Short story collection, 24 stories including the Venture to the Moon and Other Side cycles. (nocloo '1955' is an error.)"], [1961, "A Fall of Moondust", "Novel. (SFE checklist '[coll]' is an error.) UK Gollancz Sept 1961 same year \u2014 effectively simultaneous; Harcourt best c"], [1962, "Tales of Ten Worlds", "Short story collection, 15 stories."], [1963, "Dolphin Island", "JUVENILE/YA novel: Dolphin Island: A Story of the People of the Sea. Serialised Worlds of Tomorrow Apr/June 1963. UK Gol"], [1963, "Glide Path", "Novel \u2014 Clarke's only non-SF novel (WWII radar). Fiction, so in scope; flag non-SF. Longmans Canada C$5.50 same year."], [1967, "The Nine Billion Names of God", "Short-story collection; subtitle 'The Best Short Stories of Arthur C. Clarke'. Retrospective: all but one story reprinte"], [1968, "2001: A Space Odyssey", "Space Odyssey #1. Novel written by Clarke alone from the Kubrick/Clarke screenplay after film production (SFE)."], [1972, "The Wind from the Sun", "Collection, subtitle 'Stories of the Space Age'. Clarke's sixth/last individual collection per SFE; revised Signet 1987 "], [1973, "Rendezvous with Rama", "Rama #1."], [1973, "The Best of Arthur C. Clarke", "Collection edited anonymously by Angus Wells; includes early/fanzine material, four pre-professional stories reprinted ("], [1975, "Imperial Earth", "UK subtitle 'A Fantasy of Love and Discord'. Textual-state trap: Gollancz text cut; US edition restored ~10,000 words/fi"], [1979, "The Fountains of Paradise", "Hugo/Nebula winner - award banners are later-printing tells."], [1982, "2010: Odyssey Two", "Space Odyssey #2; follows film continuity where novel/film differ (SFE)."], [1983, "The Sentinel", "Collection named for 'The Sentinel', basis for 2001; illustrated by Lebbeus Woods. Paperback original (trade format)."], [1986, "The Songs of Distant Earth", "Expanded from 1958 story and 1981 Omni film-scenario version. Full title includes 'The'."], [1988, "2061: Odyssey Three", "Space Odyssey #3. ISFDB/SFE date English first editions Jan 1988 (not 1987 as some listings/copyright dating claim); inc"], [1988, "Cradle", "Novel with Gentry Lee (Lee wrote from Clarke outline)."], [1989, "Rama II", "Rama #2, with Gentry Lee."], [1989, "Tales from Planet Earth", "Short story collection, edited anonymously by Martin H. Greenberg; preface by Isaac Asimov. UK/US contents differ (US re"], [1990, "Beyond the Fall of Night", "With Gregory Benford. Part I is Clarke's Against the Fall of Night (1948/1953); Part II is Benford's sequel. EXTRA title"], [1990, "The Ghost from the Grand Banks", "Solo novel. Appendix on the Mandelbrot set."], [1991, "More Than One Universe", "Short story collection, near-omnibus of Tales of Ten Worlds, The Other Side of the Sky, The Nine Billion Names of God an"], [1991, "The Garden of Rama", "Rama #3, with Gentry Lee. Byline order varies by edition/printing (some Lee-first states) - check title page, not just j"], [1993, "Rama Revealed", "Rama #4 (finale), with Gentry Lee."], [1993, "The Hammer of God", "Solo novel, expanded from a version in Time magazine (1992)."], [1996, "Richter 10", "With Mike McQuay. Locus: written by McQuay from a short treatment by Clarke. SFE spells title 'Richter Ten'. EXTRA title"], [1997, "3001: The Final Odyssey", "Space Odyssey #4 (finale), solo."], [1999, "The Trigger", "With Michael P. Kube-McDowell; byline on editions reads 'Michael Kube-McDowell' (no middle initial)."], [2000, "The Collected Stories of Arthur C. Clarke", "Near-complete short story collection. UK edition titled simply 'The Collected Stories'."], [2000, "The Light of Other Days", "With Stephen Baxter; written by Baxter from a Clarke synopsis."], [2004, "Time's Eye", "A Time Odyssey #1, with Stephen Baxter. Title dated 2003 (ebook Dec 2003); first print edition Jan 2004. Wikipedia's 200"], [2005, "Sunstorm", "A Time Odyssey #2, with Stephen Baxter."], [2007, "Firstborn", "A Time Odyssey #3 (conclusion), with Stephen Baxter. Published 26 Dec 2007; copyright 2008; ISFDB dates Jan 2008."], [2008, "The Last Theorem", "With Frederik Pohl; Clarke drafted about 15,000 words, Pohl completed the novel (SFE). Clarke's final novel, published a"]];
 for(const [year,title,note] of data[author])works.push({id:id(title),author,title,year,note,verification:"source-reviewed",sources:["https://sf-encyclopedia.com/entry/clarke_arthur_c","https://www.isfdb.org/cgi-bin/ea.cgi?17+None"]});
 authorProfiles[author]={"years": "1917\u20132008", "location": "Colombo, Sri Lanka", "bio": "Sir Arthur Charles Clarke was born on 16 December 1917 in Minehead, Somerset, and died on 19 March 2008 in Colombo, Sri Lanka. A pre-war science-fiction fan, he served as an RAF radar instructor from 1941 to 1946; in 1945 his Wireless World article \u201cExtra-Terrestrial Relays\u201d proposed geostationary communications satellites, the orbit now bearing his name. After a first-class BSc in physics and mathematics at King\u2019s College, London, he became a full-time writer: Prelude to Space and The Sands of Mars appeared in 1951, Childhood\u2019s End and The City and the Stars made his reputation, and in 1956 he moved to Ceylon, now Sri Lanka, for skin-diving, remaining there for life. With Stanley Kubrick he co-created 2001: A Space Odyssey (1968); later landmarks include Rendezvous with Rama (1973) and The Fountains of Paradise (1979). Named a Science Fiction Writers of America Grand Master in 1986 and later knighted, he wrote lucid hard SF about humanity dwarfed \u2014 and uplifted \u2014 by a vast, indifferent universe.", "collector": "Fiction only: Clarke\u2019s enormous nonfiction shelf is excluded \u2014 the astronautics and space-popularisation books (Interplanetary Flight, The Exploration of Space, The Exploration of the Moon, Profiles of the Future, The Promise of Space), the undersea books from his Sri Lanka diving years (The Coast of Coral, The Reefs of Taprobane, The Treasure of the Great Reef, The Challenge of the Sea), communications history (Voice Across the Sea, revised as How the World Was One), essay and autobiography volumes (Voices from the Sky, Report on Planet Three, The View from Serendip, 1984: Spring, Ascent to Orbit, Astounding Days, Greetings, Carbon-Based Bipeds!), the Mysterious World TV tie-ins, and edited anthologies such as Time Probe, Project Solar Sail and The Coming of the Space Age \u2014 several of which he fronted rather than truly edited. The The Lost Worlds of 2001 of 2001 is likewise nonfiction/script material, not a novel. Two juveniles stay in, as fiction: Islands in the Sky (1952) and Dolphin Island (1963); Of Time and Stars is a children\u2019s reprint collection, not new work. Glide Path (1963), his only non-SF novel, also stays in \u2014 it is fiction, however autobiographical its RAF radar material. Against the Fall of Night (Startling Stories, 1948; book 1953) and The City and the Stars (1956) are two versions of one work, the second an expansion and near-complete rewrite; catalogue both, as different texts, but never as a novel and its sequel \u2014 Gregory Benford\u2019s Beyond the Fall of Night (1990) is the sequel, by another hand. 2001: A Space Odyssey was developed simultaneously as novel and film with Kubrick, from \u201cThe Sentinel\u201d and other stories; the film opened in April 1968 and Clarke\u2019s novel followed that summer, so it is neither a straight novelisation nor the film\u2019s source book, and where they differ (Saturn in the novel, Jupiter in the film) the 2010 sequel follows the film. Rendezvous with Rama (1973) was solo; Rama II (1989), The Garden of Rama (1991) and Rama Revealed (1993) are co-credited to Gentry Lee, who did most of the writing \u2014 Lee\u2019s solo Rama-universe books (Bright Messengers and sequels) are not Clarke titles, and neither are Paul Preuss\u2019s franchised Venus Prime novels. Stephen Baxter is the late collaborator: The Light of Other Days (2000) and the A Time Odyssey trilogy \u2014 Time\u2019s Eye, Sunstorm, Firstborn \u2014 which reworks the 2001 Firstborn idea rather than continuing the Odyssey sequence. Other co-credits (Cradle and the Rama books with Lee, Richter Ten with Mike McQuay, The Trigger with Michael Kube-McDowell, The Last Theorem completed by Frederik Pohl) carry varying, sometimes minimal, Clarke input and should be labelled as collaborations. Early magazine stories appeared under pseudonyms: \u201cCastaway,\u201d \u201cInheritance\u201d and \u201cSilence, Please!\u201d as Charles Willis, and \u201cThe Fires Within\u201d as E. G. O\u2019Brien (UK magazines, 1947\u20131950). Retitle and phantom traps: Prelude to Space reappears as Master of Space (1961) and The Space Dreamers (1969); The Sands of Mars drops its \u201cThe\u201d; Imperial Earth\u2019s 1975 Gollancz edition is cut, the 1976 US edition restoring some 10,000 words; Childhood\u2019s End was revised in 1990 with a new first chapter. Omnibuses \u2014 Across the Sea of Stars, Prelude to Mars, From the Ocean, From the Stars, An Arthur C. Clarke Omnibus and its Second Omnibus, The Space Trilogy, Four Great SF Novels, The Dark Blue Depths \u2014 repackage novels and stories and are not new titles; likewise The Best of Arthur C. Clarke split into Sphere volumes (the first misdated \u201c1932\u20131955\u201d), More Than One Universe, and The Collected Stories overlap heavily with the earlier collections.", "links": [["Encyclopedia of Science Fiction", "https://sf-encyclopedia.com/entry/clarke_arthur_c"], ["ISFDB bibliography", "https://www.isfdb.org/cgi-bin/ea.cgi?17+None"], ["Encyclopaedia Britannica", "https://www.britannica.com/biography/Arthur-C-Clarke"], ["Arthur C. Clarke Foundation", "https://clarkefoundation.org/about/"], ["Arthur C. Clarke Institute \u2014 biography", "http://clarkeinstitute.org/arthur-c-clarke/"], ["Arthur C. Clarke Award", "https://www.clarkeaward.com/"], ["Smithsonian \u2014 Arthur C. Clarke Collection", "https://airandspace.si.edu/newsroom/press-releases/sir-arthur-c-clarke-collection-arrives-national-air-and-space-museum"], ["University of Illinois Press \u2014 primary bibliography", "https://www.press.uillinois.edu/books/?id=p083594"]]};
 const patch=(title,role,fields)=>{const workId=id(title);let e=editions.find(e=>e.workId===workId&&e.role===role);if(!e){e={id:workId+"::"+role,workId,role};editions.push(e);}Object.assign(e,fields,{cover:null,coverSource:null,coverLabel:null,verification:"source-reviewed"});};
 for(const [title,desc,genres] of [["Prelude to Space", "In the near future an international project prepares the first crewed flight around the Moon, seen through the eyes of a visiting historian. The book is essentially a detailed, optimistic blueprint of how the voyage might be organised and flown.", {"Science Fiction": ["hard SF", "near-future", "spaceflight"]}], ["The Sands of Mars", "A science-fiction writer travels to the young Martian colony and is drawn into its struggle for independence from Earth. Clarke builds the book around plausible rocketry, terraforming ideas and colonial politics.", {"Science Fiction": ["hard SF", "Mars", "colonisation"]}], ["Islands in the Sky", "A boy wins a trip to a space station in Earth orbit and learns station life the hard way, from weightlessness to a dangerous rescue. It is a juvenile built around accurate 1950s ideas of orbital stations.", {"Science Fiction": ["juvenile", "hard SF", "space station"]}], ["Against the Fall of Night", "In the far future, humanity has retreated into the single city of Diaspar, and young Alvin breaks its taboos to explore the desert outside. What he finds overturns everything the city believes about its past.", {"Science Fiction": ["far future", "dying Earth", "sense of wonder"]}], ["Childhood's End", "Alien Overlords arrive over Earth's cities and impose a golden age of peace, while hiding their true purpose and appearance. A generation later humanity's children begin to change into something beyond human.", {"Science Fiction": ["first contact", "transcendence", "invasion"]}], ["Expedition to Earth", "Eleven early Clarke stories ranging from lunar exploration to alien visitors puzzling over human artefacts. It includes 'The Sentinel', the story that later seeded 2001: A Space Odyssey.", {"Science Fiction": ["short stories", "hard SF"]}], ["Earthlight", "A spy is sent to a lunar observatory amid rising tension between Earth and the colonised planets over heavy metals. The book mixes espionage with a hard-SF picture of life and warfare on the Moon.", {"Science Fiction": ["hard SF", "Moon", "espionage"]}], ["Reach for Tomorrow", "Twelve stories from Clarke's first decade, including 'Rescue Party', where aliens race to save humanity from a nova. The range runs from technical problem-solving to quiet, elegiac far-future tales.", {"Science Fiction": ["short stories", "hard SF"]}], ["The City and the Stars", "A billion years hence, Alvin leaves the eternal city of Diaspar and discovers Lys, a hidden community that chose a different path. Together the two halves of humanity must face the truth about the Invaders and their own origins.", {"Science Fiction": ["far future", "dying Earth", "sense of wonder"]}], ["Tales from the White Hart", "In a London pub, Harry Purvis tells tall tales of scientific mishaps, impossible inventions and cosmic jokes. Fifteen linked stories frame Clarke's most playful, humorous mode.", {"Science Fiction": ["short stories", "humour", "linked collection"]}], ["The Deep Range", "After a space accident, Walter Franklin retrains as a warden of the whale herds farmed in the oceans. His new life brings danger from poachers, giant squid and the sea itself.", {"Science Fiction": ["hard SF", "ocean", "near-future"]}], ["The Other Side of the Sky", "Twenty-four stories, including the linked Venture to the Moon sequence about the first lunar landing and its public-relations fallout. 'The Nine Billion Names of God' and 'The Star' anchor the more serious end.", {"Science Fiction": ["short stories", "hard SF", "Moon"]}], ["A Fall of Moondust", "A lunar tourist cruiser sinks into a sea of ultra-fine dust, trapping its passengers with dwindling air. Rescuers on the surface race to locate and reach it before time runs out.", {"Science Fiction": ["hard SF", "Moon", "disaster"]}], ["Tales of Ten Worlds", "Fifteen stories including 'I Remember Babylon', 'Summertime on Icarus' and the far-future novella 'The Road to the Sea'. The mix runs from satirical near-future to elegiac deep time.", {"Science Fiction": ["short stories", "hard SF"]}], ["Dolphin Island", "A stowaway boy is rescued by dolphins and taken in by the scientists of a Pacific research island. He learns to swim and communicate with the dolphins while deciding where he belongs.", {"Science Fiction": ["juvenile", "near-future", "sea"]}], ["Glide Path", "During the Second World War, a young RAF officer works on the ground-controlled approach radar system that lets aircraft land blind. It is a largely autobiographical, non-SF novel of wartime engineering and friendship.", {"Fiction": ["war novel", "aviation", "historical"]}], ["The Nine Billion Names of God", "A retrospective gathering of Clarke's best-known short fiction, from the title story's monks computerising the names of God to tales of alien contact and cosmic scale. Most pieces had appeared in earlier collections, making this a career sampler rather than new work.", {"Science Fiction": ["short stories", "hard SF", "first contact"]}], ["2001: A Space Odyssey", "A buried alien monolith on the Moon points humanity toward Saturn, and the Discovery mission follows with the increasingly unstable computer HAL. The voyage ends in a transformation beyond human understanding.", {"Science Fiction": ["hard SF", "space exploration", "artificial intelligence"]}], ["The Wind from the Sun", "Space-age stories including 'A Meeting with Medusa' and the title novelette of solar-sail racing, originally 'Sunjammer'. Near-future engineering and first-contact wonder in Clarke's classic mode.", {"Science Fiction": ["short stories", "hard SF", "space exploration"]}], ["Rendezvous with Rama", "A vast cylindrical alien vessel enters the solar system and a crew boards to explore its rotating interior world. They find wonders and mysteries, but no answers about its makers before it leaves.", {"Science Fiction": ["hard SF", "first contact", "big dumb object"]}], ["The Best of Arthur C. Clarke", "A career-spanning selection from Clarke's earliest fanzine work through 1971, edited anonymously by Angus Wells. It rescues juvenilia alongside the mature classics.", {"Science Fiction": ["short stories", "retrospective"]}], ["Imperial Earth", "Duncan Makenzie travels from Titan to Earth for the American quincentennial, carrying family secrets and a clone-line inheritance. A leisurely tour of a settled solar system wrapped around love, rivalry and identity.", {"Science Fiction": ["hard SF", "solar system", "clone"]}], ["The Fountains of Paradise", "Engineer Vannevar Morgan dreams of anchoring a space elevator on a sacred mountain in Taprobane, against monks who guard the peak. Interwoven with King Kalidasa's ancient pleasure gardens two millennia earlier.", {"Science Fiction": ["hard SF", "space elevator", "engineering"]}], ["2010: Odyssey Two", "A joint US-Soviet expedition returns to Jupiter to learn what happened to Discovery and HAL, as the monoliths begin transforming the planet. Cold War rivals must cooperate or die together.", {"Science Fiction": ["hard SF", "space exploration", "artificial intelligence"]}], ["The Sentinel", "Stories and essays anchored by 'The Sentinel', the lunar-alarm tale that seeded 2001, with Lebbeus Woods illustrations throughout. A Byron Preiss 'Masterworks' volume mixing classic fiction with commentary.", {"Science Fiction": ["short stories", "illustrated"]}], ["The Songs of Distant Earth", "A seedship from a doomed Earth reaches the ocean colony of Thalassa, upsetting a peaceful society that thought itself alone. Love and departure follow as the ship must move on.", {"Science Fiction": ["hard SF", "colony world", "generation ship"]}], ["2061: Odyssey Three", "Heywood Floyd, now over a century old, joins an expedition to Halley's Comet and a rescue on Europa, where the monoliths have seeded new life. The Odyssey saga widens toward its finale.", {"Science Fiction": ["hard SF", "space exploration"]}], ["Cradle", "Off the Florida Keys, divers and whale researchers stumble on an alien artifact resting on the seabed, guarded by forces that do not want it found. A journalist, a naval officer and a marine biologist race a covert recovery operation to learn what the thing is before it wakes or is taken.", {"Science Fiction": ["First Contact", "Technothriller", "Near Future"]}], ["Rama II", "A second Rama cylinder enters the solar system and a new expedition, crewed by specialists with clashing agendas, is sent to rendezvous and go inside. Politics, sabotage and the ship's own alien biology turn the survey into a fight to get out alive.", {"Science Fiction": ["First Contact", "Big Dumb Object", "Space Exploration"]}], ["Tales from Planet Earth", "A gathering of Clarke short stories spanning his career, each introduced by the author with a note on how it came to be written. The selection mixes classic tales of spaceflight and first contact with later, lesser-known pieces.", {"Science Fiction": ["Short Stories", "Collection"]}], ["Beyond the Fall of Night", "In a far-future Earth that has turned inward and forgotten the stars, young Alvin leaves the eternal city of Diaspar to rediscover the universe and the Mad Mind imprisoned beyond it. A billion years later still, Benford's sequel follows Alvin's return as the ancient enemy stirs again.", {"Science Fiction": ["Far Future", "Fix-up / Sequel", "Space Opera"]}], ["The Ghost from the Grand Banks", "For the centennial of the sinking, two rival salvage teams race to raise the Titanic from the Grand Banks - one planning to lift her in two halves, the other whole. Engineering hubris, money and the North Atlantic decide which plan, if either, survives contact with the wreck.", {"Science Fiction": ["Near Future", "Technothriller", "Sea Story"]}], ["More Than One Universe", "A bumper gathering of Clarke's short fiction drawn from four earlier collections, running from whimsical vignettes to his most famous tales of cosmic scale. Together they trace forty years of his recurring obsessions: spaceflight, alien contact and humanity's small place in a vast universe.", {"Science Fiction": ["Short Stories", "Collection", "Omnibus"]}], ["The Garden of Rama", "The Rama ship returns carrying the human colonists taken aboard in Rama II, now raising families under alien supervision on the long voyage to the Node. As generations pass and factions form inside the cylinder, the colonists' children inherit both the ship and its secrets.", {"Science Fiction": ["First Contact", "Generation Ship", "Space Exploration"]}], ["Rama Revealed", "The Rama ship reaches the Node, and the surviving human colonists are brought before the beings who built the Ramans' vessels to answer for their species. Nicole des Jardins and her family face judgement, revelation and the end of the long voyage that began with the first Rama.", {"Science Fiction": ["First Contact", "Big Dumb Object", "Space Exploration"]}], ["The Hammer of God", "In the 22nd century, astronomers track an asteroid on a collision course with Earth and a space tug crew is sent to nudge it aside. The deflection mission becomes a test of engineering, politics and nerve as the rock refuses to behave as calculated.", {"Science Fiction": ["Near Future", "Asteroid Impact", "Space Exploration"]}], ["Richter 10", "Seismologist Lewis Crane, who lost his family in a quake he failed to predict, builds a system he believes can forecast earthquakes - and becomes obsessed with the one he calls Richter 10. As his warnings collide with politics, money and scepticism, the ground itself settles the argument.", {"Science Fiction": ["Near Future", "Disaster", "Technothriller"]}], ["3001: The Final Odyssey", "Frank Poole, lost in space a thousand years earlier, is recovered and revived in the year 3001 to find humanity spread across the solar system and the monoliths still watching. Learning that the alien experiment on mankind is about to be judged - and possibly terminated - he joins the effort to fight back.", {"Science Fiction": ["Space Opera", "First Contact", "Far Future"]}], ["The Trigger", "Physicist Jeffrey Horton, hunting for an antigravity effect, instead builds a device whose field detonates explosives and gunpowder at a distance. As governments and criminals grasp what the Trigger means for weapons, Horton and his colleagues must decide whether to publish, suppress or weaponise it.", {"Science Fiction": ["Near Future", "Technothriller"]}], ["The Collected Stories of Arthur C. Clarke", "Almost the whole of Clarke's short fiction in one volume, from 1930s juvenilia through the classic tales of the space age to his final stories. Read in order, it is both a career retrospective and a history of twentieth-century science fiction in miniature.", {"Science Fiction": ["Short Stories", "Collection", "Omnibus"]}], ["The Light of Other Days", "A wormhole-based 'wormcam' lets anyone view any place and any moment in the past, and privacy - then secrecy, then history itself - collapses under universal surveillance. The inventor's family and the scientists who built the device watch the world remake itself around total transparency.", {"Science Fiction": ["Near Future", "Hard SF", "Social SF"]}], ["Time's Eye", "Earth is sliced into patches of different eras - prehistory beside the 19th century beside 2037 - and stitched back together under the gaze of floating alien orbs called Eyes. Soldiers of Alexander the Great, British redcoats and a modern helicopter crew collide on the reshuffled planet and march on Babylon to find answers.", {"Science Fiction": ["Alternate History", "Time Travel", "First Contact"]}], ["Sunstorm", "Five years after the Time's Eye reshuffling, astronomers detect a solar storm powerful enough to sterilise the patchwork Earth. Bisesa Dutt and her colleagues race to build an orbital shield from lunar ice and old space hardware before the Sun fires.", {"Science Fiction": ["Alternate History", "Disaster", "Hard SF"]}], ["Firstborn", "The Firstborn, ancient beings who prune young species, launch a quantum bomb toward the patchwork Earth to finish what the Eyes began. Bisesa's daughter Myra and a desperate human alliance gamble on the orbs, Mars and the Firstborn's own rules to survive.", {"Science Fiction": ["Alternate History", "First Contact", "Space Opera"]}], ["The Last Theorem", "Sri Lankan student Ranjit Subramanian finds an elegant proof of Fermat's Last Theorem and is swept into fame, kidnapping and the attention of intelligence agencies. Meanwhile the Grand Galactics, having judged humanity a danger, send their agents to sterilise the Earth.", {"Science Fiction": ["First Contact", "Near Future"]}]]){bookDescriptions[id(title)]=desc;additionalGenreTags[id(title)]=genres;}
 for(const [title,role,fields] of [["Prelude to Space", "original-candidate", {"year": 1951, "publisher": "World Editions", "format": "Mass Market Paperback", "country": "US", "pages": 160, "isbn": null, "catalogNumber": "#3", "printingNote": "Paperback/digest original; no printing statement on copyright page. Cover price 25\u00a2.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?8530+2"}], ["Prelude to Space", "first-hardcover", {"year": 1953, "publisher": "Sidgwick & Jackson", "format": "Hardcover", "country": "UK", "pages": 176, "isbn": null, "printingNote": "'First published in 1953' on copyright page; text revised/heavily revised from 1951 digest. Cover price 9/6.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?8530+2"}], ["The Sands of Mars", "original-candidate", {"year": 1951, "publisher": "Sidgwick & Jackson", "format": "Hardcover", "country": "UK", "pages": 219, "isbn": null, "printingNote": "Published November 1951; 'First published in 1951' on copyright page; Mars map frontispiece; red/raspberry cloth, black spine lettering. Cover price 10/6.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?128021"}], ["The Sands of Mars", "first-paperback", {"year": 1954, "publisher": "Pocket Books", "format": "Mass Market Paperback", "country": "US", "pages": 217, "isbn": null, "catalogNumber": "Pocket Books #989", "printingNote": "Title drops 'The': Sands of Mars. 'Pocket Book edition published April, 1954'; '1st printing February, 1954'. Silver-spine Pocket SF. Cover price 25\u00a2.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?271738"}], ["Islands in the Sky", "original-candidate", {"year": 1952, "publisher": "John C. Winston", "format": "Hardcover", "country": "US", "pages": 209, "isbn": null, "catalogNumber": "Winston Science Fiction #4", "printingNote": "July 1952; 'First edition' stated; blue-black cloth, orange spine lettering; first-state jacket rear panel lists 10 Winston titles. Cover price $2.00.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?11176+1"}], ["Islands in the Sky", "first-paperback", {"year": 1960, "publisher": "Signet / New American Library", "format": "Mass Market Paperback", "country": "US", "pages": 127, "isbn": null, "catalogNumber": "S1769", "printingNote": "March 1960; stated first printing; text ABRIDGED from 209pp hardcover to 127pp. Cover price 35\u00a2.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?11176+1"}], ["Against the Fall of Night", "original-candidate", {"year": 1953, "publisher": "Gnome Press", "format": "Hardcover", "country": "US", "pages": 223, "isbn": null, "printingNote": "April 1953; 'FIRST EDITION' on copyright page; blue boards (teal variant noted); about 5,000 copies. Cover price $2.75.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2462"}], ["Against the Fall of Night", "first-paperback", {"year": 1954, "publisher": "Permabooks", "format": "Mass Market Paperback", "country": "US", "pages": 160, "isbn": null, "catalogNumber": "Perma Star #310", "printingNote": "ISFDB dates it October 1954 ('Permabooks edition published October, 1954'); sellers report '1st printing August, 1954' on copyright page \u2014 Aug/Oct discrepancy noted. Cover price 25\u00a2.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?156371"}], ["Childhood's End", "original-candidate", {"year": 1953, "publisher": "Ballantine Books", "format": "Hardcover", "country": "US", "pages": 214, "isbn": null, "catalogNumber": "H33", "printingNote": "August 1953 (some sources July first printing); simultaneous with paperback, no priority; no printing statement on copyright page; red cloth/black spine (variants noted). Cover price $2.00.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2248"}], ["Childhood's End", "first-paperback", {"year": 1953, "publisher": "Ballantine Books", "format": "Mass Market Paperback", "country": "US", "pages": 214, "isbn": null, "catalogNumber": "#33", "printingNote": "August 1953, simultaneous with hardcover; no printing statement in first printing \u2014 second printing (September 1953) is explicitly stated, which is the key tell. Cover price 35\u00a2.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2248"}], ["Expedition to Earth", "original-candidate", {"year": 1953, "publisher": "Ballantine Books", "format": "Hardcover", "country": "US", "pages": 165, "isbn": null, "catalogNumber": "H-52", "printingNote": "December 1953, simultaneous with paperback; black cloth; no printing statement. Cover price $2.00.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?37631"}], ["Expedition to Earth", "first-paperback", {"year": 1953, "publisher": "Ballantine Books", "format": "Mass Market Paperback", "country": "US", "pages": null, "isbn": null, "catalogNumber": "#52", "printingNote": "December 1953, simultaneous with hardcover; wraparound cover; no printing statement. Cover price 35\u00a2.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?37631"}], ["Earthlight", "original-candidate", {"year": 1955, "publisher": "Ballantine Books", "format": "Hardcover", "country": "US", "pages": 186, "isbn": null, "catalogNumber": "H-97", "printingNote": "February 1955 (first printing January 1955 per later printing history); simultaneous with paperback; no printing statement; cloth colour variants, no priority. Cover price $2.75.", "source": "https://isfdb.org/cgi-bin/title.cgi?2027"}], ["Earthlight", "first-paperback", {"year": 1955, "publisher": "Ballantine Books", "format": "Mass Market Paperback", "country": "US", "pages": 155, "isbn": null, "catalogNumber": "#97", "printingNote": "February 1955, simultaneous with hardcover; no printing statement. Cover price 35\u00a2.", "source": "https://isfdb.org/cgi-bin/title.cgi?2027"}], ["Reach for Tomorrow", "original-candidate", {"year": 1956, "publisher": "Ballantine Books", "format": "Hardcover", "country": "US", "pages": 166, "isbn": null, "catalogNumber": "H-135", "printingNote": "March 1956, simultaneous with paperback; no printing statement; cloth variants (yellow scarcer than green); Powers signature folds round with flap, not visible on hardcover. Cover price $2.00.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?178369"}], ["Reach for Tomorrow", "first-paperback", {"year": 1956, "publisher": "Ballantine Books", "format": "Mass Market Paperback", "country": "US", "pages": 166, "isbn": null, "catalogNumber": "#135", "printingNote": "March 1956, simultaneous with hardcover; no printing statement. Cover price 35\u00a2.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?30253"}], ["The City and the Stars", "original-candidate", {"year": 1956, "publisher": "Harcourt Brace", "format": "Hardcover", "country": "US", "pages": 310, "isbn": null, "printingNote": "26 January 1956; 'First Edition' stated; blue marbled boards, silver spine lettering, coloured star decoration. UK Frederick Muller same year (256pp, 13/6, also Salter jacket); precedence not reliably documented \u2014 Harcourt presented as US first/original-candidate. Cover price $3.75.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?178961+c"}], ["The City and the Stars", "first-paperback", {"year": 1957, "publisher": "Signet / New American Library", "format": "Mass Market Paperback", "country": "US", "pages": 191, "isbn": null, "catalogNumber": "S1464", "printingNote": "December 1957; 'First Printing, December 1957' stated. Corgi UK paperback G443 also 1957 (319pp, 3/6) \u2014 month precedence unresolved; US mass market preferred, UK same-year noted. Cover price 35\u00a2.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?2231+1"}], ["Tales from the White Hart", "original-candidate", {"year": 1957, "publisher": "Ballantine Books", "format": "Mass Market Paperback", "country": "US", "pages": 151, "isbn": null, "catalogNumber": "#186", "printingNote": "January 1957 paperback original; no simultaneous hardcover; no printing statement. Cover price 35\u00a2.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?31065"}], ["Tales from the White Hart", "first-hardcover", {"year": 1970, "publisher": "Harcourt Brace & World", "format": "Hardcover", "country": "US", "pages": 179, "isbn": null, "printingNote": "First hardcover, 1970, with new preface; jacket banner 'Fifteen stories by the author of 2001: A Space Odyssey' is correct for 1970. Cover price $5.75.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?31065"}], ["The Deep Range", "original-candidate", {"year": 1957, "publisher": "Harcourt Brace", "format": "Hardcover", "country": "US", "pages": 238, "isbn": null, "printingNote": "'First Edition' stated, code 'B.4.57' per points source/seller; green textured boards, silver spine. UK Frederick Muller 1957 (224pp, 13/6) same year. Cover price $3.95.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?8531+1"}], ["The Deep Range", "first-paperback", {"year": 1958, "publisher": "Signet / New American Library", "format": "Mass Market Paperback", "country": "US", "pages": 175, "isbn": null, "catalogNumber": "S1583", "printingNote": "November 1958; 'First Printing, November, 1958' stated. Cover price 35\u00a2.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?253332+c"}], ["The Other Side of the Sky", "original-candidate", {"year": 1958, "publisher": "Harcourt Brace", "format": "Hardcover", "country": "US", "pages": 245, "isbn": null, "printingNote": "'First Edition' stated; turquoise cloth over illustrated boards / two-toned quarter cloth with three-circle design per seller descriptions. Cover price $3.95.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?38041"}], ["The Other Side of the Sky", "first-paperback", {"year": 1959, "publisher": "Signet / New American Library", "format": "Mass Market Paperback", "country": "US", "pages": 160, "isbn": null, "catalogNumber": "S1729", "printingNote": "November 1959; 'First Printing, November, 1959' stated; abridged selection from the hardcover. Cover price 35\u00a2.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?38041"}], ["A Fall of Moondust", "original-candidate", {"year": 1961, "publisher": "Harcourt Brace & World", "format": "Hardcover", "country": "US", "pages": 248, "isbn": null, "printingNote": "'First edition' stated; blue/turquoise cloth. UK Gollancz Sept 1961 (224pp, 16/-) same year. Cover price $3.95.", "source": "https://www.isfdb.org/cgi-bin/title.cgi?1969+1"}], ["A Fall of Moondust", "first-paperback", {"year": 1963, "publisher": "Dell", "format": "Mass Market Paperback", "country": "US", "pages": 240, "isbn": null, "catalogNumber": "#2463", "printingNote": "January 1963; 'First DELL printing\u2014January, 1963', no number line. April 1963 reprint same catalog/price; Canadian 50\u00a2 variant same date.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?253572"}], ["Tales of Ten Worlds", "original-candidate", {"year": 1962, "publisher": "Harcourt Brace & World", "format": "Hardcover", "country": "US", "pages": 245, "isbn": null, "printingNote": "12 September 1962; 'First Edition' [Currey]. Longmans Canada C$4.95 same year; Gollancz UK 1963 (16/-). Cover price $3.95.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?34358+c"}], ["Tales of Ten Worlds", "first-paperback", {"year": 1964, "publisher": "Dell", "format": "Mass Market Paperback", "country": "US", "pages": 224, "isbn": null, "catalogNumber": "#8467", "printingNote": "February 1964; 'First Dell Printing\u2014February, 1964' stated. Cover price 50\u00a2.", "source": "http://www.isfdb.org/cgi-bin/pl.cgi?178381"}], ["Dolphin Island", "original-candidate", {"year": 1963, "publisher": "Holt, Rinehart and Winston", "format": "Hardcover", "country": "US", "pages": 186, "isbn": null, "printingNote": "'First edition' stated; $3.50 trade (also $3.27 library price record). Two bindings, no priority: trade boards with jacket; pictorial/reinforced library binding reproducing jacket, no dust jacket. UK Gollancz 1963 (186pp, 12/6, Alan Breese jacket per seller).", "source": "https://www.isfdb.org/cgi-bin/title.cgi?13157+1"}], ["Dolphin Island", "first-paperback", {"year": 1968, "publisher": "Berkley Highland", "format": "Mass Market Paperback", "country": "US", "pages": 143, "isbn": null, "catalogNumber": "Highland F1495", "printingNote": "January 1968 (printing history in 1971 Berkley Medallion S1914: Highland Jan 1968, 2nd Aug 1969, Medallion Jan 1971 3rd). UK Dragon D88 also 1968 (126pp, 2/6, Peter Archer) \u2014 US mass market preferred, UK same-year noted. Cover price 50\u00a2.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?253541+c"}], ["Glide Path", "original-candidate", {"year": 1963, "publisher": "Harcourt Brace & World", "format": "Hardcover", "country": "US", "pages": 229, "isbn": null, "printingNote": "'First edition' stated. Jacket artist unknown in ISFDB/SFE. Cover price $4.50.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?15511+f"}], ["Glide Path", "first-paperback", {"year": 1965, "publisher": "Dell", "format": "Mass Market Paperback", "country": "US", "pages": 224, "isbn": null, "catalogNumber": "#2919", "printingNote": "March 1965; 'First Dell Printing - March, 1965', no number line. Cover price 50\u00a2.", "source": "https://www.isfdb.org/cgi-bin/pl.cgi?250714+c"}], ["The Nine Billion Names of God", "original-candidate", {"year": 1967, "publisher": "Harcourt Brace & World", "format": "Hardcover", "country": "US", "pages": 277, "isbn": null, "printingNote": "'First Edition' on copyright page; LCCN 67-16086; pre-ISBN trade edition. Cover price $4.75.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Nine Billion Names of God", "first-paperback", {"year": 1974, "publisher": "Signet / New American Library", "format": "Mass Market Paperback", "country": "US", "pages": 240, "isbn": null, "catalogNumber": "Y5949", "printingNote": "'First Printing, June, 1974' over number line 1-9. First US mass-market paperback. Cover price $1.25.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["2001: A Space Odyssey", "original-candidate", {"year": 1968, "publisher": "New American Library", "format": "Hardcover", "country": "US", "pages": 221, "isbn": null, "printingNote": "'FIRST PRINTING' on copyright page; 28 June 1968; movie-scene endpapers; 'H0269' on jacket back; no book-club indicator. Cover price $4.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["2001: A Space Odyssey", "first-paperback", {"year": 1968, "publisher": "Signet / New American Library", "format": "Mass Market Paperback", "country": "US", "pages": 221, "isbn": null, "catalogNumber": "Q3580", "printingNote": "'First Printing, July, 1968' on copyright page. Photoplay/movie tie-in with 16 pages of film stills. Cover price 95c.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Wind from the Sun", "original-candidate", {"year": 1972, "publisher": "Harcourt Brace Jovanovich", "format": "Hardcover", "country": "US", "pages": 193, "isbn": "0-15-196810-1", "printingNote": "April 1972, before Gollancz UK (Aug 1972). Cover price $5.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Wind from the Sun", "first-paperback", {"year": 1973, "publisher": "Signet / New American Library", "format": "Mass Market Paperback", "country": "US", "pages": 168, "isbn": null, "catalogNumber": "Q5581", "printingNote": "'First Printing, July, 1973', number line 1-9. Cover price 95c.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Rendezvous with Rama", "original-candidate", {"year": 1973, "publisher": "Victor Gollancz", "format": "Hardcover", "country": "UK", "pages": 256, "isbn": "0-575-01587-X", "printingNote": "June 1973, about two months before US edition; no statement of printing on copyright page. Cover price \u00a32.00.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Rendezvous with Rama", "first-paperback", {"year": 1974, "publisher": "Ballantine Books", "format": "Mass Market Paperback", "country": "US", "pages": 276, "isbn": "0-345-24175-4", "printingNote": "'First Printing: September, 1974'. Die-cut cover with fold-out double-sheet illustration beneath. Cover price $1.75.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Best of Arthur C. Clarke", "original-candidate", {"year": 1973, "publisher": "Sidgwick & Jackson", "format": "Hardcover", "country": "UK", "pages": 336, "isbn": "0-283-97979-8", "printingNote": "October 1973. Cover price \u00a32.50.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Best of Arthur C. Clarke", "first-paperback", {"year": 1973, "publisher": "Sphere", "format": "Mass Market Paperback", "country": "UK", "pages": 336, "isbn": "0-7221-2426-0", "printingNote": "ISFDB records conflict: 1973 and Jan 1974, same ISBN/price/pages. Priority vs Sidgwick Oct 1973 unresolved. UK MM is the slot: no US MM exists (exception to US preference). Cover price 40p.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Imperial Earth", "original-candidate", {"year": 1975, "publisher": "Victor Gollancz", "format": "Hardcover", "country": "UK", "pages": 287, "isbn": "0-575-02011-3", "printingNote": "September 1975; cut/shortened text; subtitle present; no statement of printing. Cover price \u00a33.50.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Imperial Earth", "first-paperback", {"year": 1976, "publisher": "Ballantine Books", "format": "Mass Market Paperback", "country": "US", "pages": 305, "isbn": "0-345-25352-3", "printingNote": "November 1976; follows restored US text. Die-cut cover. Cover price $1.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Fountains of Paradise", "original-candidate", {"year": 1979, "publisher": "Victor Gollancz", "format": "Hardcover", "country": "UK", "pages": 255, "isbn": "0-575-02520-4", "printingNote": "January 1979 per ISFDB; US HBJ also Jan 1979 - SFE/points sources put Gollancz first, same-month caveat stands. Cover price \u00a34.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Fountains of Paradise", "first-paperback", {"year": 1980, "publisher": "Del Rey / Ballantine", "format": "Mass Market Paperback", "country": "US", "pages": 305, "isbn": "0-345-25356-6", "printingNote": "February 1980. Cover price $2.50.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["2010: Odyssey Two", "original-candidate", {"year": 1982, "publisher": "Del Rey / Ballantine", "format": "Hardcover", "country": "US", "pages": 291, "isbn": "0-345-30305-9", "printingNote": "December 1982; first US trade hardcover, two months after Phantasia limited. Cover price $14.95. Phantasia Press signed limited ($50) is a separate state, not the trade first.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["2010: Odyssey Two", "first-paperback", {"year": 1984, "publisher": "Del Rey / Ballantine", "format": "Mass Market Paperback", "country": "US", "pages": 335, "isbn": "0-345-30306-7", "printingNote": "February 1984 first US mass-market edition. ISFDB copyright-page note: 'First Hardcover Edition: December 1982; First International Edition: August 1983; First U.S. Edition: February 1984.' Cover price $3.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Sentinel", "original-candidate", {"year": 1983, "publisher": "Berkley Books", "format": "Trade Paperback", "country": "US", "pages": 303, "isbn": "0-425-06183-3", "printingNote": "November 1983; paperback original in trade format (Byron Preiss Masterworks) - trade exception, no earlier hardcover or MM. Cover price $6.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Sentinel", "first-paperback", {"year": 1986, "publisher": "Berkley Books", "format": "Mass Market Paperback", "country": "US", "pages": 260, "isbn": "0-425-09389-1", "printingNote": "December 1986; ISFDB: '1st mass market printing'. Cover price $3.50.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Songs of Distant Earth", "original-candidate", {"year": 1986, "publisher": "Del Rey / Ballantine", "format": "Hardcover", "country": "US", "pages": 256, "isbn": "0-345-33219-9", "printingNote": "'First Edition: May 1986'; copyright page lists trade ISBN, limited ISBN, LCCN 85-26825. Cover price $17.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Songs of Distant Earth", "first-paperback", {"year": 1987, "publisher": "Del Rey / Ballantine", "format": "Mass Market Paperback", "country": "US", "pages": 319, "isbn": "0-345-32240-1", "printingNote": "May 1987; ISFDB: '1st mass market printing' (US). Cover price $4.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["2061: Odyssey Three", "original-candidate", {"year": 1988, "publisher": "Grafton", "format": "Hardcover", "country": "UK", "pages": 254, "isbn": "0-246-13323-6", "printingNote": "January 1988; Del Rey US also Jan 1988 - same-month priority unresolved, SFE order favours Grafton. Cover price \u00a310.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["2061: Odyssey Three", "first-paperback", {"year": 1989, "publisher": "Del Rey / Ballantine", "format": "Mass Market Paperback", "country": "US", "pages": 271, "isbn": "0-345-35879-1", "printingNote": "May 1989 first US mass-market edition (C$6.50 Canada). Cover price $4.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Cradle", "original-candidate", {"year": 1988, "publisher": "Victor Gollancz", "format": "Hardcover", "country": "UK", "pages": 309, "isbn": "0-575-04164-1", "printingNote": "First edition Jun 1988. US hardcover Warner Aug 1988, 0-446-51379-2, $18.95, 293pp, cover Jim Warren. Cover price \u00a311.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Cradle", "first-paperback", {"year": 1989, "publisher": "Warner Books", "format": "Mass Market Paperback", "country": "US", "pages": 408, "isbn": "0-446-35601-8", "printingNote": "First paperback Jul 1989. TRAP: same ISBN reissued at $5.99 (1998 Aspect, 10th printing) - cover price is the tell. Cover price $4.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Rama II", "original-candidate", {"year": 1989, "publisher": "Victor Gollancz", "format": "Hardcover", "country": "UK", "pages": 377, "isbn": "0-575-04545-0", "printingNote": "First edition Nov 1989, typographic jacket. US hardcover Bantam Spectra Dec 1989, 0-553-05714-6, $18.95, x+420pp, cover Paul Swendsen (SFE's Swendsen credit is the US edition, not UK). TRAPS: Guild Publishing book-club CN 6217 (same art); SFBC 15741 Mar 1990 $8.98, ix+406pp. Cover price \u00a312.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Rama II", "first-paperback", {"year": 1990, "publisher": "Bantam Spectra", "format": "Mass Market Paperback", "country": "US", "pages": null, "isbn": "0-553-28658-7", "printingNote": "First paperback Dec 1990. Later same-ISBN printings $5.99/$6.99. Cover price $5.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Tales from Planet Earth", "original-candidate", {"year": 1989, "publisher": "Legend", "format": "Hardcover", "country": "UK", "pages": 313, "isbn": "0-7126-3480-0", "printingNote": "First edition Dec 1989 (SFE dates 1990). Only US hardcover is SFBC Dec 1990 #17646 $5.98 - book-club trap. Cover price \u00a312.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Tales from Planet Earth", "first-paperback", {"year": 1990, "publisher": "Bantam Spectra", "format": "Trade Paperback", "country": "US", "pages": 307, "isbn": "0-553-34883-3", "printingNote": "First paperback Jun 1990, trade format only in US. UK Legend paperback Jul 1990, 0-09-969080-2, \u00a33.99, Whelan art, mass-market size - noted but US trade is chronologically first. Cover price $9.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Beyond the Fall of Night", "original-candidate", {"year": 1990, "publisher": "Ace/Putnam", "format": "Hardcover", "country": "US", "pages": 298, "isbn": "0-399-13499-9", "printingNote": "First edition Jul 1990. SFBC #17326 (xi+245pp) is book-club trap. UK Gollancz 1991 variant title edition with David Farren jacket. Cover price $19.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Beyond the Fall of Night", "first-paperback", {"year": 1991, "publisher": "Ace Books", "format": "Mass Market Paperback", "country": "US", "pages": 339, "isbn": "0-441-05612-1", "printingNote": "First paperback May 1991 (AbeBooks sellers say April 1991, 'First Ace Edition'). 1998 5th printing same ISBN at $5.99 - price is the tell. Cover price $4.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Ghost from the Grand Banks", "original-candidate", {"year": 1990, "publisher": "Victor Gollancz", "format": "Hardcover", "country": "UK", "pages": 253, "isbn": "0-575-04906-5", "printingNote": "First edition Oct 1990. US hardcover Bantam Spectra Dec 1990, 0-553-07222-6, $19.95, 274pp, cover Paul Swendsen. SFBC #18072 Apr 1991 trap. Cover price \u00a312.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Ghost from the Grand Banks", "first-paperback", {"year": 1992, "publisher": "Bantam Spectra", "format": "Mass Market Paperback", "country": "US", "pages": 274, "isbn": "0-553-29387-7", "printingNote": "First US paperback Jan 1992 with NEW Swendsen art differing from 1990 US hardcover Swendsen (ISFDB coverart note: DO NOT MERGE). TRAP: Bantam export paperback Oct 1991, 0-553-18045-2, same price/pages - 0-553-18xxx prefix = export edition, not the domestic first. Cover price $5.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["More Than One Universe", "original-candidate", {"year": 1991, "publisher": "Bantam Spectra", "format": "Mass Market Paperback", "country": "US", "pages": 554, "isbn": "0-553-29189-0", "printingNote": "Paperback original Sep 1991. SFE's 'hb' listing for this title is an error. Cover price $4.99. Mass-market paperback original; no hardcover edition exists.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Garden of Rama", "original-candidate", {"year": 1991, "publisher": "Victor Gollancz", "format": "Hardcover", "country": "UK", "pages": 398, "isbn": "0-575-05169-8", "printingNote": "First edition Sep 1991, 'The stunning new novel in the RAMA cycle' strapline, green-ring design. US hardcover Bantam Spectra Sep 1991, 0-553-07261-7, $20.00, 441pp, Swendsen (jacket illus. (c)1990). SFBC #14475 Oct 1991 $9.98 trap. Cover price \u00a314.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Garden of Rama", "first-paperback", {"year": 1992, "publisher": "Bantam Spectra", "format": "Mass Market Paperback", "country": "US", "pages": 518, "isbn": "0-553-29817-8", "printingNote": "First US paperback Oct 1992, same Swendsen art as US hardcover. TRAP: export edition Jul 1992, 0-553-18093-2 (later printing copyright page: 'Bantam export edition July 1992. Bantam edition October 1992'). Later same-ISBN $6.99/$7.99. Cover price $5.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Rama Revealed", "original-candidate", {"year": 1993, "publisher": "Victor Gollancz", "format": "Hardcover", "country": "UK", "pages": 477, "isbn": "0-575-05577-4", "printingNote": "First edition Nov 1993, 'The astonishing finale to the Rama story' strapline. US hardcover Bantam Spectra Mar 1994, 0-553-09536-6, $22.95, 466pp, cover Stephen Youll. SFBC #02857 Apr 1994 $10.98 trap. Cover price \u00a315.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Rama Revealed", "first-paperback", {"year": 1995, "publisher": "Bantam Spectra", "format": "Mass Market Paperback", "country": "US", "pages": null, "isbn": "0-553-56947-3", "printingNote": "First paperback Feb 1995. Later same-ISBN $6.99. Cover price $5.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Hammer of God", "original-candidate", {"year": 1993, "publisher": "Victor Gollancz", "format": "Hardcover", "country": "UK", "pages": 205, "isbn": "0-575-05616-9", "printingNote": "First edition Jun 1993, 'His superb new novel' strapline. US hardcover Bantam Spectra Jul 1993, 0-553-09557-9, $19.95, xi+226pp, cover Stephen Youll. BCA book-club CN 1567 (Mennim art) trap. Cover price \u00a314.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Hammer of God", "first-paperback", {"year": 1994, "publisher": "Bantam Spectra", "format": "Mass Market Paperback", "country": "US", "pages": 240, "isbn": "0-553-56871-X", "printingNote": "First US mass market Nov 1994. UK Orbit trade paperback Jun 1994 (\u00a37.99) is earlier but trade; Orbit mass market Apr 1995, cover John Avon. Later same-ISBN US printings $6.99/$7.99. Cover price $5.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Richter 10", "original-candidate", {"year": 1996, "publisher": "Victor Gollancz", "format": "Hardcover", "country": "UK", "pages": 341, "isbn": "0-575-06116-2", "printingNote": "First edition Feb 1996. US hardcover Bantam Spectra Mar 1996, 0-553-09708-3, $22.95, 373pp, jacket artist uncredited in ISFDB. Cover price \u00a315.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Richter 10", "first-paperback", {"year": 1997, "publisher": "Bantam Spectra", "format": "Mass Market Paperback", "country": "US", "pages": 407, "isbn": "0-553-57333-0", "printingNote": "First US mass market May 1997. UK Vista paperback Dec 1996, 0-575-60110-8, \u00a35.99, 446pp, Splash art, is earlier - noted; US mass market taken per catalog rule. Cover price $6.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["3001: The Final Odyssey", "original-candidate", {"year": 1997, "publisher": "Del Rey / Ballantine", "format": "Hardcover", "country": "US", "pages": 263, "isbn": "0-345-31522-7", "printingNote": "First edition Mar 1997 (US first this time). UK Voyager hardcover Mar 1997, 0-246-12689-2, \u00a316.99, 273pp, cover Chris Moore. SFBC #15231 Apr 1997, 197pp, trap. ISFDB also lists a spurious trade paperback carrying the hardcover ISBN - ignore. Cover price $25.00.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["3001: The Final Odyssey", "first-paperback", {"year": 1998, "publisher": "Del Rey / Ballantine", "format": "Mass Market Paperback", "country": "US", "pages": 11, "isbn": "0-345-42349-6", "printingNote": "First domestic mass market Mar 1998. TRAPS: international mass-market edition Nov 1997 and UK Voyager paperback Nov 1997, 0-586-06624-1, \u00a35.99, Chris Moore art, both earlier. Later US printings $7.99; post-2008 printings mention Clarke's death in About the Author - anachronism tell. Cover price $6.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Trigger", "original-candidate", {"year": 1999, "publisher": "Harper Voyager", "format": "Hardcover", "country": "UK", "pages": 550, "isbn": "0-00-224711-9", "printingNote": "First edition Nov 1999. US hardcover Bantam Spectra Dec 1999, 0-553-10458-6, $24.95, 447pp, cover Honi Werner. BCA book-club CN 1086 and SFBC #17191 Jan 2000 $12.50 (550pp, UK pagination) traps. Cover price \u00a317.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Trigger", "first-paperback", {"year": 2000, "publisher": "Bantam Spectra", "format": "Mass Market Paperback", "country": "US", "pages": 626, "isbn": "0-553-57620-8", "printingNote": "First US mass market Sep 2000. UK Voyager trade paperback Jun 2000 (\u00a311.99, Gambino) earlier but trade; UK mass market Nov 2000, 0-00-648383-6, \u00a36.99, cover Bob Warner per ISFDB. Cover price $6.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Collected Stories of Arthur C. Clarke", "original-candidate", {"year": 2000, "publisher": "Victor Gollancz", "format": "Hardcover", "country": "UK", "pages": 966, "isbn": "0-575-07065-X", "printingNote": "First edition 2000. US hardcover Tor Feb 2001, 0-312-87821-4, $29.95, cover Drive Communications. SFBC #35027 $14.98 trap. Cover price \u00a320.00.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Collected Stories of Arthur C. Clarke", "first-paperback", {"year": 2001, "publisher": "Victor Gollancz", "format": "Trade Paperback", "country": "UK", "pages": 966, "isbn": null, "catalogNumber": "1-85798-323-8", "printingNote": "First paperback Oct 2001, trade only anywhere. US Orb trade Jan 2002, 0-312-87860-5, $17.95 (later $19.95), Drive Communications art. Cover price \u00a39.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Light of Other Days", "original-candidate", {"year": 2000, "publisher": "Tor", "format": "Hardcover", "country": "US", "pages": 316, "isbn": "0-312-87199-6", "printingNote": "First edition Mar 2000. UK Voyager Sep 2000, 0-00-224704-6, \u00a317.99, 312pp, cover Steve Stone/Bob Warner. SFBC #06070 trap. Cover price $24.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Light of Other Days", "first-paperback", {"year": 2001, "publisher": "Tor", "format": "Mass Market Paperback", "country": "US", "pages": 370, "isbn": "0-812-57640-3", "printingNote": "First paperback Jan 2001. UK trade May 2001, UK mass market 2002. Cover price $7.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Time's Eye", "original-candidate", {"year": 2004, "publisher": "Del Rey / Ballantine", "format": "Hardcover", "country": "US", "pages": 337, "isbn": "0-345-45248-8", "printingNote": "First print edition 13 Jan 2004, with bound-in CD-ROM containing two Baxter novels and author information - a first-edition point. UK Gollancz hardcover 17 Jun 2004, 0-575-07530-9, \u00a312.99, 263pp, cover Terry Pastor/Ridgeway Design. SFBC #62611 Feb 2004 $13.99 trap (lacks price, SFBC number on back jacket). Cover price $26.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Time's Eye", "first-paperback", {"year": 2005, "publisher": "Del Rey / Ballantine", "format": "Mass Market Paperback", "country": "US", "pages": null, "isbn": "0-345-45247-X", "printingNote": "First US mass market Mar 2005. UK Gollancz trade Nov 2004 (\u00a39.99) earlier but trade; UK mass market May 2005 \u00a36.99. Cover price $7.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Sunstorm", "original-candidate", {"year": 2005, "publisher": "Del Rey / Ballantine", "format": "Hardcover", "country": "US", "pages": 328, "isbn": "0-345-45250-X", "printingNote": "First edition Mar 2005. UK Gollancz Jul 2005, 0-575-07531-7, \u00a312.99, 251pp, Ridgeway Design; simultaneous UK trade 0-575-07654-2 \u00a310.99. SFBC Apr 2005 trap. Cover price $25.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Sunstorm", "first-paperback", {"year": 2006, "publisher": "Del Rey / Ballantine", "format": "Mass Market Paperback", "country": "US", "pages": 356, "isbn": "0-345-45251-8", "printingNote": "First US mass market 28 Feb/Mar 2006. UK mass market Apr 2006 \u00a36.99, Ridgeway design. Cover price $7.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Firstborn", "original-candidate", {"year": 2007, "publisher": "Del Rey / Ballantine", "format": "Hardcover", "country": "US", "pages": 364, "isbn": "978-0-345-49157-2", "printingNote": "First edition 26 Dec 2007 (Penguin Random House); LCCN 2007028329. UK Gollancz hardcover Jun 2008, 978-0-575-08340-0, \u00a316.99, 289pp, Stevenson art; UK trade same month \u00a311.99. SFBC Jan 2008 trap. Cover price $25.95.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["Firstborn", "first-paperback", {"year": 2008, "publisher": "Del Rey / Ballantine", "format": "Mass Market Paperback", "country": "US", "pages": 410, "isbn": "978-0-345-49158-9", "printingNote": "First US mass market 28 Oct/Nov 2008. UK mass market Feb 2009 \u00a36.99. Cover price $7.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Last Theorem", "original-candidate", {"year": 2008, "publisher": "Del Rey / Ballantine", "format": "Hardcover", "country": "US", "pages": 299, "isbn": "978-0-345-47021-8", "printingNote": "First edition Aug 2008. UK HarperVoyager hardcover Aug 2008, 978-0-00-728998-1, \u00a318.99, cover Tim Brown; simultaneous UK trade 978-0-00-729000-0 \u00a312.99. SFBC Aug 2008 $14.99 and Easton Press signed edition Oct 2008 traps. Cover price $27.00.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}], ["The Last Theorem", "first-paperback", {"year": 2009, "publisher": "Del Rey / Ballantine", "format": "Mass Market Paperback", "country": "US", "pages": 416, "isbn": "978-0-345-47022-5", "printingNote": "First US mass market 28 Jul 2009. US trade paperback Aug 2009, 978-0-345-47023-2, $15.00, 336pp, is LATER - do not use as first paperback. UK mass market Mar 2009, 978-0-00-729002-4, \u00a37.99, xv+423pp, cover Chad Baker, is earlier - noted; US mass market taken per catalog rule. Cover price $7.99.", "source": "https://sf-encyclopedia.com/entry/clarke_arthur_c"}]])patch(title,role,fields);
 const setPoints=(title,role,points,pointsSource)=>{const e=editions.find(e=>e.workId===author+"::"+title&&e.role===role);if(e)Object.assign(e,{points,pointsSource});};
 setPoints("Prelude to Space","original-candidate","25\u00a2 on cover, Galaxy Science Fiction Novel No. 3. First-printing tell: no printing statement; subtitle 'A Compellingly Realistic Novel of Interplanetary Flight'. Traps: Ballantine #68 (1954, 35\u00a2) is not the first paperback; retitled Master of Space (Lancer 72-610, 1961, 50\u00a2) and The Space Dreamers (1969).","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("Prelude to Space","first-hardcover","9/6 jacket price. First-printing tell: 1953 Sidgwick & Jackson imprint with revised text. Trap: Gnome Press US hardcover 1954 ($2.50, 191pp, Emsh jacket, 'First Edition' stated) is first US hardcover only, not first hardcover.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("The Sands of Mars","original-candidate","10/6 jacket price. First-printing tell: 1951 Sidgwick & Jackson, 219pp plus map. Traps: Gnome Press US hardcover Sands of Mars (Apr 1952, $2.75, Ric Binkley) says 'FIRST EDITION' but is first US only; a Gnome second edition exists without that line; SFBC Gnome $1.00 (1953).","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("The Sands of Mars","first-paperback","25\u00a2, Pocket #989. First-printing tell: February 1954 first printing stated; copyright page notes Gnome and SFBC printings. Traps: Permabooks M4149 (Aug 1959, 35\u00a2) reuses the Schulz art and is often sold as the first paperback; Corgi UK paperback T43 is also 1954 (2/-) \u2014 Pocket is the US/first-listed paperback, same-year UK issue noted.","https://www.isfdb.org/cgi-bin/pl.cgi?271738");
 setPoints("Islands in the Sky","original-candidate","$2.00 jacket price. First-printing tells: 'First edition' stated and rear jacket panel listing 10 Winston titles. Traps: Winston/Holt reprintings 1954\u20131964 reuse the Schomburg jacket \u2014 rear-panel title count and price distinguish the first; UK Sidgwick & Jackson 1952 (190pp, 8/6, R. A. Smith jacket) drops the preface 'Cities in Space' and SFE lists it first.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("Islands in the Sky","first-paperback","35\u00a2 (Canadian copies may carry a 50\u00a2 sticker). First-printing tell: Signet S1769, March 1960, first printing stated. Traps: heavily abridged text; Digit Books UK paperback R802 (1964, 2/6) is first UK paperback, later.","https://www.isfdb.org/cgi-bin/title.cgi?11176+1");
 setPoints("Against the Fall of Night","original-candidate","$2.75 jacket price. First-printing tell: 'FIRST EDITION' on copyright page, Gnome Press 1953. Trap: jacket artist credited 'Frank Kelly Frease' [sic] for Frank Kelly Freas \u2014 the misspelling is correct for the first edition.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("Against the Fall of Night","first-paperback","25\u00a2, Perma Star #310. First-printing tell: 1954 Permabooks issue, 160pp. Traps: Pyramid paperbacks from 1960 (G554, 35\u00a2, Robert Engle cover) are reprints; artist attribution disputed \u2014 ISFDB credits Richard Powers (uncredited, no visible signature), one seller says Robert Engle, but Engle is the Pyramid cover artist, so Powers is the better attribution.","https://www.isfdb.org/cgi-bin/pl.cgi?156371");
 setPoints("Childhood's End","original-candidate","$2.00 with code 'H 33' at top of front jacket flap (some seller text wrongly gives $1.50 by conflating simultaneous-issue prices). First-printing tells: no printing statement; back panel black-and-white photo of young Clarke. Trap: UK Sidgwick & Jackson 1954 is later.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("Childhood's End","first-paperback","35\u00a2, Ballantine #33. First-printing tell: NO printing statement; a stated September 1953 printing is the second. Traps: 1964 Ballantine U2111 (50\u00a2, 6th printing) reuses Powers art and is wrongly sold as 'first mass market'.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("Expedition to Earth","original-candidate","$2.00, H-52. First-printing tell: no printing statement, December 1953 Ballantine. Traps: UK Sidgwick & Jackson 1954 retitles three stories; advance galley in grey wrappers is not the trade edition. Note the hardcover jacket (yellow/black abstract) and paperback cover (red rock/figure) are DIFFERENT Powers designs.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("Expedition to Earth","first-paperback","35\u00a2, Ballantine #52. First-printing tell: no printing statement. Traps: Ballantine 472K (1961, 2nd), U2112 (1965, 50\u00a2, 3rd), later Fernandes covers.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("Earthlight","original-candidate","$2.75, H-97. First-printing tell: no printing statement. Traps: Frederick Muller UK hardcover March 1955 (10/6, 222pp); Harcourt 1972 'first edition thus' ($5.95, BCDE code, Apollo photo jacket, new preface) is a reprint sellers date to 1955 from the copyright page.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("Earthlight","first-paperback","35\u00a2, Ballantine #97. First-printing tell: no printing statement, code 97 and 35\u00a2 intact. Traps: August 1955 reprint same #97/35\u00a2; Ballantine #249 (Nov 1957) is a later printing; Pan UK paperback 420 (1957) is first UK paperback.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("Reach for Tomorrow","original-candidate","$2.00, H-135. First-printing tells: no printing statement; 'This is an original collection\u2014not a reprint'; LCCN 56-8164. Traps: Gollancz UK 1962 is first UK, not first; a facsimile-jacket copy circulates on AbeBooks and must not be used as cover art.","https://www.isfdb.org/cgi-bin/pl.cgi?178369");
 setPoints("Reach for Tomorrow","first-paperback","35\u00a2, Ballantine #135. First-printing tell: no printing statement. Traps: Dec 1957 second printing same #135/35\u00a2; U2110 Dec 1963 (50\u00a2, 3rd) reuses part of the Powers art.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("The City and the Stars","original-candidate","$3.75 jacket price. First-printing tell: 'First Edition' stated, Harcourt 1956. Traps: SFBC Oct 1956 ($1.15, 184pp) reuses Salter art \u2014 no flap price plus blind-stamped shape on rear board, may still say 'First Edition'; Harbrace HPL1 ($0.95) is a late-1960s reprint dated 1956 by sellers.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("The City and the Stars","first-paperback","35\u00a2, Signet S1464 \u2014 not 60\u00a2 (that is P3429, 1968). First-printing tell: 'First Printing, December 1957' stated. Traps: later Signets D1858/P3429/Y6452/W7990 keep 191pp and Powers-derived art at rising prices.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("Tales from the White Hart","original-candidate","35\u00a2, Ballantine #186. First-printing tell: no printing statement, Jan 1957. Traps: Ballantine #539 (1961, 2nd), U2113 (1966, 50\u00a2, 3rd), 01562 (1969, 75\u00a2), 1977 Fernandes cover; 50th Anniversary PS edition adds a new Baxter story and is not a first.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("Tales from the White Hart","first-hardcover","$5.75 jacket price. First-printing tell: 'First Edition' statement \u2014 some 1970 Harcourt copies without it are later printings. Trap: do not mistake the 2001 banner for an anachronism; it belongs to this 1970 issue.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("The Deep Range","original-candidate","$3.95 jacket price. First-printing tells: 'First Edition' plus B.4.57 code. Trap: Harbrace Paperbound Library copies dated '1957' by sellers (Paul Bacon cover, c.1970) are late reprints.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("The Deep Range","first-paperback","35\u00a2, Signet S1583. First-printing tell: November 1958 first printing stated. Trap: D2528 (July 1964, 50\u00a2) reuses the Lehr art.","https://www.isfdb.org/cgi-bin/pl.cgi?253332+c");
 setPoints("The Other Side of the Sky","original-candidate","$3.95 jacket price. First-printing tell: 'First Edition' stated, Harcourt 1958. Trap: Harbrace HPL25 (1968, 75\u00a2) has fuller text but is a late reprint.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("The Other Side of the Sky","first-paperback","35\u00a2 US, Signet S1729 \u2014 50\u00a2 copies carry an official Signet sticker and were sold in Canada. First-printing tell: November 1959 first printing stated. Traps: Signet D2433 (Feb 1964, 50\u00a2, 2nd); Harbrace HPL25 (1968) fuller but late; paperback text is an abridged selection.","https://www.isfdb.org/cgi-bin/title.cgi?38041");
 setPoints("A Fall of Moondust","original-candidate","$3.95 jacket price. First-printing tell: 'First edition' stated, Harcourt 1961. Traps: Harbrace HPL46 (Hal Siegel, $1.25) is a late reprint dated 1961 by sellers; Signet Y5844 (1974, $1.25, Dean Ellis) and Pan 1964 UK paperback are later.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("A Fall of Moondust","first-paperback","50\u00a2, Dell #2463. First-printing tell: 'First DELL printing\u2014January, 1963' stated. Trap: April 1963 reprint is indistinguishable by cover price/catalog \u2014 check the printing statement.","https://www.isfdb.org/cgi-bin/pl.cgi?253572");
 setPoints("Tales of Ten Worlds","original-candidate","$3.95 jacket price. First-printing tell: Harcourt 1962 first edition. Traps: sellers attach later ISBN 015187980X to the 1962 hardcover; jacket artist unknown/uncredited in ISFDB and SFE \u2014 do not invent a credit.","https://www.isfdb.org/cgi-bin/pl.cgi?34358+c");
 setPoints("Tales of Ten Worlds","first-paperback","50\u00a2, Dell #8467. First-printing tell: February 1964 first Dell printing stated. Traps: Signet Q5452 (Apr 1973, 95\u00a2, Fernando Fernandez) is first Signet, not first paperback; Harbrace HPL47 ($1.25, Hal Siegel, 'Co-author of 2001' banner) is late-1960s; Corgi 1971 later. Cover artist uncredited/no signature (an aggregate 'Weitz' credit is unverified \u2014 not used).","http://www.isfdb.org/cgi-bin/pl.cgi?178381");
 setPoints("Dolphin Island","original-candidate","$3.50 trade jacket price. First-printing tell: 'First edition' stated, Holt 1963. Traps: Holt 6th printing 1967 and 9th printing 1975 ($4.95) sold as '1963 first'; library binding without jacket is a binding variant, not a later edition.","https://www.nocloo.com/arthur-c-clarke-first-edition-books-identification-points/");
 setPoints("Dolphin Island","first-paperback","50\u00a2, Berkley Highland F1495. First-printing tell: January 1968 Highland issue. Traps: 1971 Berkley Medallion S1914 ($0.75, Paul Lehr) is third printing \u2014 Lehr credit belongs to 1971, do not automatically credit him for 1968; Puffin 1986 and Ace 1987 are late.","https://www.isfdb.org/cgi-bin/pl.cgi?253541+c");
 setPoints("Glide Path","original-candidate","$4.50 jacket price. First-printing tell: 'First edition' stated, Harcourt 1963. Traps: UK Sidgwick & Jackson hardcover 1969 (ISBN 0283980664) is late; Harbrace HPL49 paperback is a late-1960s reprint dated 1963 by sellers.","https://www.isfdb.org/cgi-bin/pl.cgi?15511+f");
 setPoints("Glide Path","first-paperback","50\u00a2, Dell #2919. First-printing tell: March 1965 first Dell printing stated. Traps: Signet Q5582/Y7049 (1973, $1.25) is a reprint; sellers misdate the Dell to 1963.","https://www.isfdb.org/cgi-bin/pl.cgi?250714+c");
 setPoints("The Nine Billion Names of God","original-candidate","$4.75 jacket price, intact on unclipped copies; Black jacket, large orange/red circle, white lettering; Harcourt, Brace & World spine imprint; Blue cloth boards; Trap: ISBN 0-15-665895-X in online metadata belongs to the later Harbrace Paperbound issue, not this hardcover","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Nine Billion Names of God","first-paperback","$1.25 and Y5949 printed top of front cover ('SIGNET 451-Y5949 $1.25'); 'By the Author of 2001' banner; asteroid against orange sun art; Trap: undated Harbrace Paperbound Library issue (HPL 50, ISBN 0-15-665895-X, $1.45, 277pp) predates Signet if c.1970 dating holds, but is a school/library paperbound, not mass market; date unverified - flagged for Scott's call; Trap: later Signet printings reuse art at $1.75/$1.95 with ISBNs; Canadian Signet issue shares catalog/price in C$","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("2001: A Space Odyssey","original-candidate","$4.95 jacket price; Cream jacket, McCall spacecraft art, 'A NOVEL BY ARTHUR C. CLARKE'; Trap: SFBC edition Sept 1968 (catalog 1499, 222pp) reuses McCall art - book club, not trade first; Trap: Hutchinson UK hardcover also 1968 (224pp, 25/-); priority vs NAL unresolved, SFE order favours NAL","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("2001: A Space Odyssey","first-paperback","95c and Q3580 top of cover: 'A SIGNET BOOK Q3580 95c'; Astronaut helmet/visor photo; 'BASED ON THE SCREENPLAY OF THE MGM FILM BY STANLEY KUBRICK and ARTHUR C. CLARKE'; Cinerama/MGM banner at foot; Trap: later Signet printings reuse design at Y5224 $1.25, W6230 $1.50 and ISBN editions $2.95/$4.95 - reject for first state","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Wind from the Sun","original-candidate","$5.95 jacket price; Orange jacket, yellow sun disc, Carl Smith design; Trap: SFBC Jan 1973 (catalog 5543, $1.49, viii+178) - book club; its 178pp pagination leaks into some 'first edition' listings; Trap: AbeBooks ISBN stock image for this ISBN is not a seller photo","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Wind from the Sun","first-paperback","95c, Q5581 top of cover; Fiery orange-red sun/planetoid art filling lower cover; Trap: later Signet Y6607 $1.25 (1975), ISBN $1.95 (1982, blue astronaut art), revised $3.50 (1987, xi+244, added stories)","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Rendezvous with Rama","original-candidate","\u00a32.00 on jacket flap, unclipped; Pennington swirling Rama interior art, yellow author/title lettering; Trap: US Harcourt Brace Jovanovich Aug 1973 ($6.95, 303pp, Hal Siegel jacket) is first US, not world first; Trap: some secondary guides call Gollancz jacket 'typographic' - wrong, it is pictorial Pennington","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Rendezvous with Rama","first-paperback","$1.75; Silver-grey die-cut cover, black typography, circular window onto Raman interior; 'By the author of 2001: A Space Odyssey / Childhood's End' - no award banner on first state; Trap: Pan UK paperback 1974 (40p, Pennington repaint) same year; later Ballantine printings add Hugo/Nebula banner claims","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Best of Arthur C. Clarke","original-candidate","\u00a32.50 jacket price; Chris Foss landed-ship art; Trap: every cover image found online is the Sphere paperback (Sphere logo top right) or a cropped scan of it; do not pass Sphere art off as the hardcover jacket; Trap: split Sphere volumes 1937-1955 (1976) and 1956-1972 (1977) are a later reissue in halves","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Best of Arthur C. Clarke","first-paperback","40p; Sphere logo top right of cover; Cream/white block lettering over Foss ship art; Trap: yellow-lettering variant and ISBN 0-7221-2437-6 AbeBooks stock image are later Sphere printings","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Imperial Earth","original-candidate","\u00a33.50 jacket price; Dark blue jacket, white lettering, Pennington Earth/ship art; Trap: US Harcourt Brace Jovanovich Jan 1976 ($7.95, xii+303, Paul Bacon) is first complete/restored text, not first edition; Trap: SFBC Apr 1976 (catalog 2049, $2.49, 275pp) book club","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Imperial Earth","first-paperback","$1.95 bottom right of cover; Fernandes art, red/white fan lettering, die-cut; Printing sequence: 2nd Dec 1976, 3rd May 1977, 4th Feb 1978 new ISBN 0-345-27615-9, $2.50 Nov 1979, $2.95 Feb 1984 - all traps; Trap: Pan UK 1980 follows shorter UK text","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Fountains of Paradise","original-candidate","\u00a34.95 on jacket flap; Terry Oakes mountain/elevator art, green title, blue author lettering; Trap: US Harcourt Brace Jovanovich Jan 1979 ($10.00, xiv+261, Paul Bacon, 'First Edition' BCDE code); Trap: BCA book club 1979 (CN 6530, Oakes art) and SFBC May 1979 (catalog 3396, $3.50, Bacon art)","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Fountains of Paradise","first-paperback","$2.50; Del Rey design: author name above stylised title, tagline 'An epic novel of two daring men, two daring dreams', Oakes art reused; Trap: Pan UK 1980 (\u00a31.25) keeps Gollancz green/blue lettering - most online photos are Pan/Gollancz, not Del Rey; Trap: later Del Rey $2.95 (1984), $3.50 (1988), $3.95 spine states; award seals postdate first state","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("2010: Odyssey Two","original-candidate","$14.95 jacket price; Michael Whelan monolith/Leonov art; Do not call this the true first edition","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("2010: Odyssey Two","first-paperback","$3.95; Whelan art, gold lettering, '#1 bestseller' banner - banner supports US 1984 state over pre-bestseller international issue; Trap: Del Rey First International Edition Aug 1983 (0-345-31282-1, $3.00, 288pp) is earlier but export/international, excluded under US-MM rule; Trap: 1984 film tie-in banners on later printings with same ISBN/price","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Sentinel","original-candidate","$6.95; Woods golden sphere art, white author/gold title lettering, 'Bestselling Author of 2010: Odyssey Two'; Trap: SFBC Mar 1984 (catalog 3289, $3.98) hardcover reuses identical Woods cover - book club; Trap: Berkley Jan 1984 $50 hardcover (0-425-06575-8, 260pp) is first hardcover but postdates original; nature/artist unverified; Trap: Barnes & Noble 1996 hardcover reprint","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Sentinel","first-paperback","$3.50; 'THE TRADE PAPERBACK BESTSELLER!' banner and 'Author of The Songs of Distant Earth' - both date it to 1986 MM, not 1983 TP; Trap: AbeBooks stock-labelled images for this ISBN; same Woods art across TP/SFBC/MM - banner is the tell","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Songs of Distant Earth","original-candidate","$17.95 jacket price; Whelan art; 'His First Novel Since 2010: Odyssey Two' banner; Trap: simultaneous limited hardcover 0-345-33525-2, $75.00; Trap: Grafton UK July 1986 (\u00a39.95, 182pp); SFBC Nov 1986 (catalog 05769, $4.98) book club","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Songs of Distant Earth","first-paperback","$4.95; spine shows 345-32240-1 (verified in seller spine photo, Postmarked From The Stars 1987 listing); NYT bestseller banner supports US 1987 state; Trap: Del Rey First International Edition Nov 1986 (0-345-33908-8, $3.95, 379pp) earlier but export issue; Trap: Grafton UK paperback 1986/87 (\u00a32.50/\u00a32.99 records conflict)","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("2061: Odyssey Three","original-candidate","\u00a310.95 jacket price; Whelan astronaut/monolith art, orange lettering; Trap: Del Rey US Jan 1988 (0-345-35173-8, $17.95, xiv+279) simultaneous - Scott may prefer US trade as slot; Trap: Guild Publishing book club CN 2035; SFBC July 1988 (catalog 11829, $4.98)","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("2061: Odyssey Three","first-paperback","$4.95; Yellow lettering, 'THE NEW YORK TIMES BESTSELLER' banner - banner supports 1989 US state; Trap: Del Rey First International Edition June 1988 (0-345-35705-1, $4.95, same pagination) earlier export issue, front nearly identical; Trap: Grafton UK paperback 1988 (\u00a32.50)","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Cradle","original-candidate","\u00a311.95 \u2014 AbeBooks first-UK-printing copies: black cloth boards, gilt spine lettering, unclipped jacket priced \u00a311.95.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Cradle","first-paperback","$4.95 \u2014 First printing states July 1989; $4.95 cover price. 'THE NATIONAL BESTSELLER' banner and 'author of 2001 and 2061' line visible on inspected image - plausible on 1989 first paperback (hardcover was a bestseller) but also carried on later same-ISBN printings, so verify $4.95 price on copy.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Rama II","original-candidate","\u00a312.95 \u2014 UK jacket is pure typography - 'The astonishing sequel to RENDEZVOUS WITH RAMA' strapline, no illustration. Do not confuse with Swendsen US art or Guild book-club issue.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Rama II","first-paperback","$5.95 \u2014 Copyright page: 'Bantam hardcover edition / December 1989; Bantam paperback edition / December 1990'; first printing number line OPM 0 9 8 7 6 5 4 3 2 1; cover art (c)1990 Swendsen; six excerpt pages at back; C$6.95.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Tales from Planet Earth","original-candidate","\u00a312.95 \u2014 AbeBooks copies: full number line, unclipped jacket. Cover artist uncredited in ISFDB/SFE, but inspected jacket art is identical to the Whelan-credited US trade paperback, so artist is Michael Whelan by art identity (inference, flagged).","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Tales from Planet Earth","first-paperback","$9.95 \u2014 'A Bantam Spectra Book / June 1990'; number line BVG 0 9 8 7 6 5 4 3 2 1; LCCN 89-18347; 'Illustrated by Michael Whelan'.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Beyond the Fall of Night","original-candidate","$19.95 \u2014 Jacket design Judith Kazdym Leeds; front jacket photograph Stock Imagery/Ron Russell (SFE's 'hb/Ron Russell' is the photo credit, not a painting).","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Beyond the Fall of Night","first-paperback","$4.95 cover price and 'First Ace Edition' statement for first printing.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Ghost from the Grand Banks","original-candidate","\u00a312.95 \u2014 UK jacket: aurora over iceberg, Stimpson art - entirely different from Swendsen US jacket.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Ghost from the Grand Banks","first-paperback","$5.99 \u2014 'Bantam paperback edition / January 1992'; number line OPM 0...1; LCCN 90-39698. Porthole-window jacket design.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("More Than One Universe","original-candidate","$4.99 \u2014 Cover strapline: 'Classic short stories from the bestselling author of 2001: A Space Odyssey and Rendezvous with Rama' - period-correct for 1991.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Garden of Rama","original-candidate","\u00a314.99 \u2014 UK jacket is typographic with green ring motif, Brettoner; US jacket is Swendsen painting. Inspected UK image shows Clarke-first byline.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Garden of Rama","first-paperback","$5.99 \u2014 First printing per number line; C$6.99. 'NEW YORK TIMES BESTSELLER' banner and 'THE SEQUEL TO RAMA II' box on inspected image - plausible on Oct 1992 first paperback after hardcover bestseller run; verify $5.99 price.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Rama Revealed","original-candidate","\u00a315.99 \u2014 UK jacket Corley (city-grid design); US jacket Youll (spherical ship) - different art.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Rama Revealed","first-paperback","$5.99 \u2014 First printing per number line; cover art (c)1995 Youll (US hardcover art (c)1994 - check whether paperback art is new or re-dated); C$7.50. 'THE NEW YORK TIMES BESTSELLER!' banner plausible on first paperback after 1994 hardcover run; verify $5.99 price.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Hammer of God","original-candidate","\u00a314.99 \u2014 UK jacket Mennim (Earth limb and asteroid); US jacket Youll (red asteroid) - different art, do not merge.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Hammer of God","first-paperback","$5.99 \u2014 Banner on inspected image: 'Bestselling author of 2001: A Space Odyssey and co-author of Rama Revealed' - Rama Revealed US edition Mar 1994, so period-correct for Nov 1994 first paperback. NYT Book Review quote 'Vintage Arthur C. Clarke' also present.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Richter 10","original-candidate","\u00a315.99 \u2014 Cover credited to Splash, based on a Landsat image (NASA/Science Photo Library). Inspected ISBN-keyed image shows white jacket, seismograph line, Golden Gate inset, McQuay name large - design appears shared with US edition; treat image as traced to ISBN but flag that UK/US jackets may be identical design.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Richter 10","first-paperback","$6.99 \u2014 US paperback jacket reuses white/seismograph design with Blackman art credit.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("3001: The Final Odyssey","original-candidate","$25.00 \u2014 Cover credit conflict resolved: jacket DESIGN by David Stevenson, jacket PHOTOGRAPH by Tim Brown / Tony Stone Images. ISFDB credits Brown, SFE/Locus credit Stevenson - both are right, for different parts.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("3001: The Final Odyssey","first-paperback","$6.99 \u2014 '1st domestic mass market edition March 1998' (Canadian issue C$8.99, ISFDB 481416); number line 10...1; LCCN 97-97172. 'THE NEW YORK TIMES BESTSELLER' banner plausible on first paperback; verify $6.99 price and no death notice.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Trigger","original-candidate","\u00a317.99 \u2014 First printing number line 1 3 5 7 9 8 6 4 2. Jacket: silver lettering, white dove over blue disc, Gambino art. WARNING: the only ISBN-keyed stock image found (AbeBooks/OpenLibrary) is a pre-publication mockup reading 'SHOUTLINE 2 GO HERE' - rejected, not the issued jacket.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Trigger","first-paperback","$6.99 \u2014 Banner: 'New York Times bestselling author of 2001: A Space Odyssey and creator of the Rama series' - generic author banner, period-correct. Vertical 'THE TRIGGER' flame lettering, Werner art.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Collected Stories of Arthur C. Clarke","original-candidate","\u00a320.00 \u2014 UK jacket: chrome lettering over starfield with small ship motif, Blacksheep design; US jacket is a different Drive Communications design.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Collected Stories of Arthur C. Clarke","first-paperback","\u00a39.99 \u2014 Same Blacksheep design as UK hardcover.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Light of Other Days","original-candidate","$24.95 \u2014 'The New York Times bestselling author' banner over Clarke's name is a generic author banner, plausible on first edition. Jacket image is a stock-agency photograph, not a painting.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Light of Other Days","first-paperback","$7.99 \u2014 Same stock-photo design as hardcover, mass-market proportions.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Time's Eye","original-candidate","$26.95 \u2014 Jacket foot reads 'CD-ROM INCLUDED' and 'BOOK ONE OF A TIME ODYSSEY' - the CD line is the hardcover first-state tell. WARNING: AbeBooks ISBN-keyed stock image for this ISBN is actually the SUNSTORM cover - wrong book, rejected.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Time's Eye","first-paperback","$7.99 \u2014 Inspected image carries NYT Book Review quote 'A rousing adventure' and foot line 'AUTHORS OF SUNSTORM'. Sunstorm was published the same month (Mar 2005), so the line is just period-possible, but it more likely marks a later printing - verify number line on physical copy before calling first printing.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Sunstorm","original-candidate","$25.95 \u2014 'BOOK TWO OF A TIME ODYSSEY' head line; 'AUTHORS OF TIME'S EYE' foot line - period-correct.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Sunstorm","first-paperback","$7.99 \u2014 First printing per number line of 2006 Del Rey edition. NYT Book Review quote on inspected image is from hardcover reviews - plausible on first paperback.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Firstborn","original-candidate","$25.95 \u2014 'THE CONCLUSION OF A TIME ODYSSEY' head line; 'AUTHORS OF TIME'S EYE' foot line.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("Firstborn","first-paperback","$7.99 \u2014 Same Stevenson design as hardcover, mass-market proportions.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Last Theorem","original-candidate","$27.00 \u2014 Number line 2 4 6 8 9 7 5 3 1 with 'First Edition' statement; jacket design and illustration David Stevenson, based on photographs by Peter M. Fisher/Corbis (chalkboard) and Paul Le Fevre/iStockphoto (galaxy); title-page E's replaced by capital sigmas.","https://sf-encyclopedia.com/entry/clarke_arthur_c");
 setPoints("The Last Theorem","first-paperback","$7.99 \u2014 Stevenson chalkboard/galaxy design carried over from hardcover. Retailer data for this ISBN is corrupted in places (several sites show a nonsense 2035 publish date).","https://sf-encyclopedia.com/entry/clarke_arthur_c");
}
