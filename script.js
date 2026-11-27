const branches = ['DGA', 'DGD', 'IGD', 'AFX', 'DEN'];

const scenes = [
  {
    id: '1.1', chapter: 'บทที่ 1 · ตื่นขึ้นในเมืองไร้สี', title: 'ฉาก 1.1 ตื่นขึ้นมา',
    image: 'assets/1 ฉากตื่นขึ้น.PNG',
    context: 'ทุกอย่างรอบตัวเธอเป็นสีเทา แต่มือของเธอยังขยับได้ และยังมีอะไรให้ทำอีกเยอะ',
    prompt: 'ดวงไฟลอยมาใกล้ ๆ แล้วกระซิบว่า “เหลือเวลาถึงคืนนี้เท่านั้นนะ ช่วยเมืองนี้ด้วย” สิ่งแรกที่เธอทำคือ...',
    choices: [
      { text: 'หยิบชอล์กขึ้นมาแล้วลงสีบนกำแพง', branch: 'DGA' },
      { text: 'เดินดูป้ายที่ตัวอักษรซีดจนอ่านไม่ออก แล้วลองจัดใหม่ให้อ่านง่ายขึ้น', branch: 'DGD' },
      { text: 'ถามดวงไฟว่าเมืองนี้มีกติกาอะไร แล้วจะผ่านด่านไปได้ยังไง', branch: 'IGD' },
      { text: 'ลองดันของรอบตัวเบา ๆ ว่าทำไมทุกอย่างถึงนิ่งสนิทแบบนี้', branch: 'AFX' },
      { text: 'ตะโกนเรียกคนในเมืองให้มารวมกันที่จัตุรัส', branch: 'DEN' }
    ]
  },
  {
    id: '1.2', chapter: 'บทที่ 1 · ตื่นขึ้นในเมืองไร้สี', title: 'ฉาก 1.2 ของติดตัว',
    image: 'assets/2 ฉากของติดตัว.png',
    prompt: 'ดวงไฟบอกว่าพกไปได้แค่ชิ้นเดียว เธอเลือกหยิบ...',
    choices: [
      { text: 'สมุดสเก็ตช์ที่วาดได้ไม่มีวันหมดหน้า', branch: 'DGA' },
      { text: 'ชุดสีและตัวอักษรวิเศษที่ทำให้อะไรก็ดูเข้าที่เข้าทาง', branch: 'DGD' },
      { text: 'ตลับเกมเก่า ๆ ที่ยังไม่มีใครรู้วิธีเล่น', branch: 'IGD' },
      { text: 'กล้องฟิล์มที่ถ่ายแล้วภาพเคลื่อนไหวได้', branch: 'AFX' },
      { text: 'ไมโครโฟนที่เสียงดังไปทั่วทั้งเมือง', branch: 'DEN' }
    ]
  },
  {
    id: '1.3', chapter: 'บทที่ 1 · ตื่นขึ้นในเมืองไร้สี', title: 'ฉาก 1.3 ทางแยกห้าสาย',
    image: 'assets/3 ฉากทางแยกห้าสาย.PNG',
    context: 'ปลายจัตุรัสมีถนนห้าสาย แต่ละสายมีกลิ่นกับเสียงไม่เหมือนกัน',
    prompt: 'เธอเดินเข้าสายไหนก่อน',
    choices: [
      { text: 'สายที่ผนังทั้งสองข้างเต็มไปด้วยภาพวาด', branch: 'DGA' },
      { text: 'สายที่เต็มไปด้วยป้ายร้านและโลโก้', branch: 'DGD' },
      { text: 'สายที่มีเสียงเกมกับแสงไฟหลากสี', branch: 'IGD' },
      { text: 'สายที่มีเสียงเครื่องฉายหนังกับควันเอฟเฟกต์', branch: 'AFX' },
      { text: 'สายที่มีเสียงเพลงและผู้คนมายืนรวมกัน', branch: 'DEN' }
    ]
  },
  {
    id: '2.1', chapter: 'บทที่ 2 · ปัญหาของชาวเมือง', title: 'ฉาก 2.1 สะพานที่พังครึ่งหนึ่ง',
    image: 'assets/4 ฉากสะพานพัง.PNG',
    context: 'เดินไปได้ไม่กี่ก้าว เธอก็เจอคนที่ต้องการความช่วยเหลือทุกมุมถนน',
    prompt: 'สะพานข้ามแม่น้ำพังไปครึ่งทาง ฝั่งโน้นมีคนรออยู่ เธอจะข้ามไปยังไง',
    choices: [
      { text: 'วาดสะพานขึ้นมาใหม่ด้วยเส้นและสีในแบบของเธอ', branch: 'DGA' },
      { text: 'ทำป้ายเตือนกับป้ายบอกทางอ้อม ให้ทุกคนเดินตามได้โดยไม่งง', branch: 'DGD' },
      { text: 'ไขกลไกของสะพานให้กลับมาทำงานอีกครั้ง', branch: 'IGD' },
      { text: 'ทำภาพสะพานที่ค่อย ๆ ประกอบตัวเองขึ้นมาให้ทุกคนเห็น', branch: 'AFX' },
      { text: 'ชวนชาวเมืองมาช่วยกันซ่อม แล้วจัดเป็นงานฉลองเล็ก ๆ', branch: 'DEN' }
    ]
  },
  {
    id: '2.2', chapter: 'บทที่ 2 · ปัญหาของชาวเมือง', title: 'ฉาก 2.2 เด็กน้อยร้องไห้',
    image: 'assets/5 ฉากเด็กร้องไห้.PNG',
    prompt: 'เด็กคนหนึ่งนั่งร้องไห้อยู่ข้างทาง เธอบอกว่าตัวการ์ตูนที่รักที่สุดหายไปจากเมืองแล้ว เธอช่วยหนูน้อยยังไง',
    choices: [
      { text: 'วาดตัวการ์ตูนตัวนั้นขึ้นมาใหม่ให้', branch: 'DGA' },
      { text: 'ทำสติกเกอร์ โปสเตอร์ และของที่ระลึกให้เธอเก็บไว้', branch: 'DGD' },
      { text: 'สร้างเกมเล็ก ๆ ให้เธอได้เล่นกับตัวการ์ตูนตัวนั้น', branch: 'IGD' },
      { text: 'ทำให้ตัวการ์ตูนมีชีวิตขึ้นมา เดินและพูดกับเธอได้', branch: 'AFX' },
      { text: 'ชวนเด็ก ๆ คนอื่นมานั่งล้อมวงฟังเรื่องของตัวการ์ตูนตัวนั้น', branch: 'DEN' }
    ]
  },
  {
    id: '2.3', chapter: 'บทที่ 2 · ปัญหาของชาวเมือง', title: 'ฉาก 2.3 ร้านเก่าแก่ที่ใกล้ปิด',
    image: 'assets/scene-store-background.png',
    prompt: 'เจ้าของร้านเก่าแก่เล่าว่าไม่มีใครรู้จักร้านเขาแล้ว เธอตอบเขาว่า...',
    choices: [
      { text: '“หนูจะวาดภาพให้ร้านนี้มีเอกลักษณ์ไม่เหมือนใคร”', branch: 'DGA' },
      { text: '“หนูจะทำแบรนด์ใหม่ให้ ตั้งแต่โลโก้ไปจนถึงป้ายหน้าร้าน”', branch: 'DGD' },
      { text: '“หนูจะทำให้การเดินเข้าร้านเป็นเหมือนเล่นเกมสนุก ๆ”', branch: 'IGD' },
      { text: '“หนูจะทำคลิปแนะนำร้านที่ดูแล้วขนลุก”', branch: 'AFX' },
      { text: '“หนูจะจัดงานแล้วช่วยโปรโมต ให้คนแห่กันมา”', branch: 'DEN' }
    ]
  },
  {
    id: '3.0', chapter: 'ด่านทดสอบหน้าประตูหินผา', title: 'ด่านทดสอบหน้าประตูหินผา',
    image: 'assets/12 ฉากด้านทดสอบหน้าประตูหินผา.PNG',
    context: 'ไม่ว่าเธอจะเดินมาจากย่านไหน ทุกคนต้องเจอประตูหินบานใหญ่ก่อนไปต่อ',
    prompt: 'ประตูถามว่า “เธอพร้อมฝึกอะไรทุกวัน”',
    choices: [
      { text: 'วาดรูปและสังเกตโลกรอบตัวให้ละเอียดขึ้น', branch: 'DGA' },
      { text: 'จัดองค์ประกอบ สี และตัวอักษรให้ลงตัว', branch: 'DGD' },
      { text: 'คิดเป็นระบบ เป็นขั้นเป็นตอน', branch: 'IGD' },
      { text: 'ทำให้ภาพเคลื่อนไหวและดูสมจริง', branch: 'AFX' },
      { text: 'พูด เล่าเรื่อง และประสานคนให้ไปทางเดียวกัน', branch: 'DEN' }
    ]
  },
  {
    id: '4.1', chapter: 'บทที่ 4 · เพื่อนร่วมทาง', title: 'ฉาก 4.1 เจอเพื่อนสี่คน',
    image: 'assets/13.png',
    context: 'ประตูหินเปิดออก และเธอไม่ได้เดินต่อคนเดียวอีกแล้ว',
    prompt: 'ที่ลานน้ำพุ เธอเจอนักเดินทางอีกสี่คน แต่ละคนมีของที่ตัวเองยังทำไม่ได้ เธอเลือกเป็นคนที่...',
    choices: [
      { text: 'ช่วยวาดภาพให้ทุกคนเห็นตรงกัน', branch: 'DGA' },
      { text: 'ทำไกด์ให้ทุกอย่างดูลงตัวและเป็นระเบียบ', branch: 'DGD' },
      { text: 'คิดวิธีให้ทุกคนทำงานด้วยกันแล้วสนุก', branch: 'IGD' },
      { text: 'ทำตัวอย่างสั้น ๆ ให้เห็นว่าแผนจะออกมาหน้าตาเป็นยังไง', branch: 'AFX' },
      { text: 'เป็นคนกลางที่ทำให้ทุกคนอยากเดินต่อไปด้วยกัน', branch: 'DEN' }
    ]
  },
  {
    id: '4.2', chapter: 'บทที่ 4 · เพื่อนร่วมทาง', title: 'ฉาก 4.2 เพื่อนเห็นไม่ตรงกัน',
    image: 'assets/14 ฉากเพื่อนเห็นไม่ตรงกัน.png',
    prompt: 'กลางทางมีสองแยก ทีมเถียงกันว่าจะไปทางไหน เธอทำอะไร',
    choices: [
      { text: 'วาดแผนที่ให้เห็นภาพว่าแต่ละทางไปไหนบ้าง', branch: 'DGA' },
      { text: 'ทำตารางเปรียบเทียบให้ตัดสินใจง่ายขึ้น', branch: 'DGD' },
      { text: 'เสนอให้ลองไปทั้งสองทางแล้วดูผลลัพธ์', branch: 'IGD' },
      { text: 'ทำภาพจำลองให้เห็นว่าปลายทางของแต่ละทางเป็นยังไง', branch: 'AFX' },
      { text: 'ฟังทุกคนก่อน แล้วหาจุดที่ทุกคนรับได้', branch: 'DEN' }
    ]
  },
  {
    id: '5.1', chapter: 'บทที่ 5 · คืนเทศกาล', title: 'ฉาก 5.1 ขึ้นเวที',
    image: 'assets/15 ฉากขึ้นเวที.png',
    context: 'ฟ้ามืดลงแล้ว ไฟทั่วเมืองเริ่มติด เหลือแค่เวทีใหญ่ที่ยังว่างอยู่',
    prompt: 'เวทีว่างเปล่ากำลังรอเธออยู่ ไฮไลต์ที่เธออยากมอบให้ทั้งเมืองคือ...',
    choices: [
      { text: 'ภาพวาดขนาดยักษ์ที่คนทั้งเมืองเงยหน้ามอง', branch: 'DGA' },
      { text: 'ภาพลักษณ์ใหม่ของเมือง ที่ทำให้ทุกมุมดูมีสไตล์เดียวกัน', branch: 'DGD' },
      { text: 'เกมที่คนทั้งเมืองเข้ามาเล่นพร้อมกัน', branch: 'IGD' },
      { text: 'โชว์ภาพเคลื่อนไหวกับเอฟเฟกต์ที่ทำให้ทั้งลานตะลึง', branch: 'AFX' },
      { text: 'การแสดงสดที่ทุกคนมีส่วนร่วมได้', branch: 'DEN' }
    ]
  },
  {
    id: '5.2', chapter: 'บทที่ 5 · คืนเทศกาล', title: 'ฉาก 5.2 สีกลับมาแล้ว',
    image: 'assets/16 ฉากสีเริ่มกลับมา.png',
    prompt: 'เมื่อสีค่อย ๆ กลับมาทั่วเมือง ผู้คนหันมามองเธอ เธออยากให้พวกเขาจำเธอว่าเป็นใคร',
    choices: [
      { text: 'คนที่ให้กำเนิดตัวละครที่ทุกคนรัก', branch: 'DGA' },
      { text: 'คนที่ทำให้เมืองนี้ดูดีและมีเอกลักษณ์', branch: 'DGD' },
      { text: 'คนที่สร้างโลกให้ทุกคนได้เข้ามาเล่น', branch: 'IGD' },
      { text: 'คนที่ทำให้สิ่งที่ดูเป็นไปไม่ได้กลายเป็นจริง', branch: 'AFX' },
      { text: 'คนที่ทำให้ทุกคนมารวมกันได้', branch: 'DEN' }
    ]
  }
];

