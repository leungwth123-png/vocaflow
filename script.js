/*
  =========================
  VocaFlow v0.6
  Pure frontend JavaScript
  =========================

  v0.6 重點：
  1. 第一次使用 onboarding
  2. Reset / Clear progress
  3. Export progress
  4. Import progress
  5. About / How to Use / Data Notice
  6. 保留 v0.5 的 50-word bank、搜尋、篩選、發音、review、quiz、sentence builder
*/

// =========================
// 1. 單字資料（50 words）
// =========================
const words = [
  {
    word: "ubiquitous",
    ipa: "/juːˈbɪkwɪtəs/",
    partOfSpeech: "adj.",
    category: "SAT Core",
    meaningZh: "無所不在的；到處都是的",
    examples: {
      level1: "Smartphones are ubiquitous today.",
      level2: "Fast internet is now ubiquitous in many schools.",
      level3: "Digital ads have become so ubiquitous that many people barely notice them."
    },
    quizSentence: "In today's world, smartphones are almost __________.",
    naturalSentence: "Smartphones have become ubiquitous in modern life."
  },
  {
    word: "ephemeral",
    ipa: "/ɪˈfemərəl/",
    partOfSpeech: "adj.",
    category: "SAT Core",
    meaningZh: "短暫的；轉瞬即逝的",
    examples: {
      level1: "The rainbow was ephemeral.",
      level2: "Her excitement was ephemeral and faded by evening.",
      level3: "Many social media trends are ephemeral and disappear within days."
    },
    quizSentence: "The beauty of a rainbow is __________ because it disappears quickly.",
    naturalSentence: "The rainbow was beautiful, but its color was ephemeral."
  },
  {
    word: "mitigate",
    ipa: "/ˈmɪtɪɡeɪt/",
    partOfSpeech: "verb",
    category: "Academic",
    meaningZh: "減輕；緩和；降低",
    examples: {
      level1: "Trees can mitigate heat.",
      level2: "Wearing a seat belt can mitigate injuries in a crash.",
      level3: "The city introduced new policies to mitigate the effects of traffic congestion."
    },
    quizSentence: "Planting more trees can help __________ air pollution.",
    naturalSentence: "Planting more trees can mitigate the effects of air pollution."
  },
  {
    word: "pragmatic",
    ipa: "/præɡˈmætɪk/",
    partOfSpeech: "adj.",
    category: "Thinking / Logic",
    meaningZh: "務實的；講求實際的",
    examples: {
      level1: "She gave a pragmatic answer.",
      level2: "We took a pragmatic approach and chose the cheaper solution.",
      level3: "A pragmatic leader focuses on what can work in reality, not just in theory."
    },
    quizSentence: "We chose the most __________ solution instead of the fanciest one.",
    naturalSentence: "We need a pragmatic plan that can work in real life."
  },
  {
    word: "generate",
    ipa: "/ˈdʒenəreɪt/",
    partOfSpeech: "verb",
    category: "Daily Use",
    meaningZh: "產生；生成；引起",
    examples: {
      level1: "Solar panels generate energy.",
      level2: "The website can generate a study report in seconds.",
      level3: "Good questions often generate deeper discussion in class."
    },
    quizSentence: "Solar panels can __________ clean energy for the school.",
    naturalSentence: "Good questions can generate deeper discussion in class."
  },
  {
    word: "analyze",
    ipa: "/ˈænəlaɪz/",
    partOfSpeech: "verb",
    category: "Academic",
    meaningZh: "分析",
    examples: {
      level1: "We analyze the data.",
      level2: "The students analyzed the chart before writing.",
      level3: "Researchers analyze large sets of data to find meaningful patterns."
    },
    quizSentence: "Before making a decision, we should __________ the information carefully.",
    naturalSentence: "We need to analyze the results before drawing a conclusion."
  },
  {
    word: "infer",
    ipa: "/ɪnˈfɜːr/",
    partOfSpeech: "verb",
    category: "Thinking / Logic",
    meaningZh: "推斷；推論",
    examples: {
      level1: "I infer the answer.",
      level2: "From her tone, I inferred that she was upset.",
      level3: "Readers often need to infer meaning from context rather than from direct statements."
    },
    quizSentence: "From the evidence, the detective could __________ what happened.",
    naturalSentence: "From the dark clouds, we inferred that it might rain soon."
  },
  {
    word: "articulate",
    ipa: "/ɑːrˈtɪkjəleɪt/",
    partOfSpeech: "verb",
    category: "Communication",
    meaningZh: "清楚表達",
    examples: {
      level1: "He articulates his ideas well.",
      level2: "She articulated her opinion clearly during the discussion.",
      level3: "Good leaders can articulate a vision that others understand and support."
    },
    quizSentence: "She was able to __________ her ideas clearly in the meeting.",
    naturalSentence: "He can articulate complex ideas in simple language."
  },
  {
    word: "evident",
    ipa: "/ˈevɪdənt/",
    partOfSpeech: "adj.",
    category: "Academic",
    meaningZh: "明顯的；顯然的",
    examples: {
      level1: "His joy was evident.",
      level2: "It was evident that the team had prepared well.",
      level3: "The gap between the two arguments became evident after the second paragraph."
    },
    quizSentence: "It became __________ that the students understood the lesson.",
    naturalSentence: "It was evident that she had worked very hard."
  },
  {
    word: "relevant",
    ipa: "/ˈreləvənt/",
    partOfSpeech: "adj.",
    category: "Academic",
    meaningZh: "相關的；切題的",
    examples: {
      level1: "This point is relevant.",
      level2: "Please include only relevant details in your answer.",
      level3: "A strong essay uses evidence that is directly relevant to the main claim."
    },
    quizSentence: "Make sure your examples are directly __________ to the topic.",
    naturalSentence: "Only relevant evidence should be included in the report."
  },
  {
    word: "precise",
    ipa: "/prɪˈsaɪs/",
    partOfSpeech: "adj.",
    category: "Communication",
    meaningZh: "精確的；準確的",
    examples: {
      level1: "Her answer was precise.",
      level2: "The teacher asked for a precise explanation.",
      level3: "Scientific writing should be precise so that readers cannot misunderstand the result."
    },
    quizSentence: "The instructions need to be more __________ so everyone can follow them.",
    naturalSentence: "A precise answer is better than a vague one."
  },
  {
    word: "contrast",
    ipa: "/ˈkɑːntræst/",
    partOfSpeech: "verb",
    category: "Thinking / Logic",
    meaningZh: "對比；比較差異",
    examples: {
      level1: "We contrast the two ideas.",
      level2: "The article contrasts city life with rural life.",
      level3: "Good writers often contrast two situations to highlight an important difference."
    },
    quizSentence: "The essay asks students to __________ the two characters.",
    naturalSentence: "The report contrasts short-term gains with long-term risks."
  },
  {
    word: "acquire",
    ipa: "/əˈkwaɪər/",
    partOfSpeech: "verb",
    category: "Daily Use",
    meaningZh: "獲得；取得；習得",
    examples: {
      level1: "Babies acquire language slowly.",
      level2: "He acquired new skills through practice.",
      level3: "Students acquire academic vocabulary over time through repeated reading and use."
    },
    quizSentence: "You can __________ new skills if you practice every day.",
    naturalSentence: "She acquired confidence by speaking in public more often."
  },
  {
    word: "adapt",
    ipa: "/əˈdæpt/",
    partOfSpeech: "verb",
    category: "Daily Use",
    meaningZh: "適應；調整",
    examples: {
      level1: "Animals adapt to change.",
      level2: "It took him time to adapt to the new school.",
      level3: "Successful teams adapt quickly when conditions suddenly change."
    },
    quizSentence: "It may take time to __________ to a new environment.",
    naturalSentence: "We must adapt our plan when new information appears."
  },
  {
    word: "evaluate",
    ipa: "/ɪˈvæljueɪt/",
    partOfSpeech: "verb",
    category: "Academic",
    meaningZh: "評估；評價",
    examples: {
      level1: "We evaluate the work.",
      level2: "The teacher evaluated the project carefully.",
      level3: "Decision-makers should evaluate both the risks and the benefits before acting."
    },
    quizSentence: "Before choosing a solution, we should __________ all the options.",
    naturalSentence: "The committee will evaluate each proposal fairly."
  },
  {
    word: "justify",
    ipa: "/ˈdʒʌstəfaɪ/",
    partOfSpeech: "verb",
    category: "Communication",
    meaningZh: "證明…有理；為…辯護",
    examples: {
      level1: "Can you justify your answer?",
      level2: "She used data to justify her conclusion.",
      level3: "A strong argument must justify its claims with evidence rather than opinion alone."
    },
    quizSentence: "Please __________ your opinion with clear evidence.",
    naturalSentence: "You need strong evidence to justify that conclusion."
  },
  {
    word: "coherent",
    ipa: "/koʊˈhɪrənt/",
    partOfSpeech: "adj.",
    category: "Communication",
    meaningZh: "連貫的；條理清楚的",
    examples: {
      level1: "His speech was coherent.",
      level2: "The paragraph is coherent and easy to follow.",
      level3: "A coherent presentation moves from one idea to the next in a logical order."
    },
    quizSentence: "Your paragraph will be stronger if it is more __________.",
    naturalSentence: "Her essay was coherent because every paragraph supported the main idea."
  },
  {
    word: "efficient",
    ipa: "/ɪˈfɪʃənt/",
    partOfSpeech: "adj.",
    category: "Daily Use",
    meaningZh: "有效率的",
    examples: {
      level1: "This system is efficient.",
      level2: "We found an efficient way to finish the task.",
      level3: "An efficient schedule saves time without reducing quality."
    },
    quizSentence: "The new process is more __________ and saves a lot of time.",
    naturalSentence: "A more efficient plan can reduce both cost and delay."
  },
  {
    word: "interpret",
    ipa: "/ɪnˈtɜːrprət/",
    partOfSpeech: "verb",
    category: "Academic",
    meaningZh: "解讀；詮釋",
    examples: {
      level1: "We interpret the chart.",
      level2: "Students learned how to interpret the graph correctly.",
      level3: "Different readers may interpret the same passage in different ways."
    },
    quizSentence: "You need to __________ the graph before answering the question.",
    naturalSentence: "It is important to interpret the data carefully."
  },
  {
    word: "tentative",
    ipa: "/ˈtentətɪv/",
    partOfSpeech: "adj.",
    category: "Thinking / Logic",
    meaningZh: "暫定的；試探性的；不確定的",
    examples: {
      level1: "The plan is tentative.",
      level2: "We made a tentative schedule for next week.",
      level3: "Scientists often describe early findings as tentative until more evidence is collected."
    },
    quizSentence: "Our meeting time is still __________ and may change later.",
    naturalSentence: "This is only a tentative plan, so we may still revise it."
  },
  {
    word: "abundant",
    ipa: "/əˈbʌndənt/",
    partOfSpeech: "adj.",
    category: "SAT Core",
    meaningZh: "大量的；充足的",
    examples: {
      level1: "Food was abundant.",
      level2: "The region has abundant natural resources.",
      level3: "After heavy rain, water became abundant in the reservoir."
    },
    quizSentence: "Fresh fruit is __________ in the market during summer.",
    naturalSentence: "The library offers abundant resources for students."
  },
  {
    word: "conventional",
    ipa: "/kənˈvenʃənəl/",
    partOfSpeech: "adj.",
    category: "Communication",
    meaningZh: "傳統的；慣常的",
    examples: {
      level1: "That is a conventional choice.",
      level2: "They used a conventional method to solve the problem.",
      level3: "The author challenges conventional ideas about success and failure."
    },
    quizSentence: "He chose a more conventional design for the poster.",
    naturalSentence: "A conventional solution is sometimes safer but less creative."
  },
  {
    word: "derive",
    ipa: "/dɪˈraɪv/",
    partOfSpeech: "verb",
    category: "Academic",
    meaningZh: "獲得；推導出；源自",
    examples: {
      level1: "We derive energy from food.",
      level2: "The word derives from Latin.",
      level3: "Scientists derived the formula from repeated observation and testing."
    },
    quizSentence: "Many English words __________ from Greek or Latin.",
    naturalSentence: "We can derive useful lessons from past mistakes."
  },
  {
    word: "emphasize",
    ipa: "/ˈemfəsaɪz/",
    partOfSpeech: "verb",
    category: "Communication",
    meaningZh: "強調",
    examples: {
      level1: "She emphasized the key point.",
      level2: "The teacher emphasized the importance of careful reading.",
      level3: "Strong speakers emphasize main ideas so the audience remembers them."
    },
    quizSentence: "Please __________ the main idea in your conclusion.",
    naturalSentence: "The coach emphasized teamwork over individual talent."
  },
  {
    word: "encounter",
    ipa: "/ɪnˈkaʊntər/",
    partOfSpeech: "verb",
    category: "Daily Use",
    meaningZh: "遇到；遭遇",
    examples: {
      level1: "I encountered a problem.",
      level2: "They encountered traffic on the way home.",
      level3: "Students often encounter unfamiliar words while reading academic texts."
    },
    quizSentence: "You may __________ some challenges when learning something new.",
    naturalSentence: "We encountered an unexpected delay during the trip."
  },
  {
    word: "fluctuate",
    ipa: "/ˈflʌktʃueɪt/",
    partOfSpeech: "verb",
    category: "Thinking / Logic",
    meaningZh: "波動；起伏",
    examples: {
      level1: "Prices fluctuate.",
      level2: "His mood fluctuated throughout the day.",
      level3: "Energy prices can fluctuate sharply when supply conditions change."
    },
    quizSentence: "The stock price may __________ from week to week.",
    naturalSentence: "Demand can fluctuate during different seasons."
  },
  {
    word: "imply",
    ipa: "/ɪmˈplaɪ/",
    partOfSpeech: "verb",
    category: "Communication",
    meaningZh: "暗示；意味著",
    examples: {
      level1: "His smile implied agreement.",
      level2: "Her silence seemed to imply doubt.",
      level3: "A writer may imply an idea without stating it directly."
    },
    quizSentence: "The author seems to __________ that change is necessary.",
    naturalSentence: "That tone may imply criticism even without direct words."
  },
  {
    word: "rational",
    ipa: "/ˈræʃənəl/",
    partOfSpeech: "adj.",
    category: "Thinking / Logic",
    meaningZh: "理性的；合理的",
    examples: {
      level1: "She made a rational choice.",
      level2: "We need a rational explanation for the result.",
      level3: "Good decision-making requires calm and rational analysis."
    },
    quizSentence: "Try to stay calm and make a __________ decision.",
    naturalSentence: "A rational plan considers both cost and benefit."
  },
  {
    word: "reluctant",
    ipa: "/rɪˈlʌktənt/",
    partOfSpeech: "adj.",
    category: "SAT Core",
    meaningZh: "不情願的；勉強的",
    examples: {
      level1: "He was reluctant to go.",
      level2: "She felt reluctant to speak in front of the class.",
      level3: "Many people are reluctant to change familiar routines."
    },
    quizSentence: "He was __________ to accept the offer at first.",
    naturalSentence: "I was reluctant to start, but the project became interesting."
  },
  {
    word: "strategy",
    ipa: "/ˈstrætədʒi/",
    partOfSpeech: "noun",
    category: "Thinking / Logic",
    meaningZh: "策略；方法",
    examples: {
      level1: "We need a strategy.",
      level2: "Her study strategy improved her test scores.",
      level3: "A good strategy balances ambition with practical limitations."
    },
    quizSentence: "A clear study __________ can help you use time better.",
    naturalSentence: "Their strategy focused on long-term growth, not quick wins."
  },
  {
    word: "sustain",
    ipa: "/səˈsteɪn/",
    partOfSpeech: "verb",
    category: "Daily Use",
    meaningZh: "維持；支撐；持續",
    examples: {
      level1: "Plants sustain life.",
      level2: "The company could not sustain the high cost.",
      level3: "It is difficult to sustain motivation without a clear goal."
    },
    quizSentence: "It is hard to __________ progress without regular practice.",
    naturalSentence: "Healthy habits can help sustain your energy over time."
  },
  {
    word: "transfer",
    ipa: "/trænsˈfɜːr/",
    partOfSpeech: "verb",
    category: "Daily Use",
    meaningZh: "轉移；轉換；轉學",
    examples: {
      level1: "I transferred the file.",
      level2: "She transferred to another school.",
      level3: "Students should learn how to transfer knowledge from one subject to another."
    },
    quizSentence: "Please __________ the document to the shared folder.",
    naturalSentence: "Good learners can transfer skills across different situations."
  },
  {
    word: "concise",
    ipa: "/kənˈsaɪs/",
    partOfSpeech: "adj.",
    category: "SAT Core",
    meaningZh: "簡潔的；簡明的",
    examples: {
      level1: "His answer was concise.",
      level2: "Try to keep your summary concise and clear.",
      level3: "Strong writing is often concise because every sentence has a purpose."
    },
    quizSentence: "Your response should be clear and __________.",
    naturalSentence: "A concise explanation is easier for readers to understand."
  },
  {
    word: "collaborate",
    ipa: "/kəˈlæbəreɪt/",
    partOfSpeech: "verb",
    category: "Communication",
    meaningZh: "合作；協作",
    examples: {
      level1: "We collaborated on the project.",
      level2: "Students collaborated to finish the presentation.",
      level3: "Teams collaborate more effectively when everyone understands the goal."
    },
    quizSentence: "The two groups decided to __________ on the event.",
    naturalSentence: "We need to collaborate closely if we want the project to succeed."
  },
  {
    word: "distribute",
    ipa: "/dɪˈstrɪbjuːt/",
    partOfSpeech: "verb",
    category: "Communication",
    meaningZh: "分發；分配；分布",
    examples: {
      level1: "They distributed the papers.",
      level2: "The teacher distributed the worksheets before class.",
      level3: "Resources should be distributed fairly across all departments."
    },
    quizSentence: "Please __________ the handouts to everyone in the room.",
    naturalSentence: "The school will distribute the materials tomorrow morning."
  },
  {
    word: "foundation",
    ipa: "/faʊnˈdeɪʃən/",
    partOfSpeech: "noun",
    category: "Academic",
    meaningZh: "基礎；根基",
    examples: {
      level1: "Math is the foundation.",
      level2: "Reading skills form the foundation of academic success.",
      level3: "A strong vocabulary foundation supports better writing and comprehension."
    },
    quizSentence: "Good habits are the __________ of long-term success.",
    naturalSentence: "Grammar is an important foundation for clear communication."
  },
  {
    word: "illustrate",
    ipa: "/ˈɪləstreɪt/",
    partOfSpeech: "verb",
    category: "Academic",
    meaningZh: "說明；闡明；舉例說明",
    examples: {
      level1: "This chart illustrates the idea.",
      level2: "The graph illustrates changes over time.",
      level3: "Writers often use examples to illustrate abstract concepts."
    },
    quizSentence: "Use one example to __________ your main point.",
    naturalSentence: "The diagram illustrates how the system works."
  },
  {
    word: "maintain",
    ipa: "/meɪnˈteɪn/",
    partOfSpeech: "verb",
    category: "Daily Use",
    meaningZh: "維持；保持",
    examples: {
      level1: "We maintain the garden.",
      level2: "She maintained a calm attitude during the test.",
      level3: "It is difficult to maintain focus when there are too many distractions."
    },
    quizSentence: "It takes effort to __________ a healthy routine.",
    naturalSentence: "You should maintain clear notes throughout the semester."
  },
  {
    word: "notion",
    ipa: "/ˈnoʊʃən/",
    partOfSpeech: "noun",
    category: "Thinking / Logic",
    meaningZh: "概念；想法；觀念",
    examples: {
      level1: "That notion is interesting.",
      level2: "She rejected the notion that failure is permanent.",
      level3: "The essay challenges the notion that technology always improves life."
    },
    quizSentence: "He disagreed with the __________ that success comes easily.",
    naturalSentence: "The notion sounded simple, but it had deeper meaning."
  },
  {
    word: "perceive",
    ipa: "/pərˈsiːv/",
    partOfSpeech: "verb",
    category: "Thinking / Logic",
    meaningZh: "感知；理解；看待",
    examples: {
      level1: "We perceive color with our eyes.",
      level2: "People may perceive the same event differently.",
      level3: "Students often perceive difficult tasks as impossible before they begin."
    },
    quizSentence: "Different readers may __________ the message in different ways.",
    naturalSentence: "How others perceive your tone can affect communication."
  },
  {
    word: "regulate",
    ipa: "/ˈreɡjəleɪt/",
    partOfSpeech: "verb",
    category: "Academic",
    meaningZh: "管理；調節；規範",
    examples: {
      level1: "Laws regulate traffic.",
      level2: "The school regulates use of the lab after class.",
      level3: "Governments regulate industries to protect public safety and fair competition."
    },
    quizSentence: "These rules help __________ how the system is used.",
    naturalSentence: "The body can regulate temperature in several ways."
  },
  {
    word: "significant",
    ipa: "/sɪɡˈnɪfɪkənt/",
    partOfSpeech: "adj.",
    category: "Academic",
    meaningZh: "重要的；顯著的",
    examples: {
      level1: "The change was significant.",
      level2: "There was a significant increase in attendance.",
      level3: "The study found a significant difference between the two groups."
    },
    quizSentence: "The new policy had a __________ effect on student behavior.",
    naturalSentence: "That decision was significant because it changed the whole plan."
  },
  {
    word: "transform",
    ipa: "/trænsˈfɔːrm/",
    partOfSpeech: "verb",
    category: "Daily Use",
    meaningZh: "改變；轉化",
    examples: {
      level1: "The rain transformed the field.",
      level2: "Practice can transform a weak skill into a strength.",
      level3: "Technology has transformed how students access information."
    },
    quizSentence: "Regular effort can __________ your performance over time.",
    naturalSentence: "A simple idea can transform into a powerful project."
  },
  {
    word: "valid",
    ipa: "/ˈvælɪd/",
    partOfSpeech: "adj.",
    category: "SAT Core",
    meaningZh: "有效的；合理的",
    examples: {
      level1: "Your ticket is valid.",
      level2: "That is a valid reason to ask for help.",
      level3: "A claim is only valid if it is supported by reliable evidence."
    },
    quizSentence: "You need a __________ explanation, not just a guess.",
    naturalSentence: "Her concern was valid and deserved attention."
  },
  {
    word: "accurate",
    ipa: "/ˈækjərət/",
    partOfSpeech: "adj.",
    category: "Communication",
    meaningZh: "準確的",
    examples: {
      level1: "The answer is accurate.",
      level2: "Please give accurate information on the form.",
      level3: "Accurate reporting is essential when people rely on the data."
    },
    quizSentence: "The report must be __________ and free of errors.",
    naturalSentence: "An accurate summary is more useful than a flashy one."
  },
  {
    word: "brief",
    ipa: "/briːf/",
    partOfSpeech: "adj.",
    category: "Communication",
    meaningZh: "簡短的",
    examples: {
      level1: "The meeting was brief.",
      level2: "Please write a brief introduction.",
      level3: "A brief but clear explanation can be more effective than a long one."
    },
    quizSentence: "Keep your answer __________ but clear.",
    naturalSentence: "He gave a brief response and moved to the next point."
  },
  {
    word: "complex",
    ipa: "/kəmˈpleks/",
    partOfSpeech: "adj.",
    category: "Academic",
    meaningZh: "複雜的",
    examples: {
      level1: "The puzzle is complex.",
      level2: "Climate change is a complex issue.",
      level3: "Some social problems are too complex for a single simple solution."
    },
    quizSentence: "This problem is more __________ than it first appears.",
    naturalSentence: "The system looks simple, but it is actually quite complex."
  },
  {
    word: "consistent",
    ipa: "/kənˈsɪstənt/",
    partOfSpeech: "adj.",
    category: "Academic",
    meaningZh: "一致的；持續穩定的",
    examples: {
      level1: "Her effort is consistent.",
      level2: "Consistent practice improved his writing.",
      level3: "Reliable results require consistent methods and careful measurement."
    },
    quizSentence: "You need __________ practice if you want steady improvement.",
    naturalSentence: "A consistent routine is often more powerful than sudden effort."
  },
  {
    word: "distinct",
    ipa: "/dɪˈstɪŋkt/",
    partOfSpeech: "adj.",
    category: "SAT Core",
    meaningZh: "明顯不同的；清楚的",
    examples: {
      level1: "The two sounds are distinct.",
      level2: "The essay has three distinct sections.",
      level3: "Each department has a distinct role within the larger organization."
    },
    quizSentence: "The two ideas are related but still __________.",
    naturalSentence: "Their voices are distinct, so I can tell them apart easily."
  },
  {
    word: "emerge",
    ipa: "/ɪˈmɜːrdʒ/",
    partOfSpeech: "verb",
    category: "Daily Use",
    meaningZh: "出現；浮現",
    examples: {
      level1: "The sun emerged.",
      level2: "New problems began to emerge after lunch.",
      level3: "Patterns often emerge only after researchers study the data carefully."
    },
    quizSentence: "Several new ideas began to __________ during the discussion.",
    naturalSentence: "A clear theme started to emerge from their answers."
  },
  {
    word: "flexible",
    ipa: "/ˈfleksəbəl/",
    partOfSpeech: "adj.",
    category: "Daily Use",
    meaningZh: "靈活的；可變通的",
    examples: {
      level1: "Our schedule is flexible.",
      level2: "We need a flexible plan for the trip.",
      level3: "Flexible thinking helps people adjust when conditions suddenly change."
    },
    quizSentence: "A __________ schedule can reduce stress when plans change.",
    naturalSentence: "Try to stay flexible when things do not go as expected."
  },
  {
    word: "identify",
    ipa: "/aɪˈdentɪfaɪ/",
    partOfSpeech: "verb",
    category: "Academic",
    meaningZh: "辨認；找出；識別",
    examples: {
      level1: "Can you identify the animal?",
      level2: "The student identified the main idea quickly.",
      level3: "Researchers must identify the most important variables before testing a theory."
    },
    quizSentence: "Please __________ the main problem before offering a solution.",
    naturalSentence: "We need to identify the cause before we can fix it."
  },
  {
    word: "method",
    ipa: "/ˈmeθəd/",
    partOfSpeech: "noun",
    category: "Academic",
    meaningZh: "方法",
    examples: {
      level1: "This method works.",
      level2: "She tried a new method for note-taking.",
      level3: "The report explains the method used to collect the data."
    },
    quizSentence: "This study uses a different __________ from the previous one.",
    naturalSentence: "A simple method is often easier to repeat consistently."
  },
  {
    word: "objective",
    ipa: "/əbˈdʒektɪv/",
    partOfSpeech: "noun",
    category: "Academic",
    meaningZh: "目標；目的",
    examples: {
      level1: "Our objective is clear.",
      level2: "The main objective of the lesson is reading comprehension.",
      level3: "A good project begins with a clear objective and a realistic plan."
    },
    quizSentence: "The first __________ of the course is to build stronger vocabulary.",
    naturalSentence: "Our objective is to improve step by step, not all at once."
  },
  {
    word: "respond",
    ipa: "/rɪˈspɑːnd/",
    partOfSpeech: "verb",
    category: "Daily Use",
    meaningZh: "回應；作答",
    examples: {
      level1: "Please respond quickly.",
      level2: "She responded politely to the email.",
      level3: "Students should respond to criticism by improving their work, not avoiding it."
    },
    quizSentence: "Please __________ to the message before noon.",
    naturalSentence: "He responded calmly even under pressure."
  }
];

