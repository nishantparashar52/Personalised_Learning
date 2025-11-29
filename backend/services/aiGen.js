function generateQuestions({ subject, klass, concept, lang='en' }){
  const types=['scenario','diagnostic','estimation','data']; const items=[];
  const contexts=['kirana shop in Bengaluru','BMTC bus tickets','school timetable and recess','cricket practice and runs','rainfall chart for a week','apartment lift floors','kitchen measurements (ml/kg)'];
  for(let i=0;i<10;i++){ const type=types[i%types.length]; const ctx=contexts[(i+concept.length)%contexts.length]; const id=`${concept}-${i}`; const base={ id, type, prompt:'', context:ctx, options:[], correct_answer:'', rubric:'', rationale:'', tags:[subject,`class-${klass}`,concept,lang], difficulty:1+(i%5) };
    if(subject==='Math'){
      if(concept==='Addition'){
        if(type==='scenario'){ base.prompt='At a kirana shop, Riya buys 3 packs with 4 biscuits each and also adds a loose set of 2 biscuits. How many biscuits in total?'; base.options=[{label:'14',value:'14'},{label:'12',value:'12'},{label:'10',value:'10'}]; base.correct_answer='14'; base.rationale='3×4 + 2 = 12 + 2 = 14'; }
        else if(type==='diagnostic'){ base.prompt='True or False: Adding zero to a number always changes the total.'; base.options=[{label:'True',value:'True'},{label:'False',value:'False'}]; base.correct_answer='False'; base.rationale='n + 0 = n'; base.tags.push('misconception_target'); }
        else if(type==='estimation'){ base.prompt='A BMTC bus has about 6 seats per row and 4 rows filled. Roughly how many seats are occupied?'; base.correct_answer='24±2'; base.rubric='Accept 22–26'; base.rationale='6×4 ≈ 24'; }
        else { base.prompt='Look at this simple rainfall table: Mon 3mm, Tue 4mm, Wed 2mm. What is the total rainfall for these three days?'; base.options=[{label:'9mm',value:'9'},{label:'7mm',value:'7'},{label:'6mm',value:'6'}]; base.correct_answer='9'; base.rationale='3+4+2=9'; }
      }
      if(concept==='Subtraction'){
        if(type==='scenario'){ base.prompt='You had ₹50. You bought a pencil for ₹7 and an eraser for ₹5. How much money is left?'; base.options=[{label:'₹38',value:'38'},{label:'₹40',value:'40'},{label:'₹45',value:'45'}]; base.correct_answer='38'; base.rationale='50 - (7 + 5) = 38'; }
        else if(type==='diagnostic'){ base.prompt='True or False: Subtracting a smaller number can never increase the result.'; base.options=[{label:'True',value:'True'},{label:'False',value:'False'}]; base.correct_answer='True'; base.rationale='Subtracting positive reduces total'; base.tags.push('misconception_target'); }
        else if(type==='estimation'){ base.prompt='A shopkeeper had about 40 apples. He sold around 13. About how many are left?'; base.correct_answer='27±2'; base.rubric='Accept 25–29'; base.rationale='40 - 13 ≈ 27'; }
        else { base.prompt='From a weekly chart: 20 pencils were brought to class, 6 were used. How many remain?'; base.options=[{label:'14',value:'14'},{label:'12',value:'12'},{label:'16',value:'16'}]; base.correct_answer='14'; base.rationale='20 - 6 = 14'; }
      }
      if(concept==='Multiplication'){
        if(type==='scenario'){ base.prompt='A cricket practice has 5 drills, each done 3 times. How many drills in total?'; base.options=[{label:'8',value:'8'},{label:'15',value:'15'},{label:'10',value:'10'}]; base.correct_answer='15'; base.rationale='5×3 = 15'; }
        else if(type==='diagnostic'){ base.prompt='Which is correct? 4×3 = 4+3 or 4×3 = 3+3+3+3'; base.options=[{label:'4+3',value:'A'},{label:'3+3+3+3',value:'B'}]; base.correct_answer='B'; base.rationale='Multiplication as repeated addition'; base.tags.push('misconception_target'); }
        else if(type==='estimation'){ base.prompt='Each row in the apartment parking has about 7 spots and there are 4 rows. Roughly how many spots?'; base.correct_answer='28±3'; base.rubric='Accept 25–31'; base.rationale='7×4 ≈ 28'; }
        else { base.prompt='A table shows oranges in crates: 3 crates × 6 oranges each. How many oranges?'; base.options=[{label:'12',value:'12'},{label:'18',value:'18'},{label:'16',value:'16'}]; base.correct_answer='18'; base.rationale='3×6=18'; }
      }
      if(concept==='Division'){
        if(type==='scenario'){ base.prompt='You have 12 laddoos to share equally among 3 friends. How many laddoos per friend?'; base.options=[{label:'3',value:'3'},{label:'4',value:'4'},{label:'6',value:'6'}]; base.correct_answer='4'; base.rationale='12 ÷ 3 = 4'; }
        else if(type==='diagnostic'){ base.prompt='True or False: Division always gives whole numbers.'; base.options=[{label:'True',value:'True'},{label:'False',value:'False'}]; base.correct_answer='False'; base.rationale='Sometimes remainders/fractions'; base.tags.push('misconception_target'); }
        else if(type==='estimation'){ base.prompt='About 20 pages to read over 5 days. Roughly how many pages per day?'; base.correct_answer='4±1'; base.rubric='Accept 3–5'; base.rationale='20 ÷ 5 ≈ 4'; }
        else { base.prompt='A timetable splits 15 minutes equally into 3 activities. How many minutes each?'; base.options=[{label:'6',value:'6'},{label:'5',value:'5'},{label:'3',value:'3'}]; base.correct_answer='5'; base.rationale='15 ÷ 3 = 5'; }
      }
    }
    if(subject==='Science' && concept==='States of Matter'){
      if(type==='scenario'){ base.prompt='In the kitchen, ice melts into water in a bowl. What change of state is this?'; base.options=[{label:'Condensation',value:'condensation'},{label:'Melting',value:'melting'},{label:'Evaporation',value:'evaporation'}]; base.correct_answer='melting'; base.rationale='Solid to liquid is melting.'; }
      else if(type==='diagnostic'){ base.prompt='True or False: Gases have no mass so a balloon weighs nothing.'; base.options=[{label:'True',value:'True'},{label:'False',value:'False'}]; base.correct_answer='False'; base.rationale='Gases have mass'; base.tags.push('misconception_target'); }
      else if(type==='estimation'){ base.prompt='About how many minutes does warm water take to cool slightly in a steel cup on a table?'; base.correct_answer='10±5'; base.rubric='Accept 5–15'; base.rationale='Order-of-magnitude estimation.'; }
      else { base.prompt='A chart shows ice at 0°C turning to water at 10°C, then steam at 100°C. Which step is evaporation?'; base.options=[{label:'0→10°C',value:'A'},{label:'10→100°C',value:'B'},{label:'Both',value:'C'}]; base.correct_answer='B'; base.rationale='Liquid to gas'; }
    }
    items.push(base);
  }
  return items;
}
module.exports = { generateQuestions };