const districts = {
  DGA: {
    name: 'ย่านศิลป์: ตรอกจินตนาการ',
    image: 'assets/7 ฉากตรอกจินตนาการ.PNG',
    intro: 'ศิลปินสูงวัยคนหนึ่งยื่นขวดสีวิเศษให้ แล้วถามว่า “เธออยากเป็นคนแบบไหนในเมืองนี้”',
    choices: [
      ['คนที่สร้างตัวละครให้ทั้งโลกจำได้', 'Character Designer'],
      ['คนที่วาดโลกและฉากหลังให้เรื่องเล่ามีชีวิต', 'Concept Artist / Background Artist'],
      ['คนที่เล่าเรื่องด้วยภาพหลายช่อง', 'Webtoon / Comic / Storyboard Artist'],
      ['คนที่ทำให้ภาพวาดกลายเป็นสินค้าหรือของสะสม', 'Illustrator / Art Toy / Sticker Creator']
    ]
  },
  DGD: {
    name: 'ย่านดีไซน์: ถนนแบรนด์',
    image: 'assets/8 ฉากถนนเอกลักษณ์.png',
    intro: 'นักออกแบบคนหนึ่งยืนอยู่หน้าร้านที่ป้ายยังว่างเปล่า แล้วถามว่า “ถ้าได้ฝากลายเซ็นไว้ที่ไหนสักแห่งในเมืองนี้ เธออยากให้เป็นที่ไหน”',
    choices: [
      ['ป้ายและโลโก้ที่ทุกคนเห็นทุกวัน', 'Brand Identity Designer'],
      ['หน้าจอแอปและเว็บไซต์ของเมือง', 'UI Designer'],
      ['กล่องและแพ็กเกจที่ใคร ๆ ก็อยากเก็บไว้', 'Packaging Designer'],
      ['โปสเตอร์ใหญ่กลางเมืองที่คนเดินผ่านแล้วต้องหันมอง', 'Art Director / Key Visual Designer']
    ]
  },
  IGD: {
    name: 'ย่านเกม: สนามเล่น',
    image: 'assets/9 ฉากสนามแห่งการเล่น.PNG',
    intro: 'หัวหน้าสนามเกมเดินมาหา แล้วถามว่า “เกมของเธอจะเริ่มจากอะไร”',
    choices: [
      ['คิดกติกาและระบบให้คนเล่นแล้วติดใจ', 'Game Designer / Level Designer'],
      ['ออกแบบฉากและตัวละครในเกม', 'Game Artist'],
      ['สร้างโลกเสมือนที่เดินเข้าไปได้จริง', 'VR / AR Designer'],
      ['ดูแลทีมให้เกมไปถึงมือผู้เล่นได้', 'Game Producer']
    ]
  },
  AFX: {
    name: 'ย่านภาพยนตร์: สตูดิโอหลังกำแพง',
    image: 'assets/10 ฉากกำแพงแห่งเรื่องราว.png',
    intro: 'ผู้กำกับลึกลับคนหนึ่งยื่นสคริปต์มาให้ แล้วถามว่า “เธออยากคุมฉากไหนของหนังเรื่องนี้”',
    choices: [
      ['ตัวละครที่ขยับเหมือนมีชีวิตจริง', '3D Animator / Rigging Artist'],
      ['ของและตัวละครที่ปั้นขึ้นมาจากความว่างเปล่า', '3D Modeler / Texture Artist'],
      ['ฉากระเบิด ไฟ น้ำ ควัน ที่ทำให้คนดูตกใจ', 'VFX Artist'],
      ['การรวมทุกชั้นภาพให้ดูเหมือนถ่ายจริงชิ้นเดียว', 'Compositor']
    ]
  },
  DEN: {
    name: 'ย่านบันเทิง: ลานเวที',
    image: 'assets/11.png',
    intro: 'พิธีกรประจำเมืองยื่นไมค์มาให้ แล้วถามว่า “บทบาทไหนทำให้เธอใจเต้นแรงที่สุด”',
    choices: [
      ['คนคิดรายการและคอนเทนต์ที่ทุกคนรอดูทุกสัปดาห์', 'Content Creator / Scriptwriter'],
      ['คนจัดงานที่ทำให้คนนับพันได้ประสบการณ์เดียวกัน', 'Event / Show Producer'],
      ['คนเบื้องหลังตัวตนเสมือนและสตรีมเมอร์', 'Virtual Talent / Streaming Producer'],
      ['คนที่ทำให้ชุมชนแฟนคลับเติบโต', 'Entertainment Marketer / Community Manager']
    ]
  }
};

const profiles = {
  DGD: {
    title: 'นักออกแบบประจำเมือง',
    summary: 'ภาพลักษณ์ใหม่ที่เธอออกแบบทำให้ทั้งเมืองมีหน้าตาเป็นของตัวเอง ไม่มีใครสับสนอีกแล้วว่าที่นี่คือที่ไหน',
    school: 'Digital Graphic Design',
    jobs: ['Graphic Designer', 'Brand Identity Designer', 'Art Director', 'UI Designer', 'Packaging Designer', 'Editorial Designer', 'Social Media Designer', 'Motion Graphic Designer', 'Poster / Key Visual Designer', 'Creative Director']
  },
  DGA: {
    title: 'นักเสกจินตนาการ',
    summary: 'ภาพวาดของเธอคือสีแรกที่ย้อมเมืองให้กลับมามีชีวิต ทุกคนเงยหน้ามองแล้วพูดตรงกันว่า “นี่แหละโลกที่เราเคยฝันถึง”',
    school: 'Digital Arts',
    jobs: ['Illustrator', 'Concept Artist', 'Character Designer', 'Webtoon / Comic Artist', 'Storyboard Artist', 'Background Artist', 'Art Toy Designer', 'Sticker / LINE Creator', 'Children’s Book Illustrator', 'Visual Development Artist']
  },
  AFX: {
    title: 'นักปั้นภาพให้มีชีวิต',
    summary: 'ภาพเคลื่อนไหวของเธอทำให้ท้องฟ้าสว่างวาบ ไม่มีใครเชื่อว่าทั้งหมดนี้เป็นฝีมือคนคนเดียว',
    school: 'Computer Animation and Visual Effects',
    jobs: ['3D Animator', '3D Modeler', 'VFX Artist', 'Compositor', 'Rigging Artist', 'Lighting Artist', 'Texture Artist', 'Motion Capture Artist', 'Layout / Previs Artist', 'Visual Effects Supervisor']
  },
  IGD: {
    title: 'นักสร้างสนามเล่น',
    summary: 'ทั้งเมืองกลายเป็นสนามเล่นของเธอ ทุกคนหัวเราะ ตื่นเต้น และไม่มีใครอยากให้เกมจบ',
    school: 'Interactive and Game Design',
    jobs: ['Game Designer', 'Level Designer', 'Game Artist', 'UI/UX Designer for Games', 'VR / AR Designer', 'Game Producer', 'Narrative Designer', 'Technical Artist', 'Playtest Designer', 'Esports Content Producer']
  },
  DEN: {
    title: 'นักรวมใจคนทั้งเมือง',
    summary: 'เธอไม่ได้ขึ้นเวทีคนเดียว เธอทำให้ทั้งเมืองได้ขึ้นเวทีไปพร้อมกัน',
    school: 'Digital Entertainment',
    jobs: ['Content Creator', 'Event / Show Producer', 'Streaming Producer', 'VTuber / Virtual Talent Producer', 'Entertainment Marketer', 'Social Media Manager', 'Video Producer', 'Community Manager', 'Scriptwriter', 'Brand Experience Designer']
  }
};