// =========================
// 2. Storage keys
// =========================
const STORAGE_KEY = "vocaflow-v06-state";
const LEGACY_KEY_V05 = "vocaflow-v05-state";
const ONBOARDING_KEY = "vocaflow-v06-onboarding-dismissed";

// =========================
// 3. 頁面用狀態
// =========================
let currentWordIndex = 0;
let sentenceWordIndex = 0;
let messageTimer = null;
let availableVoices = [];
let learnSearchTerm = "";
let learnCategoryFilter = "All";

let state = loadState();

// =========================
// 4. 抓 DOM
// =========================
const views = document.querySelectorAll(".view");
const navButtons = document.querySelectorAll(".nav-btn");

const globalMessage = document.getElementById("globalMessage");
const importProgressInput = document.getElementById("importProgressInput");

const onboardingModal = document.getElementById("onboardingModal");
const onboardingStartBtn = document.getElementById("onboardingStartBtn");
const onboardingCloseBtn = document.getElementById("onboardingCloseBtn");

const homeProgressBlock = document.getElementById("homeProgressBlock");
const homeStatsGrid = document.getElementById("homeStatsGrid");
const homeTaskGrid = document.getElementById("homeTaskGrid");
const homeReviewBlock = document.getElementById("homeReviewBlock");
const homeInfoGrid = document.getElementById("homeInfoGrid");
const homeToolsBlock = document.getElementById("homeToolsBlock");

const learnSearchInput = document.getElementById("learnSearchInput");
const categoryFilterBar = document.getElementById("categoryFilterBar");
const learnResultsMeta = document.getElementById("learnResultsMeta");
const learnEmptyState = document.getElementById("learnEmptyState");
const wordList = document.getElementById("wordList");

const reviewCard = document.getElementById("reviewCard");
const wordDetailCard = document.getElementById("wordDetailCard");
const quizCard = document.getElementById("quizCard");
const sentenceCard = document.getElementById("sentenceCard");
const statsCard = document.getElementById("statsCard");

const startLearningBtn = document.getElementById("startLearningBtn");
const goReviewBtn = document.getElementById("goReviewBtn");
const goQuizBtn = document.getElementById("goQuizBtn");
const goSentenceBtn = document.getElementById("goSentenceBtn");

// =========================
// 5. 初始化
// =========================
setupSpeechVoices();
setupNav();
setupHomeButtons();
setupLearnControls();
setupProgressTools();
setupOnboarding();
renderAll();
showView("home");

// =========================
// 6. 基本工具
// =========================
function getTodayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getUniqueCategories() {
  return [...new Set(words.map(function (item) {
    return item.category;
  }))];
}

function getCategoryCounts() {
  const counts = {};
  words.forEach(function (item) {
    if (!counts[item.category]) {
      counts[item.category] = 0;
    }
    counts[item.category] += 1;
  });
  return counts;
}