const mixedTitles = {
  'DGA+DGD': 'นักออกแบบที่เล่าเรื่องด้วยภาพวาด',
  'AFX+DGD': 'นักออกแบบที่ทำให้ภาพขยับ',
  'DGD+IGD': 'นักออกแบบประสบการณ์',
  'DEN+DGD': 'นักออกแบบที่เล่าเรื่องเก่ง',
  'AFX+DGA': 'นักวาดที่ทำให้ภาพมีชีวิต',
  'DGA+IGD': 'นักวาดโลกของเกม',
  'DGA+DEN': 'ครีเอเตอร์สายวาด',
  'AFX+IGD': 'นักสร้างโลกเสมือนจริง',
  'AFX+DEN': 'นักเล่าเรื่องด้วยภาพยนตร์',
  'DEN+IGD': 'นักสร้างสนามเล่นให้คนมารวมกัน'
};

const characterThemes = {
  DGD: {
    badge: 'DGD · Digital Graphic Design',
    files: ['DGD_2.PNG', 'DGD_2.png', 'DGD.PNG', 'DGD.png'],
    alt: 'นักออกแบบประจำเมือง (DGD) ตัวละครชุดขนมขิงถือไม้เท้าลูกกวาด',
    accent: '#c98838',
    softBg: 'rgba(201, 136, 56, 0.16)'
  },
  DGA: {
    badge: 'DGA · Digital Arts',
    files: ['DGA_2.PNG', 'DGA_2.png', 'DGA.PNG', 'DGA.png'],
    alt: 'นักเสกจินตนาการ (DGA) ตัวละครชุดซานตาคลอสถือกล่องของขวัญและถุงหิมะ',
    accent: '#d95367',
    softBg: 'rgba(217, 83, 103, 0.15)'
  },
  AFX: {
    badge: 'AFX · Computer Animation and Visual Effects',
    files: ['AFX_2.PNG', 'AFX_2.png', 'AFX.PNG', 'AFX.png'],
    alt: 'นักปั้นภาพให้มีชีวิต (AFX) ตัวละครชุดเอลฟ์หมวกเขียวถือคทาไม้ดาว',
    accent: '#4d8b68',
    softBg: 'rgba(77, 139, 104, 0.16)'
  },
  IGD: {
    badge: 'IGD · Interactive and Game Design',
    files: ['IGD_2.PNG', 'IGD_2.png', 'IGD.PNG', 'IGD.png'],
    alt: 'นักสร้างสนามเล่น (IGD) ตัวละครชุดกวางเรนเดียร์ผ้าพันคอแดง',
    accent: '#b5675a',
    softBg: 'rgba(181, 103, 90, 0.15)'
  },
  DEN: {
    badge: 'DEN · Digital Entertainment',
    files: ['DEN_2.PNG', 'DEN_2.png', 'DEN.PNG', 'DEN.png'],
    alt: 'นักรวมใจคนทั้งเมือง (DEN) ตัวละครสโนว์แมนหมวกน้ำตาลผ้าพันคอลาย',
    accent: '#5b7fa6',
    softBg: 'rgba(91, 127, 166, 0.16)'
  }
};

const state = {
  sceneIndex: 0,
  scores: Object.fromEntries(branches.map((branch) => [branch, 0])),
  answers: {},
  districtBranches: [],
  districtIndex: 0,
  districtAnswers: {},
  passAnswers: {}
};

const welcomeScreen = document.getElementById('welcomeScreen');
const gameScreen = document.getElementById('gameScreen');
const sceneContent = document.getElementById('sceneContent');
const progressFill = document.getElementById('progressFill');
const progressCount = document.getElementById('progressCount');
const progressLabel = document.getElementById('progressLabel');
const progressBar = document.querySelector('[role="progressbar"]');
const privacyNote = document.getElementById('privacyNote');

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function makeButton(text, action, className = 'button button-primary') {
  const button = makeElement('button', className, text);
  button.type = 'button';
  button.addEventListener('click', action);
  return button;
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function updateProgress(label = 'การเดินทางของเธอ') {
  const answered = Object.keys(state.answers).length;
  const percent = (answered / scenes.length) * 100;
  progressLabel.textContent = label;
  progressCount.textContent = `${answered} / ${scenes.length}`;
  progressFill.style.width = `${percent}%`;
  progressBar.setAttribute('aria-valuenow', String(answered));
}

function showGame() {
  welcomeScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  gameScreen.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
}

function renderOpening() {
  showGame();
  sceneContent.classList.remove('awakening-scene', 'result-scene', 'book-spread', 'passport-page');
  updateProgress('ก่อนออกเดินทาง');
  sceneContent.replaceChildren();
  sceneContent.append(
    makeElement('p', 'chapter-label', 'ก่อนออกเดินทาง'),
    makeElement('h2', 'scene-title', 'Imagine City กำลังจะเสียสีสัน'),
  );
  const copy = makeElement('div', 'dialogue-copy');
  copy.append(
    makeElement('p', '', 'Imagine City เคยเป็นเมืองที่เต็มไปด้วยภาพวาด ป้ายไฟ เสียงเพลง และเกมที่ใครก็เล่นได้ แต่ตอนนี้ทุกอย่างซีดเป็นสีเทา เหลือเวลาอีกแค่คืนเดียวก่อนที่สีจะหายไปตลอดกาล'),
    makeElement('p', '', 'ถ้ามีใครขึ้นเวทีในเทศกาล Imagine Design Event แล้วทำให้คนทั้งเมืองกลับมายิ้มได้ สีทั้งหมดก็จะกลับมา'),
    makeElement('p', '', 'เธอตื่นขึ้นกลางจัตุรัสโดยไม่รู้ว่ามาได้ยังไง ตรงหน้ามีดวงไฟดวงเล็ก ๆ ลอยอยู่ มันบอกว่าจะนำทางให้ แต่ต้องให้เธอเป็นคนตัดสินใจเองทุกอย่าง')
  );
  sceneContent.append(copy, makeButton('เริ่มการเดินทาง', () => renderScene()));
  focusScene();
}

function focusScene(imagePath) {
  if (!sceneContent.querySelector('.dialogue-copy') && !sceneContent.querySelector(':scope > .scene-story')) {
    const artSlot = makeElement('div', 'scene-art-slot');
    artSlot.setAttribute('aria-hidden', 'true');
    if (imagePath) {
      const illustration = makeElement('img', 'scene-art-image');
      illustration.alt = '';
      illustration.src = imagePath;
      artSlot.append(illustration);
    }
    const story = makeElement('div', 'scene-story');
    story.append(...Array.from(sceneContent.childNodes));
    sceneContent.replaceChildren(artSlot, story);
    sceneContent.classList.add('book-spread');
  }

  sceneContent.focus({ preventScroll: true });
}

function addStockingsToScene() {
  const artSlot = sceneContent.querySelector('.scene-art-slot');
  const stockings = makeElement('div', 'scene-stockings');
  stockings.setAttribute('aria-hidden', 'true');

  for (let index = 0; index < 5; index += 1) {
    const stocking = makeElement('img', 'scene-stocking');
    stocking.src = 'assets/scene-stocking.svg';
    stocking.alt = '';
    stocking.draggable = false;
    stockings.append(stocking);
  }

  artSlot.append(stockings);
}

function addSnowfallToScene(flakeCount = 24, container = sceneContent.querySelector('.scene-art-slot')) {
  const snowfall = makeElement('div', 'scene-snowfall');
  snowfall.setAttribute('aria-hidden', 'true');

  for (let index = 0; index < flakeCount; index += 1) {
    const flake = makeElement('span', 'scene-snowflake');
    flake.style.left = `${(index * 37 + 8) % 100}%`;
    flake.style.setProperty('--flake-size', `${4 + (index % 4)}px`);
    flake.style.setProperty('--snow-drift', `${((index % 5) - 2) * 8}px`);
    flake.style.setProperty('--fall-duration', `${4.8 + (index % 5) * 0.7}s`);
    flake.style.setProperty('--fall-delay', `-${((index * 13) % 45) / 10}s`);
    snowfall.append(flake);
  }

  container.append(snowfall);
}

function addSunshineToScene() {
  const namespace = 'http://www.w3.org/2000/svg';
  const svgElement = (name, attributes) => {
    const element = document.createElementNS(namespace, name);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    return element;
  };
  const overlay = svgElement('svg', {
    class: 'scene-sunshine-overlay',
    viewBox: '0 0 2360 1640',
    preserveAspectRatio: 'xMidYMid meet',
    'aria-hidden': 'true'
  });
  const defs = svgElement('defs', {});
  const haloGradient = svgElement('radialGradient', {
    id: 'scene-sunshine-halo-gradient'
  });
  haloGradient.append(
    svgElement('stop', { offset: 0, 'stop-color': '#fff9cf', 'stop-opacity': 0.72 }),
    svgElement('stop', { offset: 0.46, 'stop-color': '#ffe77b', 'stop-opacity': 0.4 }),
    svgElement('stop', { offset: 1, 'stop-color': '#ffd64b', 'stop-opacity': 0 })
  );
  const coreGradient = svgElement('radialGradient', {
    id: 'scene-sunshine-core-gradient'
  });
  coreGradient.append(
    svgElement('stop', { offset: 0, 'stop-color': '#fffde6', 'stop-opacity': 0.74 }),
    svgElement('stop', { offset: 0.62, 'stop-color': '#fff0a1', 'stop-opacity': 0.36 }),
    svgElement('stop', { offset: 1, 'stop-color': '#ffe98a', 'stop-opacity': 0 })
  );
  defs.append(haloGradient, coreGradient);
  overlay.append(defs);

  const centerX = 1189;
  const centerY = 395;
  const rays = svgElement('g', { class: 'scene-sunshine-rays' });
  for (let index = 0; index < 16; index += 1) {
    const angle = (index * Math.PI) / 8;
    const normal = angle + Math.PI / 2;
    const innerRadius = 172;
    const outerRadius = 345;
    const innerWidth = 9;
    const outerWidth = 3;
    const point = (radius, offset) => [
      centerX + Math.cos(angle) * radius + Math.cos(normal) * offset,
      centerY + Math.sin(angle) * radius + Math.sin(normal) * offset
    ];
    const points = [
      point(innerRadius, -innerWidth),
      point(outerRadius, -outerWidth),
      point(outerRadius, outerWidth),
      point(innerRadius, innerWidth)
    ];
    const path = points.map(([x, y], pointIndex) => `${pointIndex ? 'L' : 'M'}${x} ${y}`).join(' ');
    rays.append(svgElement('path', { d: `${path} Z`, class: 'scene-sunshine-ray' }));
  }

  overlay.append(
    svgElement('circle', {
      cx: centerX,
      cy: centerY,
      r: 420,
      fill: 'url(#scene-sunshine-halo-gradient)',
      class: 'scene-sunshine-halo'
    }),
    rays,
    svgElement('circle', {
      cx: centerX,
      cy: centerY,
      r: 190,
      fill: 'url(#scene-sunshine-core-gradient)',
      class: 'scene-sunshine-core'
    })
  );

  sceneContent.querySelector('.scene-art-slot').append(overlay);
}

function addRainbowToScene() {
  const namespace = 'http://www.w3.org/2000/svg';
  const svgElement = (name, attributes) => {
    const element = document.createElementNS(namespace, name);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    return element;
  };
  const overlay = svgElement('svg', {
    class: 'scene-rainbow-overlay',
    viewBox: '0 0 1679 937',
    preserveAspectRatio: 'xMidYMid meet',
    'aria-hidden': 'true'
  });
  const gradient = svgElement('linearGradient', {
    id: 'scene-rainbow-gradient',
    x1: '0',
    y1: '0',
    x2: '1',
    y2: '0'
  });
  [
    ['0%', '#ef5350'],
    ['17%', '#ff9800'],
    ['34%', '#ffeb3b'],
    ['51%', '#66bb6a'],
    ['68%', '#42a5f5'],
    ['84%', '#5c6bc0'],
    ['100%', '#ab47bc']
  ].forEach(([offset, color]) => {
    gradient.append(svgElement('stop', { offset, 'stop-color': color }));
  });
  const definitions = svgElement('defs', {});
  definitions.append(gradient);
  const band = svgElement('g', { class: 'scene-rainbow-band' });
  band.append(svgElement('path', {
    d: 'M 105 620 Q 839 -440 1574 620',
    fill: 'none',
    stroke: 'url(#scene-rainbow-gradient)',
    'stroke-width': '58',
    'stroke-linecap': 'round',
    opacity: '0.34'
  }));
  overlay.append(definitions, band);
  sceneContent.querySelector('.scene-art-slot').append(overlay);
}

function addStageAudienceToScene() {
  const namespace = 'http://www.w3.org/2000/svg';
  const svgElement = (name, attributes) => {
    const element = document.createElementNS(namespace, name);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    return element;
  };
  const audience = svgElement('svg', {
    class: 'scene-stage-audience',
    viewBox: '0 0 2360 1640',
    preserveAspectRatio: 'xMidYMid meet',
    'aria-hidden': 'true'
  });
  const people = [
    [250, 1120, 0.76, 0], [385, 1160, 0.84, 1], [520, 1195, 0.9, 2],
    [655, 1225, 0.96, 0], [790, 1245, 1, 3], [925, 1260, 0.92, 1],
    [1060, 1270, 1.04, 0], [1195, 1270, 0.94, 2], [1330, 1260, 1.02, 3],
    [1465, 1245, 0.9, 0], [1600, 1225, 1.02, 1], [1735, 1195, 0.9, 2],
    [1870, 1160, 0.84, 0], [2005, 1120, 0.76, 3]
  ];
  const poses = [
    [
      { path: 'M-32 -78 Q-49 -55 -56 -22' },
      { path: 'M32 -78 Q49 -55 56 -22' }
    ],
    [
      { path: 'M-32 -78 Q-58 -115 -67 -151', hand: [-69, -157] },
      { path: 'M32 -78 Q49 -55 56 -22' }
    ],
    [
      { path: 'M-32 -78 Q-49 -55 -56 -22' },
      { path: 'M32 -78 Q58 -115 67 -151', hand: [69, -157] }
    ],
    [
      { path: 'M-32 -78 Q-58 -115 -67 -151', hand: [-69, -157] },
      { path: 'M32 -78 Q58 -115 67 -151', hand: [69, -157] }
    ]
  ];
  const colors = ['#11182b', '#182034', '#1d2438'];

  people.forEach(([x, baseline, scale, pose], index) => {
    const person = svgElement('g', {
      transform: `translate(${x} ${baseline}) scale(${scale})`
    });
    const motion = svgElement('g', { class: 'scene-audience-person-motion' });
    motion.style.setProperty('--audience-delay', `-${(index % 7) * 0.23}s`);
    motion.style.setProperty('--audience-duration', `${1.7 + (index % 4) * 0.22}s`);
    motion.style.setProperty('--audience-opacity', `${0.68 + (index % 3) * 0.08}`);

    poses[pose].forEach(({ path, hand }) => {
      motion.append(svgElement('path', { d: path, class: 'scene-audience-arm' }));
      if (hand) {
        motion.append(svgElement('circle', {
          cx: hand[0],
          cy: hand[1],
          r: 10,
          class: 'scene-audience-hand'
        }));
      }
    });
    motion.append(
      svgElement('path', {
        d: 'M-31 -86 C-49 -76 -56 -43 -60 0 H60 C56 -43 49 -76 31 -86 C17 -96 -17 -96 -31 -86 Z',
        class: 'scene-audience-body',
        fill: colors[index % colors.length]
      }),
      svgElement('circle', {
        cx: 0,
        cy: -111,
        r: 22,
        class: 'scene-audience-head',
        fill: colors[index % colors.length]
      })
    );
    person.append(motion);
    audience.append(person);
  });

  sceneContent.querySelector('.scene-art-slot').append(audience);
}

function addChristmasTreeSwayToScene(imagePath) {
  const tree = makeElement('img', 'scene-christmas-tree-motion');
  tree.src = imagePath;
  tree.alt = '';
  tree.draggable = false;
  sceneContent.querySelector('.scene-art-slot').append(tree);
}

function addFlyingLeavesToScene() {
  const artSlot = sceneContent.querySelector('.scene-art-slot');
  const leaves = makeElement('div', 'scene-leaves');
  leaves.setAttribute('aria-hidden', 'true');
  const flightPaths = [
    [10, 12, 28, 34, 52, 68],
    [16, 28, 39, 45, 67, 78],
    [27, 18, 46, 36, 82, 56],
    [84, 12, 63, 29, 40, 52],
    [92, 27, 69, 46, 43, 71],
    [74, 5, 53, 22, 22, 45],
    [12, 40, 34, 55, 61, 73],
    [88, 45, 64, 61, 38, 86],
    [31, 38, 49, 54, 74, 79],
    [69, 24, 45, 45, 14, 67]
  ];
  const colors = ['#42a85a', '#70b64c', '#4b9953', '#a7c951', '#d2ad45'];

  flightPaths.forEach((path, index) => {
    const leaf = makeElement('span', 'scene-flying-leaf');
    leaf.style.setProperty('--leaf-start-x', `${path[0]}%`);
    leaf.style.setProperty('--leaf-start-y', `${path[1]}%`);
    leaf.style.setProperty('--leaf-middle-x', `${path[2]}%`);
    leaf.style.setProperty('--leaf-middle-y', `${path[3]}%`);
    leaf.style.setProperty('--leaf-end-x', `${path[4]}%`);
    leaf.style.setProperty('--leaf-end-y', `${path[5]}%`);
    leaf.style.setProperty('--leaf-color', colors[index % colors.length]);
    leaf.style.setProperty('--leaf-duration', `${6.4 + (index % 4) * 0.8}s`);
    leaf.style.setProperty('--leaf-delay', `-${((index * 7) % 35) / 10}s`);
    leaves.append(leaf);
  });

  artSlot.append(leaves);
}

function addFloatingLightsToScene(isDreamy = false) {
  const artSlot = sceneContent.querySelector('.scene-art-slot');
  const lights = makeElement(
    'div',
    isDreamy ? 'scene-floating-lights scene-floating-lights-dreamy' : 'scene-floating-lights'
  );
  lights.setAttribute('aria-hidden', 'true');
  const positions = isDreamy
    ? [[12, 22], [27, 64], [43, 32], [58, 72], [74, 26], [88, 57]]
    : [[18, 30], [22, 48], [35, 20], [65, 20], [78, 48], [82, 30]];
  const dreamyColors = ['#fff0ad', '#b9e8ff', '#e6ceff', '#ffd0c7'];

  positions.forEach(([x, y], index) => {
    const light = makeElement(
      'span',
      isDreamy ? 'scene-floating-light scene-floating-light-dreamy' : 'scene-floating-light'
    );
    const color = isDreamy
      ? dreamyColors[index % dreamyColors.length]
      : index % 2 ? '#ffd34e' : '#ff4b4b';
    const size = isDreamy ? 40 + (index % 3) * 12 : 14 + (index % 3) * 3;
    const duration = isDreamy ? 7 + (index % 4) * 0.8 : 4.8 + (index % 4) * 0.7;
    light.style.setProperty('--light-x', `${x}%`);
    light.style.setProperty('--light-y', `${y}%`);
    light.style.setProperty('--light-color', color);
    light.style.setProperty('--light-size', `${size}px`);
    light.style.setProperty('--light-drift-x', `${(index % 3 - 1) * 9}px`);
    light.style.setProperty('--light-drift-y', `${-8 - (index % 4) * 3}px`);
    light.style.setProperty('--light-duration', `${duration}s`);
    light.style.setProperty('--light-delay', `-${((index * 9) % 40) / 10}s`);
    lights.append(light);
  });

  artSlot.append(lights);
}

function addFloatingMusicNotesToScene() {
  const artSlot = sceneContent.querySelector('.scene-art-slot');
  const notes = makeElement('div', 'scene-music-notes');
  notes.setAttribute('aria-hidden', 'true');
  const positions = [
    ['♪', 18, 22], ['♫', 30, 11], ['♬', 42, 30],
    ['♪', 57, 14], ['♫', 70, 27], ['♬', 83, 16]
  ];
  const colors = ['#d77b7b', '#9177b5', '#d39a45', '#66a7aa'];

  positions.forEach(([symbol, x, y], index) => {
    const note = makeElement('span', 'scene-music-note', symbol);
    note.style.setProperty('--note-x', `${x}%`);
    note.style.setProperty('--note-y', `${y}%`);
    note.style.setProperty('--note-size', `${16 + (index % 3) * 3}px`);
    note.style.setProperty('--note-color', colors[index % colors.length]);
    note.style.setProperty('--note-duration', `${4.8 + (index % 4) * 0.6}s`);
    note.style.setProperty('--note-delay', `-${((index * 7) % 30) / 10}s`);
    notes.append(note);
  });

  artSlot.append(notes);
}

function addSwayingTreesToScene() {
  const artSlot = sceneContent.querySelector('.scene-art-slot');
  const treeLayers = makeElement('div', 'scene-tree-layers');
  treeLayers.setAttribute('aria-hidden', 'true');
  [
    ['assets/scene-store-tree-left.png', 'scene-tree-layer scene-tree-layer-left'],
    ['assets/scene-store-tree-right.png', 'scene-tree-layer scene-tree-layer-right']
  ].forEach(([source, className]) => {
    const tree = makeElement('img', className);
    tree.src = source;
    tree.alt = '';
    tree.draggable = false;
    treeLayers.append(tree);
  });

  artSlot.append(treeLayers);
}

function renderScene() {
  const scene = scenes[state.sceneIndex];
  const isLastScene = state.sceneIndex === scenes.length - 1;
  sceneContent.classList.remove('result-scene');
  sceneContent.classList.remove('district-scene');
  sceneContent.classList.remove('art-district-scene');
  sceneContent.classList.remove('studio-district-scene');
  sceneContent.classList.remove('entertainment-district-scene');
  sceneContent.classList.toggle('awakening-scene', scene.id === '1.1');
  sceneContent.classList.toggle('snowy-crossroads-scene', scene.id === '1.3');
  sceneContent.classList.toggle('storefront-scene', scene.id === '2.3');
  sceneContent.classList.toggle('fountain-scene', scene.id === '4.1');
  sceneContent.classList.toggle('sunshine-scene', scene.id === '4.2');
  sceneContent.classList.toggle('stage-audience-scene', scene.id === '5.1');
  sceneContent.classList.toggle('rainbow-scene', scene.id === '5.2');
  updateProgress(`ฉากที่ ${state.sceneIndex + 1} จาก ${scenes.length}`);
  sceneContent.replaceChildren();
  sceneContent.append(makeElement('p', 'chapter-label', scene.chapter));
  sceneContent.append(makeElement('h2', 'scene-title', scene.title));
  if (scene.context) sceneContent.append(makeElement('p', 'scene-context', scene.context));
  sceneContent.append(makeElement('p', 'scene-prompt', scene.prompt));

  const answerList = makeElement('div', 'answer-list');
  answerList.setAttribute('role', 'group');
  answerList.setAttribute('aria-label', scene.prompt);
  shuffle(scene.choices).forEach((choice) => {
    const answer = makeElement('button', 'answer');
    answer.type = 'button';
    answer.setAttribute('aria-pressed', 'false');
    answer.append(makeElement('span', 'answer-marker'), makeElement('span', '', choice.text));
    answer.addEventListener('click', () => selectSceneAnswer(answerList, answer, choice));
    answerList.append(answer);
  });
  sceneContent.append(answerList);

  const selectionMessage = makeElement('p', 'selection-message');
  selectionMessage.setAttribute('aria-live', 'polite');
  sceneContent.append(selectionMessage);
  const action = makeElement('div', 'scene-actions');
  const nextButton = makeButton(isLastScene ? 'ไปยังบัตรผ่านนักเดินทาง' : 'เดินทางต่อ', () => advanceScene(), 'button button-primary');
  nextButton.disabled = true;
  action.append(nextButton);
  sceneContent.append(action);
  focusScene(scene.image);
  if (scene.id === '1.2') addStockingsToScene();
  if (scene.id === '1.3' || scene.id === '2.3') addSnowfallToScene();
  if (scene.id === '2.1') addFlyingLeavesToScene();
  if (scene.id === '2.2') addFloatingLightsToScene();
  if (scene.id === '2.3') addSwayingTreesToScene();
  if (scene.id === '3.0') addSnowfallToScene(36);
  if (scene.id === '4.1') {
    addChristmasTreeSwayToScene(scene.image);
    addSnowfallToScene(30);
  }
  if (scene.id === '4.2') {
    addSunshineToScene();
    addSnowfallToScene(30);
  }
  if (scene.id === '5.1') addStageAudienceToScene();
  if (scene.id === '5.2') addRainbowToScene();
}

function selectSceneAnswer(answerList, selectedButton, choice) {
  if (state.answers[scenes[state.sceneIndex].id]) return;
  state.answers[scenes[state.sceneIndex].id] = choice;
  state.scores[choice.branch] += 1;
  answerList.querySelectorAll('.answer').forEach((button) => {
    button.disabled = true;
    button.setAttribute('aria-pressed', String(button === selectedButton));
  });
  sceneContent.querySelector('.selection-message').textContent = 'เลือกเส้นทางนี้แล้ว';
  sceneContent.querySelector('.scene-actions button').disabled = false;
  updateProgress();
}

function advanceScene() {
  if (!state.answers[scenes[state.sceneIndex].id]) return;
  if (state.sceneIndex === 5) {
    renderDistrictIntro();
    return;
  }
  if (state.sceneIndex === scenes.length - 1) {
    renderPassForm();
    return;
  }
  state.sceneIndex += 1;
  renderScene();
}

function rankedBranches() {
  return [...branches].sort((first, second) => state.scores[second] - state.scores[first]);
}

function determineDistrictBranches() {
  const ranked = rankedBranches();
  return state.scores[ranked[0]] - state.scores[ranked[1]] <= 1 ? ranked.slice(0, 2) : ranked.slice(0, 1);
}

function renderDistrictIntro() {
  state.districtBranches = determineDistrictBranches();
  state.districtIndex = 0;
  const branch = state.districtBranches[0];
  sceneContent.classList.remove('awakening-scene', 'snowy-crossroads-scene', 'storefront-scene');
  sceneContent.classList.add('district-scene');
  sceneContent.classList.toggle('art-district-scene', branch === 'DGA');
  sceneContent.classList.toggle('studio-district-scene', branch === 'AFX');
  sceneContent.classList.toggle('entertainment-district-scene', branch === 'DEN');
  updateProgress('ย่านของเธอ');
  sceneContent.replaceChildren(
    makeElement('p', 'chapter-label', 'บทที่ 3 · ย่านของเธอ'),
    makeElement('h2', 'scene-title', 'ย่านที่ใกล้ตัวเธอที่สุด'),
    makeElement('p', 'scene-context', 'ดวงไฟพาเธอเดินเข้าไปในย่านที่ใกล้ตัวเธอที่สุด'),
    makeElement('p', 'district-intro', 'ในเว็บจริงจะมีให้เห็นแค่ย่านเดียว หรือสองย่านถ้าเธอลังเลระหว่างสองทาง'),
    makeButton('เข้าไปในย่าน', () => renderDistrictChoice())
  );
  focusScene(districts[branch].image);
  addSnowfallToScene();
  if (branch === 'IGD') {
    addFloatingLightsToScene(true);
  }
  if (branch === 'DGD') {
    addFloatingLightsToScene(true);
  }
}

function renderDistrictChoice() {
  const branch = state.districtBranches[state.districtIndex];
  const district = districts[branch];
  sceneContent.classList.remove('awakening-scene', 'snowy-crossroads-scene', 'storefront-scene');
  sceneContent.classList.add('district-scene');
  sceneContent.classList.toggle('art-district-scene', branch === 'DGA');
  sceneContent.classList.toggle('studio-district-scene', branch === 'AFX');
  sceneContent.classList.toggle('entertainment-district-scene', branch === 'DEN');
  updateProgress(`ย่านที่ ${state.districtIndex + 1} จาก ${state.districtBranches.length}`);
  sceneContent.replaceChildren(
    makeElement('p', 'chapter-label', `บทที่ 3 · ${district.name}`),
    makeElement('h2', 'scene-title', district.name),
    makeElement('p', 'district-intro', district.intro),
    makeElement('p', 'district-choice-title', 'เธออยากเป็นคนแบบไหนในย่านนี้')
  );

  const answers = makeElement('div', 'answer-list');
  answers.setAttribute('role', 'group');
  answers.setAttribute('aria-label', district.name);
  shuffle(district.choices).forEach(([text, occupation]) => {
    const button = makeElement('button', 'answer');
    button.type = 'button';
    button.setAttribute('aria-pressed', 'false');
    button.append(makeElement('span', 'answer-marker'), makeElement('span', '', text));
    button.addEventListener('click', () => {
      answers.querySelectorAll('.answer').forEach((item) => {
        item.disabled = true;
        item.setAttribute('aria-pressed', String(item === button));
      });
      state.districtAnswers[branch] = occupation;
      sceneContent.querySelector('.selection-message').textContent = occupation;
      sceneContent.querySelector('.scene-actions button').disabled = false;
    });
    answers.append(button);
  });
  sceneContent.append(answers);
  const message = makeElement('p', 'selection-message');
  message.setAttribute('aria-live', 'polite');
  const actions = makeElement('div', 'scene-actions');
  const next = makeButton('เลือกอาชีพนี้', () => advanceDistrict(), 'button button-primary');
  next.disabled = true;
  actions.append(next);
  sceneContent.append(message, actions);
  focusScene(district.image);
  addSnowfallToScene();
  if (branch === 'IGD') {
    addFloatingLightsToScene(true);
  }
  if (branch === 'DGD') {
    addFloatingLightsToScene(true);
  }
  if (branch === 'DEN') {
    addFloatingMusicNotesToScene();
  }
}

function advanceDistrict() {
  if (!state.districtAnswers[state.districtBranches[state.districtIndex]]) return;
  state.districtIndex += 1;
  if (state.districtIndex < state.districtBranches.length) {
    renderDistrictChoice();
    return;
  }
  state.sceneIndex = 6;
  renderScene();
}

function createField(label, name, options) {
  const wrapper = makeElement('label', 'form-field');
  wrapper.append(makeElement('span', 'field-label', label));
  if (options) {
    const select = makeElement('select', 'select-input');
    select.name = name;
    select.append(new Option('เลือกได้ตามสะดวก', ''));
    options.forEach((option) => select.append(new Option(option, option)));
    wrapper.append(select);
  } else {
    const input = makeElement('input', 'text-input');
    input.name = name;
    input.type = 'text';
    wrapper.append(input);
  }
  return wrapper;
}

function createCheckField(label, name, options, maxSelections) {
  const fieldset = makeElement('fieldset', 'check-fieldset');
  fieldset.append(makeElement('legend', '', label));
  const list = makeElement('div', 'check-list');
  options.forEach((option) => {
    const row = makeElement('label', 'check-row');
    const checkbox = makeElement('input');
    checkbox.type = 'checkbox';
    checkbox.name = name;
    checkbox.value = option;
    row.append(checkbox, makeElement('span', '', option));
    list.append(row);
  });
  if (maxSelections) {
    list.addEventListener('change', (event) => {
      const checked = list.querySelectorAll('input:checked');
      if (checked.length > maxSelections) event.target.checked = false;
    });
  }
  fieldset.append(list);
  return fieldset;
}

function renderPassForm() {
  updateProgress('บัตรผ่านนักเดินทาง');
  privacyNote.classList.remove('hidden');
  sceneContent.classList.remove(
    'awakening-scene',
    'result-scene',
    'book-spread',
    'rainbow-scene',
    'stage-audience-scene',
    'sunshine-scene',
    'fountain-scene',
    'snowy-crossroads-scene',
    'storefront-scene',
    'district-scene',
    'art-district-scene',
    'studio-district-scene',
    'entertainment-district-scene'
  );
  sceneContent.classList.add('passport-page');
  sceneContent.replaceChildren(
    makeElement('p', 'chapter-label', 'ประตูสุดท้าย · บัตรผ่านนักเดินทาง'),
    makeElement('h2', 'scene-title', 'ก่อนก้าวขึ้นเวทีใหญ่'),
    makeElement('p', 'scene-context', 'ผู้เฝ้าประตูขอดูบัตรผ่านสักใบ กรอกเท่าที่สะดวกได้เลย ข้อไหนไม่อยากตอบก็ข้ามได้')
  );

  const form = makeElement('form', 'pass-form');
  form.noValidate = true;
  const grid = makeElement('div', 'form-grid');
  grid.append(
    createField('1. ชื่อเล่นของเธอ', 'nickname'),
    createField('2. ตอนนี้เรียนอยู่ชั้นไหน', 'schoolLevel', ['ม.4', 'ม.5', 'ม.6', 'ปวช.', 'ปวส.', 'อื่น ๆ']),
    createField('3. เรียนสายอะไรอยู่', 'studyTrack', ['ศิลป์-คำนวณ', 'ศิลป์-ภาษา', 'วิทย์-คณิต', 'สายอาชีพ', 'อื่น ๆ']),
    createField('4. อยู่จังหวัดอะไร', 'province')
  );
  form.append(grid);
  form.append(
    createField('5. รู้จักคณะนี้จากที่ไหน', 'discovery', ['Facebook', 'Instagram', 'TikTok', 'เพื่อนหรือรุ่นพี่', 'ครูแนะแนว', 'งานกิจกรรม', 'อื่น ๆ']),
    createCheckField('6. เลือกคณะโดยดูจากอะไรมากที่สุด (เลือกได้ 2 ข้อ)', 'priorities', ['ค่าเทอม', 'ทุนการศึกษา', 'ชื่อเสียงมหาวิทยาลัย', 'อาชีพหลังเรียนจบ', 'ผลงานของรุ่นพี่', 'การเดินทาง', 'ความชอบของตัวเอง', 'ผู้ปกครองสนับสนุน'], 2),
    createField('7. ตอนนี้อยู่ขั้นไหนของการเลือกคณะ', 'applicationStage', ['เพิ่งเริ่มหาข้อมูล', 'กำลังเปรียบเทียบหลายที่', 'ตั้งใจสมัครแล้ว', 'รอผลสอบที่อื่นก่อน']),
    createCheckField('8. เคยทำงานสร้างสรรค์อะไรมาบ้าง', 'creativeExperience', ['วาดรูป', 'ออกแบบ', 'ตัดต่อวิดีโอ', 'ทำเกม', 'จัดกิจกรรม', 'ถ่ายคอนเทนต์', 'ยังไม่เคยเลย']),
    createField('9. อยากรับข่าวสารของคณะทางไหน', 'newsChannel', ['LINE', 'อีเมล', 'Facebook', 'Instagram', 'โทรศัพท์'])
  );
  form.append(makeElement('p', 'form-note', 'ทุกข้อเป็นตัวเลือก ข้อมูลที่กรอกจะอยู่ในหน้านี้เท่านั้น และจะไม่ถูกส่งออกจากเครื่อง'));
  const submit = makeButton('เปิดบัตรผ่านและดูผลลัพธ์', () => {}, 'button button-primary pass-submit');
  submit.type = 'submit';
  form.append(submit);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    state.passAnswers = Object.fromEntries(new FormData(form).entries());
    state.passAnswers.priorities = [...form.querySelectorAll('[name="priorities"]:checked')].map((input) => input.value);
    state.passAnswers.creativeExperience = [...form.querySelectorAll('[name="creativeExperience"]:checked')].map((input) => input.value);
    state.passAnswers.newsChannel = [...form.querySelectorAll('[name="newsChannel"]:checked')].map((input) => input.value);
    sceneContent.classList.remove('passport-page');
    renderResult();
  });
  sceneContent.append(form);
  addSnowfallToScene(28, sceneContent);
  sceneContent.focus({ preventScroll: true });
}