function createDefaultWordProgress() {
  const map = {};

  words.forEach(function (item) {
    map[item.word] = {
      viewed: false,
      quizAttempts: 0,
      quizWrongCount: 0,
      quizCorrectCount: 0,
      sentenceUsedCount: 0,
      reviewLevel: "new",
      reviewPriority: 0,
      reviewedCount: 0
    };
  });

  return map;
}

function createDefaultState() {
  return {
    date: getTodayString(),
    learnedWords: [],
    quizCompleted: 0,
    sentenceCount: 0,
    quizIndex: 0,
    quizResults: [],
    pronunciationClicks: 0,
    reviewStats: {
      reviewedCount: 0
    },
    wordProgress: createDefaultWordProgress()
  };
}

function normalizeState(raw) {
  const base = createDefaultState();

  base.date = raw.date || getTodayString();
  base.learnedWords = Array.isArray(raw.learnedWords) ? raw.learnedWords : [];
  base.quizCompleted = typeof raw.quizCompleted === "number" ? raw.quizCompleted : 0;
  base.sentenceCount = typeof raw.sentenceCount === "number" ? raw.sentenceCount : 0;
  base.quizIndex = typeof raw.quizIndex === "number" ? raw.quizIndex : 0;
  base.quizResults = Array.isArray(raw.quizResults) ? raw.quizResults : [];
  base.pronunciationClicks = typeof raw.pronunciationClicks === "number" ? raw.pronunciationClicks : 0;

  base.reviewStats = raw.reviewStats && typeof raw.reviewStats === "object"
    ? {
        reviewedCount:
          typeof raw.reviewStats.reviewedCount === "number"
            ? raw.reviewStats.reviewedCount
            : 0
      }
    : { reviewedCount: 0 };

  if (raw.wordProgress && typeof raw.wordProgress === "object") {
    words.forEach(function (item) {
      const oldEntry = raw.wordProgress[item.word] || {};
      base.wordProgress[item.word] = {
        viewed: Boolean(oldEntry.viewed),
        quizAttempts: typeof oldEntry.quizAttempts === "number" ? oldEntry.quizAttempts : 0,
        quizWrongCount: typeof oldEntry.quizWrongCount === "number" ? oldEntry.quizWrongCount : 0,
        quizCorrectCount: typeof oldEntry.quizCorrectCount === "number" ? oldEntry.quizCorrectCount : 0,
        sentenceUsedCount: typeof oldEntry.sentenceUsedCount === "number" ? oldEntry.sentenceUsedCount : 0,
        reviewLevel: oldEntry.reviewLevel || "new",
        reviewPriority: typeof oldEntry.reviewPriority === "number" ? oldEntry.reviewPriority : 0,
        reviewedCount: typeof oldEntry.reviewedCount === "number" ? oldEntry.reviewedCount : 0
      };
    });
  }

  return base;
}

function migrateFromV05(legacy) {
  const newState = createDefaultState();

  newState.date = legacy.date || getTodayString();
  newState.learnedWords = Array.isArray(legacy.learnedWords) ? legacy.learnedWords : [];
  newState.quizCompleted = typeof legacy.quizCompleted === "number" ? legacy.quizCompleted : 0;
  newState.sentenceCount = typeof legacy.sentenceCount === "number" ? legacy.sentenceCount : 0;
  newState.quizIndex = typeof legacy.quizIndex === "number" ? legacy.quizIndex : 0;
  newState.quizResults = Array.isArray(legacy.quizResults) ? legacy.quizResults : [];
  newState.pronunciationClicks = typeof legacy.pronunciationClicks === "number" ? legacy.pronunciationClicks : 0;

  if (legacy.reviewStats && typeof legacy.reviewStats === "object") {
    newState.reviewStats.reviewedCount =
      typeof legacy.reviewStats.reviewedCount === "number"
        ? legacy.reviewStats.reviewedCount
        : 0;
  }

  if (legacy.wordProgress && typeof legacy.wordProgress === "object") {
    words.forEach(function (item) {
      const oldEntry = legacy.wordProgress[item.word];
      if (!oldEntry) return;

      newState.wordProgress[item.word] = {
        viewed: Boolean(oldEntry.viewed),
        quizAttempts: typeof oldEntry.quizAttempts === "number" ? oldEntry.quizAttempts : 0,
        quizWrongCount: typeof oldEntry.quizWrongCount === "number" ? oldEntry.quizWrongCount : 0,
        quizCorrectCount: typeof oldEntry.quizCorrectCount === "number" ? oldEntry.quizCorrectCount : 0,
        sentenceUsedCount: typeof oldEntry.sentenceUsedCount === "number" ? oldEntry.sentenceUsedCount : 0,
        reviewLevel: oldEntry.reviewLevel || "new",
        reviewPriority: typeof oldEntry.reviewPriority === "number" ? oldEntry.reviewPriority : 0,
        reviewedCount: typeof oldEntry.reviewedCount === "number" ? oldEntry.reviewedCount : 0
      };
    });
  }

  return newState;
}

function loadState() {
  const savedV06 = localStorage.getItem(STORAGE_KEY);

  if (savedV06) {
    try {
      const parsed = JSON.parse(savedV06);

      if (parsed.date !== getTodayString()) {
        return createDefaultState();
      }

      return normalizeState(parsed);
    } catch (error) {
      return createDefaultState();
    }
  }

  const savedV05 = localStorage.getItem(LEGACY_KEY_V05);
  if (savedV05) {
    try {
      const parsedLegacy = JSON.parse(savedV05);

      if (parsedLegacy.date !== getTodayString()) {
        return createDefaultState();
      }

      const migrated = migrateFromV05(parsedLegacy);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    } catch (error) {
      return createDefaultState();
    }
  }

  return createDefaultState();
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getWordEntry(wordText) {
  return state.wordProgress[wordText];
}

function markWordLearned(wordText) {
  if (!state.learnedWords.includes(wordText)) {
    state.learnedWords.push(wordText);
  }

  const entry = getWordEntry(wordText);
  if (!entry) return;

  entry.viewed = true;

  if (entry.reviewLevel === "new") {
    entry.reviewLevel = "learning";
  }

  entry.reviewPriority = Math.max(entry.reviewPriority, 1);
  saveState();
}

function recordSentencePractice(wordText) {
  const entry = getWordEntry(wordText);
  if (!entry) return;

  entry.sentenceUsedCount += 1;

  if (entry.reviewLevel === "new") {
    entry.reviewLevel = "learning";
  }

  entry.reviewPriority = Math.max(entry.reviewPriority, 1);
  saveState();
}

function recordQuizAttempt(wordText, isCorrect) {
  const entry = getWordEntry(wordText);
  if (!entry) return;

  entry.quizAttempts += 1;

  if (isCorrect) {
    entry.quizCorrectCount += 1;

    if (entry.reviewLevel === "new" && (entry.viewed || entry.sentenceUsedCount > 0)) {
      entry.reviewLevel = "review";
    }
  } else {
    entry.quizWrongCount += 1;
    entry.reviewLevel = "learning";
    entry.reviewPriority += 2;
  }

  saveState();
}

function handleReviewAction(wordText, action) {
  const entry = getWordEntry(wordText);
  if (!entry) return;

  entry.reviewedCount += 1;
  state.reviewStats.reviewedCount += 1;

  if (action === "again") {
    entry.reviewPriority = Math.min(entry.reviewPriority + 3, 9);
    entry.reviewLevel = "learning";
  }

  if (action === "hard") {
    entry.reviewPriority = Math.max(entry.reviewPriority + 1, 2);
    entry.reviewLevel = entry.reviewLevel === "new" ? "learning" : "review";
  }

  if (action === "easy") {
    entry.reviewPriority = Math.max(entry.reviewPriority - 2, 0);

    if (entry.reviewPriority === 0) {
      entry.reviewLevel = "mastered";
    } else {
      entry.reviewLevel = "review";
    }
  }

  saveState();
}

function getQuizScore() {
  return state.quizResults.filter(function (item) {
    return item && item.isCorrect;
  }).length;
}

function getTotalTaskUnits() {
  return words.length * 4;
}

function getCompletedTaskUnits() {
  const learned = state.learnedWords.length;
  const quiz = Math.min(state.quizCompleted, words.length);
  const sentence = Math.min(state.sentenceCount, words.length);
  const reviewed = Math.min(state.reviewStats.reviewedCount, words.length);

  return learned + quiz + sentence + reviewed;
}

function getProgressPercent() {
  const total = getTotalTaskUnits();
  const done = getCompletedTaskUnits();
  return Math.round((done / total) * 100);
}

function getReviewTagClass(priority) {
  if (priority >= 4) return "review-high";
  if (priority >= 2) return "review-medium";
  return "review-low";
}

function getReviewLevelText(level) {
  if (level === "new") return "New";
  if (level === "learning") return "Learning";
  if (level === "review") return "Review";
  if (level === "mastered") return "Mastered";
  return "New";
}

function getReviewCandidates() {
  return words
    .filter(function (item) {
      const entry = getWordEntry(item.word);
      if (!entry) return false;

      const hasExposure =
        entry.viewed ||
        entry.quizAttempts > 0 ||
        entry.sentenceUsedCount > 0 ||
        entry.reviewedCount > 0;

      if (!hasExposure) return false;

      return entry.reviewPriority > 0;
    })
    .sort(function (a, b) {
      const entryA = getWordEntry(a.word);
      const entryB = getWordEntry(b.word);

      if (entryB.reviewPriority !== entryA.reviewPriority) {
        return entryB.reviewPriority - entryA.reviewPriority;
      }

      if (entryB.quizWrongCount !== entryA.quizWrongCount) {
        return entryB.quizWrongCount - entryA.quizWrongCount;
      }

      if (entryA.reviewedCount !== entryB.reviewedCount) {
        return entryA.reviewedCount - entryB.reviewedCount;
      }

      return a.word.localeCompare(b.word);
    });
}

function getHardestWords(limit) {
  return words
    .filter(function (item) {
      const entry = getWordEntry(item.word);
      return entry.reviewPriority > 0 || entry.quizWrongCount > 0;
    })
    .sort(function (a, b) {
      const entryA = getWordEntry(a.word);
      const entryB = getWordEntry(b.word);

      if (entryB.quizWrongCount !== entryA.quizWrongCount) {
        return entryB.quizWrongCount - entryA.quizWrongCount;
      }

      if (entryB.reviewPriority !== entryA.reviewPriority) {
        return entryB.reviewPriority - entryA.reviewPriority;
      }

      return a.word.localeCompare(b.word);
    })
    .slice(0, limit);
}

function getReviewSummaryCounts() {
  let learning = 0;
  let review = 0;
  let mastered = 0;

  words.forEach(function (item) {
    const entry = getWordEntry(item.word);

    if (entry.reviewLevel === "learning") learning += 1;
    if (entry.reviewLevel === "review") review += 1;
    if (entry.reviewLevel === "mastered") mastered += 1;
  });

  return {
    learning: learning,
    review: review,
    mastered: mastered
  };
}

function escapeForAttribute(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// =========================
// 7. 發音功能
// =========================
function isSpeechSupported() {
  return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

function setupSpeechVoices() {
  if (!isSpeechSupported()) return;

  loadVoices();

  if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
}

function loadVoices() {
  if (!isSpeechSupported()) return;
  availableVoices = window.speechSynthesis.getVoices();
}

function getPreferredVoice() {
  if (!isSpeechSupported()) return null;

  loadVoices();

  if (!availableVoices.length) return null;

  const exactUS = availableVoices.find(function (voice) {
    return voice.lang === "en-US";
  });

  if (exactUS) return exactUS;

  const anyEnglish = availableVoices.find(function (voice) {
    return voice.lang && voice.lang.toLowerCase().startsWith("en");
  });

  if (anyEnglish) return anyEnglish;

  return null;
}

function setGlobalMessage(text, type) {
  globalMessage.innerHTML = `
    <div class="message-box ${type}">
      ${text}
    </div>
  `;

  if (messageTimer) {
    clearTimeout(messageTimer);
  }

  messageTimer = setTimeout(function () {
    globalMessage.innerHTML = "";
  }, 3400);
}

function speakText(text, label) {
  if (!isSpeechSupported()) {
    setGlobalMessage("Pronunciation is not supported in this browser.", "warning");
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  const preferredVoice = getPreferredVoice();

  utterance.lang = "en-US";
  utterance.rate = 0.95;
  utterance.pitch = 1;

  if (preferredVoice) {
    utterance.voice = preferredVoice;
    utterance.lang = preferredVoice.lang;
  }

  utterance.onerror = function () {
    setGlobalMessage("Pronunciation could not be played in this browser.", "warning");
  };

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);

  state.pronunciationClicks += 1;
  saveState();

  renderHome();
  renderStats();

  setGlobalMessage(`Playing pronunciation: ${label}`, "info");
}

// =========================
// 8. Learn 搜尋 / 篩選
// =========================
function setupLearnControls() {
  learnSearchInput.addEventListener("input", function () {
    learnSearchTerm = learnSearchInput.value.trim();
    renderLearn();
  });
}

function renderCategoryFilterBar() {
  const categories = ["All"].concat(getUniqueCategories());

  categoryFilterBar.innerHTML = categories
    .map(function (category) {
      return `
        <button
          class="filter-btn ${learnCategoryFilter === category ? "active" : ""}"
          data-category="${escapeForAttribute(category)}"
        >
          ${category}
        </button>
      `;
    })
    .join("");

  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      learnCategoryFilter = button.dataset.category;
      renderLearn();
    });
  });
}

function getFilteredWords() {
  const term = learnSearchTerm.toLowerCase();

  return words.filter(function (item) {
    const matchesCategory =
      learnCategoryFilter === "All" || item.category === learnCategoryFilter;

    const searchText = [
      item.word,
      item.meaningZh,
      item.category
    ].join(" ").toLowerCase();

    const matchesSearch = term === "" || searchText.includes(term);

    return matchesCategory && matchesSearch;
  });
}

// =========================
// 9. onboarding / import-export / reset
// =========================
function setupOnboarding() {
  onboardingStartBtn.addEventListener("click", function () {
    dismissOnboarding();
    showView("learn");
  });

  onboardingCloseBtn.addEventListener("click", function () {
    dismissOnboarding();
  });

  if (!isOnboardingDismissed()) {
    onboardingModal.classList.add("show");
  }
}

function isOnboardingDismissed() {
  return localStorage.getItem(ONBOARDING_KEY) === "true";
}

function dismissOnboarding() {
  localStorage.setItem(ONBOARDING_KEY, "true");
  onboardingModal.classList.remove("show");
}

function showOnboarding() {
  onboardingModal.classList.add("show");
}

function setupProgressTools() {
  importProgressInput.addEventListener("change", function (event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (loadEvent) {
      try {
        const text = loadEvent.target.result;
        const parsed = JSON.parse(text);

        const rawProgress = parsed.progress ? parsed.progress : parsed;

        if (!rawProgress || typeof rawProgress !== "object" || !rawProgress.wordProgress) {
          throw new Error("Invalid progress file");
        }

        const importedState = normalizeState(rawProgress);
        importedState.date = getTodayString();

        state = importedState;
        saveState();
        renderAll();
        showView("home");
        setGlobalMessage("Progress imported successfully.", "success");
      } catch (error) {
        setGlobalMessage("Import failed. Please choose a valid VocaFlow progress JSON file.", "warning");
      } finally {
        importProgressInput.value = "";
      }
    };

    reader.onerror = function () {
      setGlobalMessage("Could not read the selected file.", "warning");
      importProgressInput.value = "";
    };

    reader.readAsText(file);
  });
}

function resetTodayProgress() {
  const confirmed = window.confirm(
    "Are you sure you want to reset today's progress? This will clear your current learning data in this browser."
  );

  if (!confirmed) {
    return;
  }

  state = createDefaultState();
  saveState();

  learnSearchTerm = "";
  learnCategoryFilter = "All";

  renderAll();
  showView("home");
  setGlobalMessage("Today's progress has been reset.", "success");
}