function getFinalBranches() {
  const ranked = rankedBranches();
  if (state.scores[ranked[0]] === state.scores[ranked[1]]) {
    const finalAnswer = state.answers['5.2'];
    return [finalAnswer.branch];
  }
  return state.scores[ranked[0]] - state.scores[ranked[1]] <= 1 ? ranked.slice(0, 2) : ranked.slice(0, 1);
}

function createCharacterImage(branch) {
  const theme = characterThemes[branch];
  const img = makeElement('img', 'character-card__img');
  img.alt = theme.alt;
  img.loading = 'lazy';

  const candidates = [];
  theme.files.forEach((fileName) => {
    candidates.push(`assets/${fileName}`, fileName);
  });

  let index = 0;
  img.addEventListener('error', () => {
    index += 1;
    if (index < candidates.length) {
      img.src = candidates[index];
    } else {
      const fallback = makeElement(
        'div',
        'character-card__img-fallback',
        `วางไฟล์ ${theme.files[0]} ในโฟลเดอร์ assets/`
      );
      img.replaceWith(fallback);
    }
  });

  img.src = candidates[0];
  return img;
}

function renderProfile(branch, isDual = false) {
  const profile = profiles[branch];
  const theme = characterThemes[branch];
  const card = makeElement('article', `character-card ${isDual ? 'character-card--dual' : ''}`);
  card.style.setProperty('--char-accent', theme.accent);
  card.style.setProperty('--char-soft', theme.softBg);

  const figure = makeElement('figure', 'character-card__art');
  figure.append(createCharacterImage(branch));
  card.append(figure);

  const body = makeElement('div', 'character-card__body');
  body.append(
    makeElement('span', 'character-card__badge', theme.badge),
    makeElement('h3', 'character-card__name', profile.title),
    makeElement('p', 'character-card__summary', profile.summary)
  );

  const chosenJob = state.districtAnswers[branch];
  if (chosenJob) {
    const chosenBox = makeElement('div', 'character-card__chosen');
    chosenBox.append(
      makeElement('span', 'chosen-label', 'บทบาทที่เลือกในย่านนี้'),
      makeElement('strong', 'chosen-value', chosenJob)
    );
    body.append(chosenBox);
  }

  const jobsSection = makeElement('div', 'character-card__section');
  jobsSection.append(makeElement('h4', '', 'อาชีพที่เกี่ยวข้อง'));
  const occupations = makeElement('ul', 'character-card__jobs');
  const jobs = chosenJob ? [chosenJob, ...profile.jobs.filter((job) => job !== chosenJob)] : profile.jobs;
  jobs.forEach((job, idx) => {
    const item = makeElement('li', idx === 0 && chosenJob ? 'is-featured-job' : '', job);
    occupations.append(item);
  });
  jobsSection.append(occupations);
  body.append(jobsSection);

  const schoolBox = makeElement('div', 'character-card__school');
  schoolBox.append(
    makeElement('span', 'school-tag', 'เรียนได้ที่ · School of Digital Media (SDM)'),
    makeElement('strong', 'school-name', `สาขา ${profile.school}`)
  );
  body.append(schoolBox);

  card.append(body);
  return card;
}

function renderResult() {
  const winningBranches = getFinalBranches();
  const isDual = winningBranches.length === 2;
  const nickname = (state.passAnswers.nickname || '').trim();

  updateProgress('ถึงคืนเทศกาลแล้ว');
  privacyNote.classList.add('hidden');
  sceneContent.classList.remove(
    'awakening-scene',
    'passport-page',
    'book-spread',
    'rainbow-scene',
    'stage-audience-scene',
    'sunshine-scene',
    'fountain-scene',
    'snowy-crossroads-scene',
    'storefront-scene',
    'district-scene',
    'art-district-scene',
    'studio-district-scene'
  );
  sceneContent.classList.add('result-scene');

  const titleText = isDual
    ? mixedTitles[[...winningBranches].sort().join('+')]
    : profiles[winningBranches[0]].title;

  const eyebrowText = nickname
    ? `ฉากจบของ “${nickname}” · เธอคือนักเดินทางแบบไหน`
    : 'ฉากจบ · เธอคือนักเดินทางแบบไหน';

  sceneContent.replaceChildren();

  const header = makeElement('header', 'result-hero');
  header.append(
    makeElement('p', 'result-hero__eyebrow', eyebrowText),
    makeElement('h2', 'result-heading', titleText),
    makeElement(
      'p',
      'result-lead',
      isDual
        ? 'บางคนเดินมาตลอดทางโดยเลือกสลับไปมาระหว่างสองแบบ นั่นไม่ใช่เรื่องแปลก ตอนจบจะเล่าถึงทั้งสองแบบ และโชว์อาชีพจากทั้งสองสาขาให้เลือกดู'
        : 'ตอนจบของเรื่องมี 5 แบบ ขึ้นอยู่กับทางที่เธอเลือกมาตลอดเส้นทาง แต่ละแบบจะบอกอาชีพที่ใกล้ตัวเธอ และสาขาที่เรียนเรื่องนั้นโดยตรงที่ School of Digital Media (SDM)'
    )
  );
  sceneContent.append(header);

  const cardsGrid = makeElement('div', `character-cards-grid ${isDual ? 'is-dual' : ''}`);
  winningBranches.forEach((branch) => cardsGrid.append(renderProfile(branch, isDual)));
  sceneContent.append(cardsGrid);

  const callout = makeElement(
    'p',
    'result-cta',
    'ไม่ว่าเธอจะเป็นนักเดินทางแบบไหน เมืองนี้ยังมีที่ว่างรออยู่ สมัครสมาชิก เพื่อรับข่าวกิจกรรมของ SDM และข้อมูลทุนการศึกษาก่อนใคร'
  );
  sceneContent.append(callout);

  const actions = makeElement('div', 'result-footer-actions');
  actions.append(
    makeButton('เริ่มการเดินทางอีกครั้ง', () => {
      sceneContent.classList.remove('result-scene');
      restartGame();
    })
  );
  sceneContent.append(actions);

  sceneContent.focus({ preventScroll: true });
}

function restartGame() {
  state.sceneIndex = 0;
  state.scores = Object.fromEntries(branches.map((branch) => [branch, 0]));
  state.answers = {};
  state.districtBranches = [];
  state.districtIndex = 0;
  state.districtAnswers = {};
  state.passAnswers = {};
  privacyNote.classList.add('hidden');
  gameScreen.classList.add('hidden');
  welcomeScreen.classList.remove('hidden');
  window.scrollTo?.({ top: 0, behavior: 'smooth' });
}

document.getElementById('startGame').addEventListener('click', renderOpening);


/* ===== COVER AND GAME AMBIENT MOTION ===== */