function exportProgress() {
  const payload = {
    app: "VocaFlow",
    version: "0.6",
    exportedAt: new Date().toISOString(),
    progress: state
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `vocaflow-progress-${getTodayString()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  setGlobalMessage("Progress exported as JSON.", "success");
}

function triggerImport() {
  importProgressInput.click();
}

// =========================
// 10. 導覽
// =========================
function setupNav() {
  navButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const viewId = button.dataset.view;
      showView(viewId);
    });
  });
}

function setupHomeButtons() {
  startLearningBtn.addEventListener("click", function () {
    showView("learn");
  });

  goReviewBtn.addEventListener("click", function () {
    showView("review");
  });

  goQuizBtn.addEventListener("click", function () {
    showView("quiz");
  });

  goSentenceBtn.addEventListener("click", function () {
    showView("sentence");
  });
}

function showView(viewId) {
  views.forEach(function (view) {
    view.classList.remove("active");
  });

  const activeView = document.getElementById(viewId);
  if (activeView) {
    activeView.classList.add("active");
  }

  const navTarget = viewId === "word-detail" ? "learn" : viewId;

  navButtons.forEach(function (button) {
    button.classList.remove("active");

    if (button.dataset.view === navTarget) {
      button.classList.add("active");
    }
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================
// 11. Render 全部
// =========================
function renderAll() {
  renderHome();
  renderLearn();
  renderReview();
  renderWordDetail();
  renderQuiz();
  renderSentence();
  renderStats();
}

// =========================
// 12. Home
// =========================
function renderHome() {
  const learnedCount = state.learnedWords.length;
  const reviewCandidates = getReviewCandidates();
  const hardestWords = getHardestWords(3);
  const progressPercent = getProgressPercent();
  const categories = getUniqueCategories();
  const speechSupported = isSpeechSupported();

  homeProgressBlock.innerHTML = `
    <div class="progress-box">
      <div class="progress-top">
        <div class="progress-title">Overall progress</div>
        <div class="progress-count">${getCompletedTaskUnits()} / ${getTotalTaskUnits()}</div>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${progressPercent}%"></div>
      </div>
      <p class="progress-note">${progressPercent}% completed today.</p>
    </div>

    <div class="progress-box">
      <div class="progress-title">Pronunciation support</div>
      <p class="progress-note">
        ${speechSupported
          ? "Built-in browser pronunciation is available."
          : "Pronunciation is not supported in this browser."}
      </p>
    </div>
  `;

  homeStatsGrid.innerHTML = `
    <div class="stat-card">
      <h4>Total words</h4>
      <div class="stat-value">${words.length}</div>
      <p>VocaFlow v0.6 includes a 50-word bank.</p>
    </div>

    <div class="stat-card">
      <h4>Categories</h4>
      <div class="stat-value">${categories.length}</div>
      <p>${categories.join(", ")}</p>
    </div>

    <div class="stat-card">
      <h4>Search + Filter</h4>
      <div class="stat-value">Yes</div>
      <p>You can search by English, 中文意思, or category.</p>
    </div>

    <div class="stat-card">
      <h4>Words viewed</h4>
      <div class="stat-value">${learnedCount}</div>
      <p>Out of ${words.length} target words today.</p>
    </div>
  `;

  if (reviewCandidates.length === 0) {
    homeReviewBlock.innerHTML = `
      <div class="empty-card">
        <h4>No review words yet</h4>
        <p>Go learn some words first. Viewed words, quiz mistakes, and sentence practice will appear here.</p>
        <div class="button-row">
          <button id="homeGoLearnBtn" class="btn btn-primary">去 Learn 頁</button>
        </div>
      </div>
    `;

    document.getElementById("homeGoLearnBtn").addEventListener("click", function () {
      showView("learn");
    });
  } else {
    const hardestHtml =
      hardestWords.length === 0
        ? `<p class="empty-text">No difficult words yet.</p>`
        : `
          <ul class="word-list-inline">
            ${hardestWords
              .map(function (item) {
                const entry = getWordEntry(item.word);
                return `<li>${item.word} — priority ${entry.reviewPriority}, wrong ${entry.quizWrongCount}</li>`;
              })
              .join("")}
          </ul>
        `;

    homeReviewBlock.innerHTML = `
      <div class="review-summary-grid">
        <div class="review-summary-card">
          <h4>Words due for review</h4>
          <div class="stat-value">${reviewCandidates.length}</div>
          <p>These words need attention right now.</p>
        </div>

        <div class="review-summary-card">
          <h4>Most urgent words</h4>
          ${hardestHtml}
        </div>

        <div class="review-summary-card">
          <h4>Next step</h4>
          <p>Review the highest-priority word first, then choose Again / Hard / Easy.</p>
          <div class="button-row">
            <button id="homeGoReviewBtn" class="btn btn-primary">開始複習</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("homeGoReviewBtn").addEventListener("click", function () {
      renderReview();
      showView("review");
    });
  }

  homeInfoGrid.innerHTML = `
    <div class="info-panel">
      <h4>What is VocaFlow</h4>
      <p>
        VocaFlow is a simple vocabulary learning tool that combines word study, pronunciation,
        quiz practice, sentence practice, and review.
      </p>
    </div>

    <div class="info-panel">
      <h4>How to Use</h4>
      <p>
        Start with Learn, then do Quiz, write a sentence in Sentence Builder, and finally go to Review.
      </p>
    </div>

    <div class="info-panel">
      <h4>Data Notice</h4>
      <p>
        Your learning progress is stored in this browser only. It does not automatically sync to other devices.
      </p>
    </div>
  `;

  homeToolsBlock.innerHTML = `
    <div class="tools-card">
      <h4>Progress tools</h4>
      <p>
        You can export your current progress as a JSON backup, import a previous backup,
        reset today's learning data, or reopen the welcome guide.
      </p>

      <div class="button-row">
        <button id="exportProgressBtn" class="btn btn-secondary">Export Progress</button>
        <button id="importProgressBtn" class="btn btn-secondary">Import Progress</button>
        <button id="resetProgressBtn" class="btn btn-danger-soft">Reset Today’s Progress</button>
        <button id="showGuideBtn" class="btn btn-secondary">Show Welcome Guide</button>
      </div>
    </div>
  `;

  document.getElementById("exportProgressBtn").addEventListener("click", exportProgress);
  document.getElementById("importProgressBtn").addEventListener("click", triggerImport);
  document.getElementById("resetProgressBtn").addEventListener("click", resetTodayProgress);
  document.getElementById("showGuideBtn").addEventListener("click", showOnboarding);

  homeTaskGrid.innerHTML = `
    <div class="task-card">
      <div class="task-icon">📘</div>
      <h4>Learn the words</h4>
      <p>Open each card and read its meaning, IPA, category, and example sentences.</p>
    </div>

    <div class="task-card">
      <div class="task-icon">🔎</div>
      <h4>Search and filter</h4>
      <p>Find words fast by English, 中文意思, or category in the Learn page.</p>
    </div>

    <div class="task-card">
      <div class="task-icon">🔊</div>
      <h4>Practice pronunciation</h4>
      <p>Play pronunciation for words and example sentences using your browser’s voice.</p>
    </div>

    <div class="task-card">
      <div class="task-icon">🧠</div>
      <h4>Review weak words</h4>
      <p>Use Again / Hard / Easy to keep the review system simple and useful.</p>
    </div>
  `;
}

// =========================
// 13. Learn
// =========================
function renderLearn() {
  wordList.innerHTML = "";
  learnEmptyState.innerHTML = "";

  learnSearchInput.value = learnSearchTerm;
  renderCategoryFilterBar();

  const filteredWords = getFilteredWords();

  const metaParts = [];
  metaParts.push(`Showing ${filteredWords.length} of ${words.length} words`);

  if (learnCategoryFilter !== "All") {
    metaParts.push(`Category: ${learnCategoryFilter}`);
  }

  if (learnSearchTerm !== "") {
    metaParts.push(`Search: "${learnSearchTerm}"`);
  }

  learnResultsMeta.textContent = metaParts.join(" • ");

  if (filteredWords.length === 0) {
    learnEmptyState.innerHTML = `
      <div class="empty-card">
        <h4>No matching words found.</h4>
        <p>Try another keyword or change the category filter.</p>
      </div>
    `;
    return;
  }

  filteredWords.forEach(function (item) {
    const realIndex = words.findIndex(function (wordItem) {
      return wordItem.word === item.word;
    });

    const entry = getWordEntry(item.word);
    const viewed = entry.viewed;
    const reviewTagClass = getReviewTagClass(entry.reviewPriority);

    const card = document.createElement("div");
    card.className = "word-card";

    card.innerHTML = `
      <div class="word-top">
        <div>
          <h3 class="word-title">${item.word}</h3>
          <p class="word-meaning">${item.meaningZh}</p>
        </div>
        <span class="tag ${viewed ? "viewed" : "pending"}">
          ${viewed ? "已查看" : "未查看"}
        </span>
      </div>

      <div class="tag-row">
        <span class="tag">${item.partOfSpeech}</span>
        <span class="tag">${item.ipa}</span>
        <span class="tag category-tag">${item.category}</span>
      </div>

      <div class="tag-row">
        <span class="tag ${reviewTagClass}">Priority ${entry.reviewPriority}</span>
        <span class="tag">${getReviewLevelText(entry.reviewLevel)}</span>
      </div>

      <div class="button-row card-actions">
        <button class="btn btn-primary open-word-btn" data-index="${realIndex}">
          查看詳情
        </button>
        <button class="btn btn-pronounce pronounce-word-btn" data-word="${item.word}">
          🔊 發音
        </button>
      </div>
    `;

    wordList.appendChild(card);
  });

  const openButtons = document.querySelectorAll(".open-word-btn");
  openButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const index = Number(button.dataset.index);
      openWordDetail(index);
    });
  });

  const pronounceButtons = document.querySelectorAll(".pronounce-word-btn");
  pronounceButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const wordText = button.dataset.word;
      speakText(wordText, wordText);
    });
  });
}

function getFilteredWords() {
  const term = learnSearchTerm.toLowerCase();

  return words.filter(function (item) {
    const matchesCategory =
      learnCategoryFilter === "All" || item.category === learnCategoryFilter;

    const searchText = [
      item.word,
      item.meaningZh,
      item.category
    ].join(" ").toLowerCase();

    const matchesSearch = term === "" || searchText.includes(term);

    return matchesCategory && matchesSearch;
  });
}

function openWordDetail(index) {
  currentWordIndex = index;
  markWordLearned(words[index].word);

  renderHome();
  renderLearn();
  renderReview();
  renderWordDetail();
  renderStats();

  showView("word-detail");
}

// =========================
// 14. Review
// =========================
function renderReview() {
  const candidates = getReviewCandidates();

  if (candidates.length === 0) {
    reviewCard.innerHTML = `
      <div class="empty-card">
        <h4>No review words yet</h4>
        <p>Go learn some words first. Viewed words, quiz mistakes, and sentence practice will feed the review pool.</p>
        <div class="button-row">
          <button id="reviewGoLearnBtn" class="btn btn-primary">去 Learn 頁</button>
        </div>
      </div>
    `;

    document.getElementById("reviewGoLearnBtn").addEventListener("click", function () {
      showView("learn");
    });

    return;
  }

  const item = candidates[0];
  const entry = getWordEntry(item.word);
  const reviewTagClass = getReviewTagClass(entry.reviewPriority);

  reviewCard.innerHTML = `
    <div class="review-panel">
      <div class="review-top">
        <div>
          <span class="section-chip">Review Card</span>
          <h3 class="review-word">${item.word}</h3>
          <p class="review-sub">Review the word, hear it, then choose how difficult it feels.</p>
        </div>

        <div class="tag-row">
          <span class="tag category-tag">${item.category}</span>
          <span class="tag ${reviewTagClass}">Priority ${entry.reviewPriority}</span>
          <span class="tag">${getReviewLevelText(entry.reviewLevel)}</span>
          <span class="tag">Due ${candidates.length}</span>
        </div>
      </div>

      <div class="meta-grid">
        <div class="meta-card">
          <span class="meta-label">中文意思</span>
          <div>${item.meaningZh}</div>
        </div>

        <div class="meta-card">
          <span class="meta-label">Part of Speech</span>
          <div>${item.partOfSpeech}</div>
        </div>

        <div class="meta-card">
          <span class="meta-label">Reviewed Count</span>
          <div>${entry.reviewedCount}</div>
        </div>
      </div>

      <div class="button-row">
        <button id="reviewPlayWordBtn" class="btn btn-pronounce">🔊 播放單字</button>
        <button id="reviewPlayExampleBtn" class="btn btn-secondary">🔊 播放例句</button>
      </div>

      <div class="review-example-box">
        <span class="example-level">Example</span>
        <p>${item.examples.level1}</p>
      </div>

      <p class="review-actions-note">
        Again = raise priority a lot • Hard = raise a little • Easy = lower priority
      </p>

      <div class="button-row">
        <button id="reviewAgainBtn" class="btn btn-review-again">Again</button>
        <button id="reviewHardBtn" class="btn btn-review-hard">Hard</button>
        <button id="reviewEasyBtn" class="btn btn-review-easy">Easy</button>
      </div>
    </div>
  `;

  document.getElementById("reviewPlayWordBtn").addEventListener("click", function () {
    speakText(item.word, item.word);
  });

  document.getElementById("reviewPlayExampleBtn").addEventListener("click", function () {
    speakText(item.examples.level1, `${item.word} example`);
  });

  document.getElementById("reviewAgainBtn").addEventListener("click", function () {
    handleReviewAction(item.word, "again");
    renderAll();
  });

  document.getElementById("reviewHardBtn").addEventListener("click", function () {
    handleReviewAction(item.word, "hard");
    renderAll();
  });

  document.getElementById("reviewEasyBtn").addEventListener("click", function () {
    handleReviewAction(item.word, "easy");
    renderAll();
  });
}

// =========================
// 15. Word Detail
// =========================
function renderWordDetail() {
  const item = words[currentWordIndex];
  const entry = getWordEntry(item.word);
  const reviewTagClass = getReviewTagClass(entry.reviewPriority);

  wordDetailCard.innerHTML = `
    <div class="detail-card">
      <div class="detail-header">
        <div>
          <span class="section-chip">Target Word</span>
          <h3 class="detail-word">${item.word}</h3>
          <p class="detail-sub">Study the word, listen to it, and then read examples from simple to advanced.</p>
        </div>

        <div class="tag-row">
          <span class="tag viewed">Viewed</span>
          <span class="tag category-tag">${item.category}</span>
          <span class="tag ${reviewTagClass}">Priority ${entry.reviewPriority}</span>
        </div>
      </div>

      <div class="button-row">
        <button id="playWordBtn" class="btn btn-pronounce">🔊 Play Pronunciation</button>
        <button id="playNaturalSentenceBtn" class="btn btn-secondary">🔊 Play Natural Sentence</button>
      </div>

      <div class="meta-grid">
        <div class="meta-card">
          <span class="meta-label">IPA</span>
          <div>${item.ipa}</div>
        </div>
        <div class="meta-card">
          <span class="meta-label">Part of Speech</span>
          <div>${item.partOfSpeech}</div>
        </div>
        <div class="meta-card">
          <span class="meta-label">Category</span>
          <div>${item.category}</div>
        </div>
        <div class="meta-card">
          <span class="meta-label">中文意思</span>
          <div>${item.meaningZh}</div>
        </div>
      </div>

      <div>
        <h4>Example sentences</h4>
        <div class="example-grid">
          <div class="example-card">
            <span class="example-level">Level 1</span>
            <p>${item.examples.level1}</p>
            <div class="example-action-row">
              <button class="btn btn-secondary play-example-btn" data-text="${escapeForAttribute(item.examples.level1)}">
                🔊 播放例句
              </button>
            </div>
          </div>

          <div class="example-card">
            <span class="example-level">Level 2</span>
            <p>${item.examples.level2}</p>
            <div class="example-action-row">
              <button class="btn btn-secondary play-example-btn" data-text="${escapeForAttribute(item.examples.level2)}">
                🔊 播放例句
              </button>
            </div>
          </div>

          <div class="example-card">
            <span class="example-level">Level 3</span>
            <p>${item.examples.level3}</p>
            <div class="example-action-row">
              <button class="btn btn-secondary play-example-btn" data-text="${escapeForAttribute(item.examples.level3)}">
                🔊 播放例句
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="button-row">
        <button id="backToLearnBtn" class="btn btn-secondary">返回 Learn</button>
        <button id="nextWordBtn" class="btn btn-primary">下一個單字</button>
      </div>
    </div>
  `;

  document.getElementById("playWordBtn").addEventListener("click", function () {
    speakText(item.word, item.word);
  });

  document.getElementById("playNaturalSentenceBtn").addEventListener("click", function () {
    speakText(item.naturalSentence, `${item.word} natural sentence`);
  });

  const exampleButtons = document.querySelectorAll(".play-example-btn");
  exampleButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      speakText(button.dataset.text, `${item.word} example`);
    });
  });

  document.getElementById("backToLearnBtn").addEventListener("click", function () {
    showView("learn");
  });

  document.getElementById("nextWordBtn").addEventListener("click", function () {
    const nextIndex = (currentWordIndex + 1) % words.length;
    openWordDetail(nextIndex);
  });
}