(() => {
  const canvas = document.getElementById("snowCanvas");
  const welcome = document.getElementById("welcomeScreen");
  const game = document.getElementById("gameScreen");

  if (!canvas || !welcome) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  let width = window.innerWidth;
  let height = window.innerHeight;
  let flakes = [];
  let bokeh = [];
  let sparkles = [];
  let frame = null;
  let running = false;
  let lastTime = 0;

  function isAmbientScreenVisible() {
    return !welcome.classList.contains("hidden") || !game.classList.contains("hidden");
  }

  const randomBetween = (minimum, maximum) => Math.random() * (maximum - minimum) + minimum;

  function createFlake() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: randomBetween(0.65, 2.5),
      speed: randomBetween(prefersReducedMotion ? 10 : 24, prefersReducedMotion ? 22 : 72),
      drift: randomBetween(prefersReducedMotion ? -4 : -13, prefersReducedMotion ? 4 : 13),
      opacity: randomBetween(prefersReducedMotion ? 0.16 : 0.2, prefersReducedMotion ? 0.42 : 0.62),
      phase: Math.random() * Math.PI * 2,
      sparkle: Math.random() < 0.12
    };
  }

  function createBokehLight() {
    const palette = [
      [255, 198, 104],
      [255, 222, 164],
      [232, 156, 74],
      [255, 235, 198]
    ];
    let x = Math.random() * width;
    let y = Math.random() * height;

    if (Math.random() < 0.82) {
      const edge = Math.floor(Math.random() * 4);
      if (edge === 0) y = randomBetween(0, height * 0.25);
      if (edge === 1) y = randomBetween(height * 0.75, height);
      if (edge === 2) x = randomBetween(0, width * 0.22);
      if (edge === 3) x = randomBetween(width * 0.78, width);
    }

    return {
      x,
      y,
      radius: Math.random() < 0.36
        ? randomBetween(18, 38)
        : randomBetween(Math.min(190, Math.max(90, Math.min(width, height) * 0.23)) * 0.5, Math.min(190, Math.max(90, Math.min(width, height) * 0.23))),
      driftX: randomBetween(prefersReducedMotion ? -1.5 : -7, prefersReducedMotion ? 1.5 : 7),
      driftY: randomBetween(prefersReducedMotion ? -1 : -5, prefersReducedMotion ? 1 : 5),
      opacity: randomBetween(prefersReducedMotion ? 0.12 : 0.28, prefersReducedMotion ? 0.28 : 0.52),
      phase: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)]
    };
  }

  function createSparkle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: randomBetween(0.6, 1.6),
      driftX: randomBetween(prefersReducedMotion ? -0.5 : -2, prefersReducedMotion ? 0.5 : 2),
      driftY: randomBetween(prefersReducedMotion ? -0.7 : -3, prefersReducedMotion ? 0.7 : 3),
      opacity: randomBetween(prefersReducedMotion ? 0.1 : 0.2, prefersReducedMotion ? 0.35 : 0.68),
      phase: Math.random() * Math.PI * 2
    };
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const flakeCount = prefersReducedMotion
      ? Math.min(48, Math.max(28, Math.floor(width / 24)))
      : Math.min(150, Math.max(55, Math.floor(width / 12)));
    const lightCount = prefersReducedMotion
      ? Math.min(28, Math.max(16, Math.floor((width * height) / 55000)))
      : Math.min(88, Math.max(36, Math.floor((width * height) / 20000)));
    const sparkleCount = prefersReducedMotion
      ? Math.min(28, Math.max(12, Math.floor(width / 48)))
      : Math.min(70, Math.max(30, Math.floor(width / 22)));
    flakes = Array.from({ length: flakeCount }, createFlake);
    bokeh = Array.from({ length: lightCount }, createBokehLight);
    sparkles = Array.from({ length: sparkleCount }, createSparkle);
  }

  function drawSnow(time = 0) {
    if (!isAmbientScreenVisible()) {
      stopSnow();
      return;
    }

    const delta = Math.min((time - (lastTime || time)) / 1000, 0.04);
    lastTime = time;
    ctx.clearRect(0, 0, width, height);

    bokeh.forEach((light) => {
      light.x += light.driftX * delta;
      light.y += light.driftY * delta;
      if (light.x < -light.radius) light.x = width + light.radius;
      if (light.x > width + light.radius) light.x = -light.radius;
      if (light.y < -light.radius) light.y = height + light.radius;
      if (light.y > height + light.radius) light.y = -light.radius;

      const pulseSpeed = prefersReducedMotion ? 0.00012 : 0.00032;
      const pulse = 0.7 + Math.sin(time * pulseSpeed + light.phase) * 0.3;
      const radius = light.radius * (0.9 + Math.sin(time * 0.0002 + light.phase) * 0.1);
      const [red, green, blue] = light.color;
      const haloRadius = radius * 1.8;
      const halo = ctx.createRadialGradient(light.x, light.y, 0, light.x, light.y, haloRadius);
      halo.addColorStop(0, `rgba(${red}, ${green}, ${blue}, ${light.opacity * pulse * 0.3})`);
      halo.addColorStop(0.28, `rgba(${red}, ${green}, ${blue}, ${light.opacity * pulse * 0.18})`);
      halo.addColorStop(0.68, `rgba(${red}, ${green}, ${blue}, ${light.opacity * pulse * 0.05})`);
      halo.addColorStop(1, `rgba(${red}, ${green}, ${blue}, 0)`);
      ctx.fillStyle = halo;
      ctx.fillRect(light.x - haloRadius, light.y - haloRadius, haloRadius * 2, haloRadius * 2);

      const coreRadius = radius * 0.72;
      const glow = ctx.createRadialGradient(light.x, light.y, 0, light.x, light.y, coreRadius);
      glow.addColorStop(0, `rgba(${red}, ${green}, ${blue}, ${light.opacity * pulse * 0.86})`);
      glow.addColorStop(0.24, `rgba(${red}, ${green}, ${blue}, ${light.opacity * pulse * 0.58})`);
      glow.addColorStop(0.62, `rgba(${red}, ${green}, ${blue}, ${light.opacity * pulse * 0.16})`);
      glow.addColorStop(1, `rgba(${red}, ${green}, ${blue}, 0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(light.x - coreRadius, light.y - coreRadius, coreRadius * 2, coreRadius * 2);
    });

    sparkles.forEach((sparkle) => {
      sparkle.x += sparkle.driftX * delta;
      sparkle.y += sparkle.driftY * delta;
      if (sparkle.x < 0) sparkle.x = width;
      if (sparkle.x > width) sparkle.x = 0;
      if (sparkle.y < 0) sparkle.y = height;
      if (sparkle.y > height) sparkle.y = 0;

      const pulse = Math.max(0, Math.sin(time * 0.0011 + sparkle.phase));
      const alpha = sparkle.opacity * pulse;
      if (alpha < 0.035) return;

      const glow = ctx.createRadialGradient(sparkle.x, sparkle.y, 0, sparkle.x, sparkle.y, sparkle.radius * 5);
      glow.addColorStop(0, `rgba(255, 231, 184, ${alpha})`);
      glow.addColorStop(1, "rgba(255, 231, 184, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(
        sparkle.x - sparkle.radius * 5,
        sparkle.y - sparkle.radius * 5,
        sparkle.radius * 10,
        sparkle.radius * 10
      );

      if (sparkle.radius > 1.25 && pulse > 0.88) {
        ctx.strokeStyle = `rgba(255, 239, 211, ${alpha * 0.42})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(sparkle.x - 3, sparkle.y);
        ctx.lineTo(sparkle.x + 3, sparkle.y);
        ctx.moveTo(sparkle.x, sparkle.y - 3);
        ctx.lineTo(sparkle.x, sparkle.y + 3);
        ctx.stroke();
      }
    });

    flakes.forEach((flake) => {
      const twinkle = flake.sparkle
        ? 0.58 + Math.sin(time * 0.002 + flake.phase) * 0.42
        : 1;
      if (flake.radius > 1.55) {
        ctx.strokeStyle = `rgba(255, 246, 224, ${flake.opacity * twinkle})`;
        ctx.lineWidth = 0.65;
        ctx.lineCap = "round";
        ctx.beginPath();
        for (let arm = 0; arm < 6; arm += 1) {
          const angle = arm * Math.PI / 3 + flake.phase * 0.08;
          const endX = flake.x + Math.cos(angle) * flake.radius * 1.65;
          const endY = flake.y + Math.sin(angle) * flake.radius * 1.65;
          const branchX = flake.x + Math.cos(angle) * flake.radius * 0.85;
          const branchY = flake.y + Math.sin(angle) * flake.radius * 0.85;
          ctx.moveTo(flake.x, flake.y);
          ctx.lineTo(endX, endY);

          for (const side of [-1, 1]) {
            const branchAngle = angle + Math.PI + side * 0.72;
            ctx.moveTo(branchX, branchY);
            ctx.lineTo(
              branchX + Math.cos(branchAngle) * flake.radius * 0.55,
              branchY + Math.sin(branchAngle) * flake.radius * 0.55
            );
          }
        }
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 246, 224, ${flake.opacity * twinkle})`;
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      flake.y += flake.speed * delta;
      flake.x += (flake.drift + Math.sin(time * 0.001 + flake.phase) * 7) * delta;

      if (flake.y > height + 4) {
        flake.y = -4;
        flake.x = Math.random() * width;
      }

      if (flake.x > width + 4) {
        flake.x = -4;
      }

      if (flake.x < -4) {
        flake.x = width + 4;
      }
    });

    frame = requestAnimationFrame(drawSnow);
  }

  function startSnow() {
    if (running) return;

    if (!isAmbientScreenVisible()) {
      return;
    }

    running = true;
    drawSnow();
  }

  function stopSnow() {
    running = false;
    lastTime = 0;

    if (frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    }

    ctx.clearRect(0, 0, width, height);
  }

  resizeCanvas();
  startSnow();

  window.addEventListener("resize", resizeCanvas, { passive: true });

  const observer = new MutationObserver(() => {
    if (isAmbientScreenVisible()) startSnow();
    else stopSnow();
  });

  observer.observe(welcome, {
    attributes: true,
    attributeFilter: ["class"]
  });

  observer.observe(game, {
    attributes: true,
    attributeFilter: ["class"],
    childList: true,
    subtree: true
  });

 document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopSnow();
    } else {
      startSnow();
    }
  });
})();
function buildShareCaption(winningBranches, nickname) {
  const isDual = winningBranches.length === 2;
  const titleText = isDual
    ? mixedTitles[[...winningBranches].sort().join('+')]
    : profiles[winningBranches[0]].title;

  const schoolsText = winningBranches
    .map((branch) => `สาขา ${profiles[branch].school}`)
    .join(' + ');

  const featuredJobs = winningBranches
    .map((branch) => state.districtAnswers[branch] || profiles[branch].jobs[0])
    .join(' / ');

  const introLine = nickname
    ? `✨ ${nickname} ได้เป็น “${titleText}” จาก Imagine City!`
    : `✨ ฉันได้เป็น “${titleText}” จาก Imagine City!`;

  return [
    introLine,
    `🎄 คืนสุดท้ายก่อนสีจะหายไป · Imagine Design Event`,
    `🎓 เส้นทางที่เข้ากัน: ${schoolsText}`,
    `💼 บทบาทเด่น: ${featuredJobs}`,
    `มาลองเล่นดูว่าเธอเป็นนักเดินทางแบบไหนในเมืองนี้!`,
    `#ImagineCity #ImagineDesignEvent #SDM`
  ].join('\n');
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function loadImageForCanvas(branch) {
  return new Promise((resolve) => {
    const theme = characterThemes[branch];
    const candidates = [];
    theme.files.forEach((fileName) => {
      candidates.push(`./${fileName}`, fileName, `assets/${fileName}`);
    });

    let idx = 0;
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => resolve(img);
    img.onerror = () => {
      idx += 1;
      if (idx < candidates.length) {
        img.src = candidates[idx];
      } else {
        resolve(null);
      }
    };

    img.src = candidates[0];
  });
}

async function downloadShareCard(winningBranches, nickname, statusEl) {
  if (statusEl) statusEl.textContent = 'กำลังสร้างการ์ดรูปภาพสำหรับแชร์...';

  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');

  // พื้นหลังโทนแดงเทศกาล + ไล่เฉดอบอุ่น
  const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1350);
  bgGrad.addColorStop(0, '#992733');
  bgGrad.addColorStop(0.55, '#781924');
  bgGrad.addColorStop(1, '#4e0d15');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1080, 1350);

  // แถบสันปกสีเขียวด้านซ้าย
  ctx.fillStyle = '#1b473c';
  ctx.fillRect(0, 0, 48, 1350);
  ctx.fillStyle = '#e6be78';
  ctx.fillRect(48, 0, 4, 1350);

  // การ์ดเนื้อหาด้านใน
  ctx.save();
  drawRoundedRect(ctx, 92, 84, 944, 1182, 36);
  ctx.fillStyle = '#fffdf9';
  ctx.fill();
  ctx.restore();

  // ข้อความหัวการ์ด
  ctx.fillStyle = '#8b2632';
  ctx.font = '700 24px "Noto Sans Thai", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('IMAGINE CITY · A CHRISTMAS STORY', 564, 152);

  if (nickname) {
    ctx.fillStyle = '#6b5142';
    ctx.font = '600 28px "Noto Sans Thai", sans-serif';
    ctx.fillText(`นักเดินทาง: ${nickname}`, 564, 198);
  }

  const isDual = winningBranches.length === 2;
  const titleText = isDual
    ? mixedTitles[[...winningBranches].sort().join('+')]
    : profiles[winningBranches[0]].title;

  ctx.fillStyle = '#361e16';
  ctx.font = '700 52px "Noto Sans Thai", sans-serif';
  ctx.fillText(titleText, 564, nickname ? 264 : 232);

  // วาดรูปตัวละคร
  const loadedImgs = await Promise.all(winningBranches.map((branch) => loadImageForCanvas(branch)));
  const validImgs = loadedImgs.filter(Boolean);

  if (validImgs.length === 1) {
    const img = validImgs[0];
    const maxW = 460;
    const maxH = 460;
    const scale = Math.min(maxW / img.width, maxH / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    ctx.drawImage(img, 564 - drawW / 2, 305 + (maxH - drawH) / 2, drawW, drawH);
  } else if (validImgs.length >= 2) {
    validImgs.slice(0, 2).forEach((img, index) => {
      const centerX = index === 0 ? 375 : 753;
      const maxW = 340;
      const maxH = 380;
      const scale = Math.min(maxW / img.width, maxH / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      ctx.drawImage(img, centerX - drawW / 2, 330 + (maxH - drawH) / 2, drawW, drawH);
    });
  }

  // กล่องข้อมูลสาขาและอาชีพเด่นด้านล่าง
  ctx.save();
  drawRoundedRect(ctx, 146, 815, 836, 360, 24);
  ctx.fillStyle = '#f8f1e5';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(140, 106, 88, 0.25)';
  ctx.stroke();
  ctx.restore();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#8b2632';
  ctx.font = '700 26px "Noto Sans Thai", sans-serif';
  const schoolLine = winningBranches.map((b) => `สาขา ${profiles[b].school}`).join(' + ');
  ctx.fillText(`🎓 ${schoolLine}`, 186, 875);

  ctx.fillStyle = '#49372f';
  ctx.font = '600 25px "Noto Sans Thai", sans-serif';
  const jobLine = winningBranches
    .map((b) => state.districtAnswers[b] || profiles[b].jobs[0])
    .join(' · ');
  ctx.fillText(`💼 อาชีพเด่น: ${jobLine}`, 186, 926);

  ctx.fillStyle = '#6b5142';
  ctx.font = '400 24px "Noto Sans Thai", sans-serif';
  const summaryShort = profiles[winningBranches[0]].summary.slice(0, 88);
  ctx.fillText(`“${summaryShort}${profiles[winningBranches[0]].summary.length > 88 ? '...' : ''}”`, 186, 986);

  ctx.fillStyle = '#526d58';
  ctx.font = '700 22px "Noto Sans Thai", sans-serif';
  ctx.fillText('#ImagineCity  #ImagineDesignEvent  #SDM', 186, 1125);

  const link = document.createElement('a');
  link.download = `imagine-city-${winningBranches.join('-')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();

  if (statusEl) {
    statusEl.textContent = 'ดาวน์โหลดการ์ดรูปภาพเรียบร้อยแล้ว พร้อมโพสต์ลงโซเชียล!';
  }
}

function createShareBox(winningBranches, nickname) {
  const shareCaption = buildShareCaption(winningBranches, nickname);
  const box = makeElement('section', 'share-box');
  box.setAttribute('aria-label', 'แชร์ผลลัพธ์ลงโซเชียลมีเดีย');

  box.append(
    makeElement('h3', 'share-box__title', 'อวดตัวตนนักเดินทางให้เพื่อนดู'),
    makeElement('p', 'share-box__desc', 'คัดลอกข้อความ แชร์ตรง หรือเซฟเป็นการ์ดรูปภาพไปลง Story / IG / X / Facebook ได้เลย')
  );

  const preview = makeElement('pre', 'share-box__caption', shareCaption);
  box.append(preview);

  const statusText = makeElement('p', 'share-box__status');
  statusText.setAttribute('aria-live', 'polite');

  const btnRow = makeElement('div', 'share-box__actions');

  const copyBtn = makeButton('คัดลอกข้อความ', async () => {
    try {
      await navigator.clipboard.writeText(shareCaption);
      statusText.textContent = 'คัดลอกข้อความพร้อมแฮชแท็กแล้ว นำไปวางโพสต์ได้เลย!';
    } catch {
      const helper = makeElement('textarea');
      helper.value = shareCaption;
      document.body.append(helper);
      helper.select();
      document.execCommand('copy');
      helper.remove();
      statusText.textContent = 'คัดลอกข้อความแล้ว!';
    }
  }, 'button button-primary');

  const downloadCardBtn = makeButton('เซฟการ์ดรูปภาพ (.PNG)', () => {
    downloadShareCard(winningBranches, nickname, statusText);
  }, 'button button-secondary');

  btnRow.append(copyBtn, downloadCardBtn);

  if (navigator.share) {
    const nativeShareBtn = makeButton('แชร์ลงโซเชียล', async () => {
      try {
        await navigator.share({
          title: 'Imagine City — คืนสุดท้ายก่อนสีจะหายไป',
          text: shareCaption
        });
        statusText.textContent = 'เปิดหน้าต่างแชร์เรียบร้อยแล้ว';
      } catch (err) {
        if (err && err.name !== 'AbortError') {
          statusText.textContent = 'สามารถกดคัดลอกข้อความหรือเซฟการ์ดรูปภาพแทนได้ครับ';
        }
      }
    }, 'button button-secondary');
    btnRow.append(nativeShareBtn);
  }

  box.append(btnRow, statusText);
  return box;
}

function renderResult() {
  const winningBranches = getFinalBranches();
  const isDual = winningBranches.length === 2;
  const nickname = (state.passAnswers.nickname || '').trim();

  updateProgress('ถึงคืนเทศกาลแล้ว');
  privacyNote.classList.add('hidden');
  sceneContent.classList.remove('awakening-scene');
  sceneContent.classList.add('result-scene');

  const titleText = isDual
    ? mixedTitles[[...winningBranches].sort().join('+')]
    : profiles[winningBranches[0]].title;

  const eyebrowText = nickname
    ? `ฉากจบของ “${nickname}” · เธอคือนักเดินทางแบบไหน`
    : 'ฉากจบ · เธอคือนักเดินทางแบบไหน';

  sceneContent.replaceChildren();

  const header = makeElement('header', 'result-hero');
  header.append(
    makeElement('p', 'result-hero__eyebrow', eyebrowText),
    makeElement('h2', 'result-heading', titleText),
    makeElement(
      'p',
      'result-lead',
      isDual
        ? 'บางคนเดินมาตลอดทางโดยเลือกสลับไปมาระหว่างสองแบบ นั่นไม่ใช่เรื่องแปลก ตอนจบจะเล่าถึงทั้งสองแบบ และโชว์อาชีพจากทั้งสองสาขาให้เลือกดู'
        : 'ตอนจบของเรื่องมี 5 แบบ ขึ้นอยู่กับทางที่เธอเลือกมาตลอดเส้นทาง แต่ละแบบจะบอกอาชีพที่ใกล้ตัวเธอ และสาขาที่เรียนเรื่องนั้นโดยตรงที่ School of Digital Media (SDM)'
    )
  );
  sceneContent.append(header);

  const cardsGrid = makeElement('div', `character-cards-grid ${isDual ? 'is-dual' : ''}`);
  winningBranches.forEach((branch) => cardsGrid.append(renderProfile(branch, isDual)));
  sceneContent.append(cardsGrid);

  // กล่องแชร์ผลลัพธ์ลงโซเชียล
  sceneContent.append(createShareBox(winningBranches, nickname));

  const callout = makeElement(
    'p',
    'result-cta',
    'ไม่ว่าเธอจะเป็นนักเดินทางแบบไหน เมืองนี้ยังมีที่ว่างรออยู่ สมัครสมาชิก เพื่อรับข่าวกิจกรรมของ SDM และข้อมูลทุนการศึกษาก่อนใคร'
  );
  sceneContent.append(callout);

  const actions = makeElement('div', 'result-footer-actions');
  actions.append(
    makeButton('เริ่มการเดินทางอีกครั้ง', () => {
      sceneContent.classList.remove('result-scene');
      restartGame();
    })
  );
  sceneContent.append(actions);

  sceneContent.focus({ preventScroll: true });
}