// =========================
// 16. Quiz
// =========================
function renderQuiz() {
  if (state.quizIndex >= words.length) {
    quizCard.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-top">
          <span class="section-chip">Quiz Complete</span>
          <span class="quiz-counter">${words.length} / ${words.length}</span>
        </div>

        <h3 class="quiz-question">You finished all quiz questions.</h3>

        <div class="dashboard-grid">
          <div class="info-panel">
            <h4>Final score</h4>
            <div class="stat-value">${getQuizScore()} / ${words.length}</div>
            <p class="muted">Wrong answers have already been added to your review pool.</p>
          </div>
        </div>

        <div class="button-row">
          <button id="restartQuizBtn" class="btn btn-primary">重新開始 Quiz</button>
          <button id="quizGoReviewBtn" class="btn btn-secondary">去 Review</button>
        </div>
      </div>
    `;

    document.getElementById("restartQuizBtn").addEventListener("click", function () {
      state.quizIndex = 0;
      state.quizResults = [];
      state.quizCompleted = 0;

      words.forEach(function (item) {
        const entry = getWordEntry(item.word);
        entry.quizAttempts = 0;
        entry.quizWrongCount = 0;
        entry.quizCorrectCount = 0;

        if (entry.reviewLevel === "mastered" && entry.reviewPriority > 0) {
          entry.reviewLevel = "review";
        }
      });

      saveState();
      renderAll();
    });

    document.getElementById("quizGoReviewBtn").addEventListener("click", function () {
      renderReview();
      showView("review");
    });

    return;
  }

  const currentWord = words[state.quizIndex];
  const existingResult = state.quizResults[state.quizIndex];

  if (existingResult) {
    quizCard.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-top">
          <span class="section-chip">Question Review</span>
          <span class="quiz-counter">Question ${state.quizIndex + 1} / ${words.length}</span>
        </div>

        <p class="quiz-question">${currentWord.quizSentence}</p>

        <div class="result-box ${existingResult.isCorrect ? "correct" : "incorrect"}">
          <p><strong>${existingResult.isCorrect ? "Correct!" : "Not quite."}</strong></p>
          <p class="answer-line">Your answer: ${existingResult.userAnswer || "(empty)"}</p>
          <p class="answer-line">Correct answer: ${existingResult.correctAnswer}</p>
        </div>

        <div class="button-row">
          <button id="nextQuizBtn" class="btn btn-primary">下一題</button>
        </div>
      </div>
    `;

    document.getElementById("nextQuizBtn").addEventListener("click", function () {
      state.quizIndex += 1;
      saveState();
      renderAll();
    });

    return;
  }

  quizCard.innerHTML = `
    <div class="quiz-card">
      <div class="quiz-top">
        <span class="section-chip">Current Question</span>
        <span class="quiz-counter">Question ${state.quizIndex + 1} / ${words.length}</span>
      </div>

      <p class="quiz-question">${currentWord.quizSentence}</p>

      <form id="quizForm">
        <label class="input-label" for="quizAnswerInput">Type your answer</label>
        <input
          id="quizAnswerInput"
          class="text-input"
          type="text"
          placeholder="Enter the target word"
          autocomplete="off"
        />

        <div class="button-row">
          <button type="submit" class="btn btn-primary">提交答案</button>
        </div>
      </form>
    </div>
  `;

  const quizForm = document.getElementById("quizForm");
  const quizAnswerInput = document.getElementById("quizAnswerInput");

  quizForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const userAnswer = quizAnswerInput.value.trim();
    const isCorrect = userAnswer.toLowerCase() === currentWord.word.toLowerCase();

    state.quizResults[state.quizIndex] = {
      userAnswer: userAnswer,
      correctAnswer: currentWord.word,
      isCorrect: isCorrect
    };

    state.quizCompleted += 1;
    recordQuizAttempt(currentWord.word, isCorrect);

    renderAll();
  });
}

// =========================
// 17. Sentence Builder
// =========================
function renderSentence() {
  const item = words[sentenceWordIndex];
  const entry = getWordEntry(item.word);
  const reviewTagClass = getReviewTagClass(entry.reviewPriority);

  sentenceCard.innerHTML = `
    <div class="sentence-panel">
      <div class="target-word-box">
        <div>
          <span class="section-chip">Target Word</span>
          <h3 class="target-word-title">${item.word}</h3>
          <p class="target-word-meaning">${item.meaningZh}</p>
        </div>

        <div class="tag-row">
          <span class="tag">${item.partOfSpeech}</span>
          <span class="tag">${item.ipa}</span>
          <span class="tag category-tag">${item.category}</span>
          <span class="tag ${reviewTagClass}">Priority ${entry.reviewPriority}</span>
        </div>
      </div>

      <div class="button-row">
        <button id="sentencePlayWordBtn" class="btn btn-pronounce">🔊 播放單字</button>
      </div>

      <p class="helper-text">
        Write one sentence using this word. Sentence practice counts as one exposure for review.
      </p>

      <form id="sentenceForm">
        <label class="input-label" for="sentenceInput">Your sentence</label>
        <textarea
          id="sentenceInput"
          class="textarea-input"
          placeholder="Example: Good questions can generate deeper discussion in class."
        ></textarea>

        <div class="button-row">
          <button type="submit" class="btn btn-primary">提交句子</button>
          <button type="button" id="nextSentenceWordBtn" class="btn btn-secondary">換下一個單字</button>
        </div>
      </form>

      <div id="sentenceFeedbackArea"></div>
    </div>
  `;

  document.getElementById("sentencePlayWordBtn").addEventListener("click", function () {
    speakText(item.word, item.word);
  });

  const sentenceForm = document.getElementById("sentenceForm");
  const sentenceInput = document.getElementById("sentenceInput");
  const feedbackArea = document.getElementById("sentenceFeedbackArea");
  const nextSentenceWordBtn = document.getElementById("nextSentenceWordBtn");

  sentenceForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const text = sentenceInput.value.trim();

    if (text === "") {
      feedbackArea.innerHTML = `
        <div class="warning-box">
          <p><strong>Please enter a sentence first.</strong></p>
          <p>Try writing one simple sentence with the target word.</p>
        </div>
      `;
      return;
    }

    state.sentenceCount += 1;
    recordSentencePractice(item.word);

    const containsTargetWord = text.toLowerCase().includes(item.word.toLowerCase());

    feedbackArea.innerHTML = `
      <div class="feedback-box">
        <p><strong>Good start.</strong></p>
        <p>Check subject-verb agreement and article usage.</p>
        <p><strong>A more natural version could be:</strong> ${item.naturalSentence}</p>
        ${
          containsTargetWord
            ? `<p>Nice — you used the target word directly.</p>`
            : `<p>Tip: try using the target word directly in your sentence.</p>`
        }
      </div>
    `;

    renderHome();
    renderLearn();
    renderReview();
    renderStats();
  });

  nextSentenceWordBtn.addEventListener("click", function () {
    sentenceWordIndex = (sentenceWordIndex + 1) % words.length;
    renderSentence();
  });
}

// =========================
// 18. Stats
// =========================
function renderStats() {
  const learnedCount = state.learnedWords.length;
  const quizCount = Math.min(state.quizCompleted, words.length);
  const sentenceCount = state.sentenceCount;
  const reviewedCount = state.reviewStats.reviewedCount;
  const score = getQuizScore();
  const progressPercent = getProgressPercent();
  const reviewCandidates = getReviewCandidates();
  const hardestWords = getHardestWords(5);
  const reviewSummary = getReviewSummaryCounts();
  const categoryCounts = getCategoryCounts();

  const viewedWordsBlock =
    learnedCount === 0
      ? `<p class="empty-text">No words viewed yet. Start from the Learn page.</p>`
      : `
        <ul class="learned-list">
          ${state.learnedWords
            .slice(0, 12)
            .map(function (word) {
              return `<li>${word}</li>`;
            })
            .join("")}
        </ul>
      `;

  const hardestWordsBlock =
    hardestWords.length === 0
      ? `<p class="empty-text">No difficult words yet.</p>`
      : `
        <ul class="learned-list">
          ${hardestWords
            .map(function (item) {
              const entry = getWordEntry(item.word);
              return `<li>${item.word} — wrong ${entry.quizWrongCount}, priority ${entry.reviewPriority}</li>`;
            })
            .join("")}
        </ul>
      `;

  const categoryCountsBlock = `
    <ul class="category-list">
      ${Object.keys(categoryCounts)
        .map(function (category) {
          return `<li>${category}: ${categoryCounts[category]}</li>`;
        })
        .join("")}
    </ul>
  `;

  statsCard.innerHTML = `
    <div class="dashboard-grid">
      <div class="stat-card">
        <h4>Total words</h4>
        <div class="stat-value">${words.length}</div>
        <p>All stats are based on a 50-word bank.</p>
      </div>

      <div class="stat-card">
        <h4>Words viewed</h4>
        <div class="stat-value">${learnedCount}</div>
        <p>Out of ${words.length} words today.</p>
      </div>

      <div class="stat-card">
        <h4>Quiz completed</h4>
        <div class="stat-value">${quizCount}</div>
        <p>Score: ${score} / ${words.length}</p>
      </div>

      <div class="stat-card">
        <h4>Reviewed count</h4>
        <div class="stat-value">${reviewedCount}</div>
        <p>Total review actions completed today.</p>
      </div>

      <div class="stat-card">
        <h4>Pronunciation plays</h4>
        <div class="stat-value">${state.pronunciationClicks}</div>
        <p>Word and sentence audio played today.</p>
      </div>
    </div>

    <div class="dashboard-grid" style="margin-top: 16px;">
      <div class="info-panel">
        <h4>Review progress summary</h4>
        <ul class="learned-list">
          <li>Learning: ${reviewSummary.learning}</li>
          <li>Review: ${reviewSummary.review}</li>
          <li>Mastered: ${reviewSummary.mastered}</li>
          <li>Due now: ${reviewCandidates.length}</li>
          <li>Total progress: ${progressPercent}%</li>
          <li>Sentence practice: ${sentenceCount}</li>
        </ul>
      </div>

      <div class="info-panel">
        <h4>Hardest / most mistaken words</h4>
        ${hardestWordsBlock}
      </div>
    </div>

    <div class="dashboard-grid" style="margin-top: 16px;">
      <div class="info-panel">
        <h4>Category counts</h4>
        ${categoryCountsBlock}
      </div>

      <div class="info-panel">
        <h4>Viewed words today</h4>
        ${viewedWordsBlock}
      </div>
    </div>

    <div class="dashboard-grid" style="margin-top: 16px;">
      <div class="info-panel">
        <h4>Data notice</h4>
        <p class="muted">
          Progress is stored in this browser only. Export a JSON backup if you want to save or move your progress.
        </p>
      </div>

      <div class="info-panel">
        <h4>Study reminder</h4>
        <p class="muted">
          A good flow is:
          Learn → Search / Filter → Listen → Quiz → Sentence Builder → Review.
        </p>
      </div>
    </div>
  `;
}