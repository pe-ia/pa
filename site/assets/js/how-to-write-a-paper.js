/* Week 11, How to Write a Good Paper: quiz bank and writing tools.
   The tools are heuristics over plain text. They run in the browser and send nothing anywhere. */
(function () {
  "use strict";
  const h = PA.h;
  const esc = PA.esc;

  /* =====================================================================
     QUIZ BANK
     ===================================================================== */
  const QUIZ = {
    reader: [
      { q: "Why does the lecture call clear, coherent writing the most important thing when writing a paper?", options: [
        ["Because the paper is graded on grammar", false, "Grammar is not the argument. The argument is about the reader's time and interest."],
        ["Because most readers are pressed for time and reading your paper is rarely their priority", true, "Convoluted or incoherent text wastes the little interest the reader has. Clear text lets your work reach them at all."],
        ["Because long papers get better grades", false, "The paper is limited to 10 pages, and length is never the goal."],
        ["Because clear writing makes the analysis sound", false, "Soundness is a property of the analysis. Writing only decides whether the reader finds out about it."],
      ] },
      { q: "Which reader should you have in mind while writing?", options: [
        ["Your own project group, who know the code", false, "Your group already knows what you did. Text written for them skips exactly the steps a stranger needs."],
        ["A smart person who has not seen your project and has little time", true, "That is the censor, and every later reader. They can follow anything you explain, but they know nothing you do not tell them."],
        ["Someone who will read every page twice", false, "Almost nobody does. The reader counts in topic 06 drop tenfold from part to part."],
      ] },
    ],
    "one-point": [
      { q: "Where does the main point of a paragraph go?", options: [
        ["In its last sentence, as the conclusion of the evidence", false, "A reader who skims reads first sentences. A point at the end is a point most readers never see."],
        ["In its first sentence, with the rest of the paragraph as supporting evidence", true, "One point per paragraph, expressed as a sentence at the beginning. Then even a skimming reader gets it."],
        ["Wherever it fits, as long as it is in bold", false, "Bold text does not repair the order. State the point first and support it after."],
      ] },
      { q: "A paragraph starts by describing the benchmark and, halfway through, starts arguing that the fuzzer is faster than the static analysis. What do you do?", options: [
        ["Add a transition word such as \"Furthermore\" in the middle", false, "The paragraph still has two points, and the second one is still hidden in the middle."],
        ["Split it into two paragraphs, each opening with its own point", true, "Exactly one main point per paragraph. Two points means two paragraphs."],
        ["Move the paragraph to the appendix", false, "Both points may well be needed. The problem is that they share a paragraph."],
        ["Make it one long sentence", false, "That hides both points even better."],
      ] },
      { q: "What is the skim test on this page?", options: [
        ["Count the words of every paragraph", false, "Length can be a symptom, but the test is about what the first sentences say."],
        ["Read only the first sentence of each paragraph in order, and check that this reads as a summary of the section", true, "If every paragraph opens with its point, the first sentences alone carry the argument (Consequence 11.3)."],
        ["Read the paper as fast as you can", false, "The test is selective, not fast: first sentences only."],
      ] },
    ],
    flow: [
      { q: "What breaks the flow of a paragraph?", options: [
        ["A sentence that ends with new information", false, "That is where new information belongs: at the end."],
        ["A sentence that introduces new information at its start, so it seems unrelated to what came before", true, "The reader has nothing to attach the opening words to. Start with old information, end with new."],
        ["Using the same term twice in a row", false, "Repeating a term is often what creates flow: the old term opens the next sentence."],
        ["Short sentences", false, "Sentence length is not the issue. The order of old and new information is."],
      ] },
      { q: "\"Our analysis reports a warning for every division it cannot prove safe.\" Which sentence follows with the best flow?", options: [
        ["Widening makes loops terminate.", false, "Every word of it is new here. The reader cannot see how it relates to the warnings."],
        ["Each warning then goes to a coverage-guided fuzzer, which tries to find a failing input.", true, "It opens with \"each warning\", which the previous sentence ended on, and ends with the new information: the fuzzer and what it does."],
        ["A coverage-guided fuzzer, which tries to find failing inputs, then receives each warning.", false, "The same content, but the new thing (the fuzzer) comes first and the old thing (the warning) last."],
      ] },
      { q: "In the notes' good example, why does \"Unfortunately, concolic execution is not well known.\" flow?", options: [
        ["Because it is short", false, "The broken version ends with an equally short sentence."],
        ["Because the sentence before it ended on concolic execution, so the term is old information by now", true, "A chain: the stress position of one sentence becomes the topic position of the next."],
        ["Because it starts with an adverb", false, "\"Unfortunately\" sets a tone, but the link is the repeated term."],
      ] },
    ],
    "active-voice": [
      { q: "Which sentence is in the active voice?", options: [
        ["Three failing inputs were found.", false, "Found by whom? The doer is missing: passive."],
        ["The fuzzer found three failing inputs.", true, "The subject (the fuzzer) performs the action (found)."],
        ["It was observed that failing inputs exist.", false, "Nobody observes anything here. Passive, with an empty \"it\" on top."],
      ] },
      { q: "Your group implemented widening for the interval analysis. Which sentence belongs in the paper?", options: [
        ["Widening was implemented for the interval analysis.", false, "The reader cannot tell whether you did this or whether it came with the course code."],
        ["We implemented widening for the interval analysis.", true, "When you do something, use \"we\". It is shorter, and it claims the work."],
        ["An implementation of widening for the interval analysis was carried out by the authors.", false, "The doer is named, but at the very end and at twice the length."],
      ] },
      { q: "How do you recognise a passive construction?", options: [
        ["Any sentence that contains \"was\" or \"is\"", false, "\"The fuzzer was fast\" is not passive: nothing is done to the fuzzer."],
        ["A form of \"to be\" followed by a past participle, with the doer left out or added with \"by\"", true, "\"was done\", \"were found\", \"is shown by\". Ask \"who did this?\" to repair it."],
        ["Any sentence without \"we\"", false, "\"The fuzzer found three inputs\" is active and has no \"we\"."],
      ] },
    ],
    "read-aloud": [
      { q: "What does reading your text aloud tell you?", options: [
        ["Whether the page limit is met", false, "It says nothing about length."],
        ["Whether the sentences make sense: you stumble where the reader will", true, "The notes call it a very useful tool for checking coherence."],
        ["Whether the analysis is sound", false, "Reading aloud checks the writing, not the mathematics."],
      ] },
      { q: "Which rewrite follows Orwell's second and third rule?", options: [
        ["\"We utilize a fuzzer in order to confirm warnings\" becomes \"We use a fuzzer to confirm warnings\"", true, "A short word where a short one will do (use), and a word cut where it can be cut (in order)."],
        ["\"We use a fuzzer\" becomes \"A fuzzer is utilized by us\"", false, "Longer word, more words, and passive on top."],
        ["\"We use a fuzzer\" becomes \"We leverage a state-of-the-art fuzzing methodology\"", false, "Three long words and a stock phrase for the same content."],
      ] },
      { q: "Orwell's fifth rule says to avoid jargon when there is an everyday equivalent. Should your paper avoid the word \"widening\"?", options: [
        ["Yes, all technical terms must go", false, "Then you could not write about program analysis at all."],
        ["No. It has no everyday equivalent, so define it once and then use it", true, "The rule is conditional: \"if you can think of an everyday English equivalent\". For a real technical term you cannot."],
        ["Yes, replace it with \"methodology\"", false, "That is a longer and vaguer word, and it means something else."],
      ] },
    ],
    structure: [
      { q: "Which part of a paper has the most readers?", options: [
        ["The introduction", false, "About 100 readers in the notes' list."],
        ["The title", true, "About 10,000. One sentence that almost everyone who meets the paper sees."],
        ["The technical meat", false, "The fewest: about 10."],
        ["The abstract", false, "About 1,000, a tenth of the title's readers."],
      ] },
      { q: "According to the notes' list, which parts are read by about as many people as the introduction?", options: [
        ["The key idea and the technical meat", false, "They have fewer readers: about 50 and about 10."],
        ["Related work and the conclusion", true, "All three are at about 100. Readers skip the technical middle and come back at the end."],
        ["Only the abstract", false, "The abstract has about ten times more readers."],
      ] },
      { q: "What does the shrinking audience mean for the abstract?", options: [
        ["It can leave out the results, since those are in the evaluation", false, "Nine out of ten abstract readers never reach the evaluation."],
        ["It has to tell the whole story on its own, because most of its readers stop there", true, "Each part must work for the reader who stops right after it."],
        ["It should be as long as possible", false, "It is one or two paragraphs."],
      ] },
    ],
    title: [
      { q: "Which is the best title?", options: [
        ["Project 7: Fuzzing", false, "A project number says nothing, and \"fuzzing\" alone does not say what you did with it."],
        ["A Study of Analyses", false, "True of every paper in the course."],
        ["Confirming Interval Analysis Warnings using Coverage-Guided Fuzzing", true, "It names what the paper achieves and with which technique, in keywords people recognise."],
        ["Group 12", false, "A waste of space: the group is in the author list."],
      ] },
      { q: "Why do the notes list \"Testcase Prediction\" as a bad title?", options: [
        ["It is too long", false, "It is two words."],
        ["It is ambiguous, and the method is not clear", true, "Predicting what about test cases, and how? Compare \"Test Case Selection using Static Call-Graph Analysis\"."],
        ["It contains a keyword", false, "Keywords that people recognise are what a title should contain."],
      ] },
    ],
    cgie: [
      { q: "What does the Gap part answer?", options: [
        ["What the reader needs to know to be motivated about the problem", false, "That is the Context."],
        ["Why current approaches do not solve the problem completely", true, "The gap is the space between what exists and what is needed. Your innovation goes into that space."],
        ["How you have shown that your idea works", false, "That is the Evaluation."],
        ["What your key idea is", false, "That is the Innovation."],
      ] },
      { q: "\"In a case study, we ran our approach on Maven, which has 8323 tests.\" Which part of CGIE is this?", options: [
        ["Context", false, "The context describes the world before your work. This sentence reports what you did with your approach."],
        ["Gap", false, "The gap is about what current approaches lack."],
        ["Innovation", false, "It says \"we\", but it does not describe the idea. It describes how the idea was tested."],
        ["Evaluation", true, "It says how you have shown that the approach works: where it was run, and on how much."],
      ] },
      { q: "Why do the notes recommend writing the introduction before the rest of the paper, or even before finishing the work?", options: [
        ["Because it is the easiest part", false, "It is the hardest part to get right, and the most read."],
        ["Because after the abstract and introduction the censor knows the maximum grade you can get, and the rest of the paper has to prove that you deserve it", true, "The introduction fixes the claims. Writing it first tells you what the remaining work has to show."],
        ["Because introductions may not be changed later", false, "You will revise it. Writing it first gives the work a target."],
      ] },
      { q: "An abstract reads: \"We built a fuzzer in Python. It supports integers and arrays. It runs on all JPAMB methods.\" What is missing?", options: [
        ["Nothing, it is concise", false, "It is short, but the reader does not learn why the fuzzer matters or whether it works."],
        ["Context and gap (why this is needed) and an evaluation (how well it works)", true, "All three sentences describe the artefact. There is no problem, no shortcoming of current approaches and no evidence."],
        ["A list of the source files", false, "That is never part of an abstract."],
      ] },
    ],
    introduction: [
      { q: "Which of these is <em>not</em> something the notes ask the introduction to add to the abstract?", options: [
        ["A small motivating example", false, "It is on the list: it anchors the reader."],
        ["A process diagram", false, "It is on the list: it makes the idea easier to understand."],
        ["A discussion of all prior work", true, "The introduction cites prior work only to highlight the gap. The rest is what the related work section is for."],
        ["A bullet list of contributions with forward references", false, "It is on the list, as the end of the introduction."],
      ] },
      { q: "Which contribution bullet is best?", options: [
        ["We describe our tool.", false, "It cannot be wrong, so it claims nothing, and it does not say where to look."],
        ["We worked on the implementation for six weeks.", false, "Effort is not a contribution, and the reader cannot check it in the paper."],
        ["A case study on 300 commits of Maven, in which our approach predicts 98 % of the changed tests (Section 6).", true, "A claim the reader can check, with a forward reference to the section that backs it up."],
      ] },
      { q: "What is the motivating example in the introduction for?", options: [
        ["To prove that the approach is sound", false, "Proofs belong in the theory part."],
        ["To anchor the reader, so they concretely know what you want to do", true, "One small, concrete case makes the abstract story tangible."],
        ["To fill the two pages", false, "The example earns its space by making the problem concrete."],
      ] },
    ],
    "key-idea": [
      { q: "Who should be able to read the key idea section?", options: [
        ["Only experts in your exact topic", false, "They are the ten readers of the technical meat."],
        ["People with limited knowledge of your field", true, "About 50 readers get this far. The section illustrates the approach with examples, so they can follow."],
        ["Only your group", false, "Your group does not need the paper."],
      ] },
      { q: "May the key idea section present a simplified version of your approach?", options: [
        ["No, it must be complete and formal", false, "Completeness and formality are the job of the technical sections."],
        ["Yes, the notes say to illustrate a possibly limited version, ideally with one or more examples", true, "Show the idea on the simple case first. The general case comes with the theory."],
        ["Only if the evaluation is also simplified", false, "The two are unrelated."],
      ] },
    ],
    technical: [
      { q: "What is the job of the theory part?", options: [
        ["To list the classes of the implementation", false, "That is neither theory nor interesting to the reader."],
        ["To argue, using math, that the approach is sound", true, "More or less rigorously, depending on what you have done."],
        ["To report the run times", false, "Measurements belong in the evaluation."],
      ] },
      { q: "What should the implementation part focus on?", options: [
        ["Every design decision, in the order you made them", false, "The notes call implementation often uninteresting to the reader."],
        ["How the implementation differs from the theoretical solution, in a paragraph or two", true, "Hopefully the differences are small, and then so is this part."],
        ["The history of the programming language you used", false, "That helps no reader understand your approach."],
      ] },
    ],
    evaluation: [
      { q: "How do the notes suggest starting the evaluation section?", options: [
        ["With the raw data tables", false, "Tables without a question leave the reader guessing what to look for."],
        ["With a summary of the evaluation and a list of sub-research questions that each answer part of the main research question", true, "The opening already gives each sub-question with its answer and a reference to the subsection that supports it."],
        ["With the threats to validity", false, "They are a required part, but they come after the results they qualify."],
      ] },
      { q: "Your results do not answer your research question. What do the notes advise?", options: [
        ["Keep the question and hope nobody notices", false, "The mismatch is the first thing a careful reader sees."],
        ["Change the research question", true, "\"Did you answer your research question (if not change it)?\" The question and the results must match."],
        ["Leave out the evaluation", false, "The evaluation is the reason for the implementation."],
      ] },
      { q: "\"All methods in our benchmark are shorter than 30 lines.\" What kind of threat is this?", options: [
        ["Internal validity", false, "Nothing is measured wrongly here. The measurement may be perfectly right for these methods."],
        ["External validity", true, "The scope of the experiment limits the inferences you can make: the result may not hold for longer methods."],
        ["No threat at all", false, "Whoever wants to apply your result to real code will ask exactly this."],
      ] },
      { q: "You measured the run time of each analysis once per method. Which of the notes' three checks does this fail?", options: [
        ["Did you answer your research question?", false, "A single run can still answer it, only not reliably."],
        ["Did you analyse your results statistically: does your result vary?", true, "One measurement cannot show variation. Repeat it and report the spread. (The notes write \"statically\" here, which is a typo.)"],
        ["Did you include related work?", false, "That is not one of the three checks for the evaluation."],
      ] },
    ],
    "related-work": [
      { q: "What makes a related work section good?", options: [
        ["Mentioning as many papers as possible", false, "The notes say: do not just list related work."],
        ["Explaining, for each piece of related work, why it does not solve your problem", true, "The section describes how your work is different from the prior work."],
        ["Citing only your own earlier work", false, "The reader wants to know about the alternatives."],
      ] },
      { q: "What may you compare your work with?", options: [
        ["Only peer-reviewed academic papers", false, "They are one of three options."],
        ["Academic papers, known tools, or techniques described during the course", true, "For instance: why a fuzzer alone, or symbolic execution, would not have solved your problem as well."],
        ["Only tools you have run yourself", false, "You can also argue from what a technique requires or cannot do."],
      ] },
      { q: "What is the conclusion, according to the notes?", options: [
        ["A place for new results that did not fit elsewhere", false, "Nothing new belongs in the conclusion."],
        ["A recap of your project", true, "Zero to half a page."],
        ["A second related work section", false, "The comparison is finished by then."],
      ] },
    ],
  };

  /* =====================================================================
     Text helpers shared by the tools
     ===================================================================== */
  const ABBR = /\b(e\.g|i\.e|et al|Fig|Sec|Eq|cf|vs|resp|approx)\./g;

  /* Split a paragraph into sentences. Abbreviations such as "e.g." do not end a sentence. */
  function sentences(text) {
    const guarded = String(text).replace(ABBR, "$1\u0001");
    return guarded.split(/(?<=[.!?])\s+(?=["'(\[]?[A-Z0-9\\])/)
      .map((s) => s.replace(/\u0001/g, ".").trim())
      .filter(Boolean);
  }
  /* Paragraphs are separated by a blank line. */
  function paragraphs(text) {
    return String(text).split(/\n\s*\n+/).map((p) => p.replace(/\s+/g, " ").trim()).filter(Boolean);
  }
  function wordCount(s) {
    const m = String(s).trim().match(/\S+/g);
    return m ? m.length : 0;
  }

  /* ----- Flow: does the opening of a sentence pick up something old? ----- */
  const STOP = new Set(("a an the of to in on at by for from with and or but if then than that which who whom whose as is are was were be been being " +
    "it its this these those there here we our us they their them he she his her you your i not no so such very can could may might must shall should " +
    "will would do does did done have has had also only more most much many some any each every all both one two into over under about after before " +
    "between during through per via while when where why how what").split(" "));
  const POINTER = new Set("this these those it its they their them such we our here".split(" "));
  const OPENING = 7;

  function wordParts(token) {
    return token.toLowerCase().split(/[-\/]/).map((x) => x.replace(/[^a-z0-9]/g, "")).filter(Boolean);
  }
  /* A crude key so that "tests" and "test", or "analysis" and "analyses", count as the same word. */
  function wordKey(w) {
    w = w.replace(/sses$/, "ss");
    if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) w = w.slice(0, -1);
    return w.slice(0, 5);
  }
  function flow(text) {
    const seen = new Set();
    const rows = [];
    paragraphs(text).forEach((p, pi) => {
      sentences(p).forEach((s, si) => {
        const toks = s.split(/\s+/);
        let linked = false;
        const marks = toks.map((t, ti) => {
          if (ti >= OPENING) return false;
          const hit = wordParts(t).some((x) => POINTER.has(x) || (!STOP.has(x) && seen.has(wordKey(x))));
          if (hit) linked = true;
          return hit;
        });
        rows.push({ para: pi, first: si === 0, toks, marks, linked });
        toks.forEach((t) => wordParts(t).forEach((x) => { if (!STOP.has(x)) seen.add(wordKey(x)); }));
      });
    });
    return rows;
  }

  /* ----- Orwell lint ----- */
  const IRR = "done|found|made|given|shown|seen|known|written|run|built|chosen|taken|held|kept|left|put|set|told|thought|brought|caught|taught|sent|spent|lost|meant|paid|said|sold|felt|heard|read|begun|drawn|driven|eaten|fallen|forgotten|gotten|hidden|proven|ridden|risen|spoken|stolen|thrown|worn|won";
  const NOT_PARTICIPLE = "indeed|need|speed|seed|feed|exceed|proceed|succeed|embed";
  const PASSIVE = new RegExp("\\b(?:am|is|are|was|were|be|been|being)\\s+(?:\\w+ly\\s+)?(?!(?:" + NOT_PARTICIPLE + ")\\b)(?:\\w+ed|" + IRR + ")\\b", "gi");
  const CLICHE = /\b(?:low[- ]hanging fruit|state[- ]of[- ]the[- ]art|tip of the iceberg|silver bullet|holy grail|game[- ]chang\w+|paradigm shift|cutting[- ]edge|double[- ]edged sword|at the end of the day|reinvent\w* the wheel|needle in a haystack|pav\w+ the way|sheds? light on|a plethora of|in a nutshell|plays? a (?:key|crucial|vital) role)\b/gi;
  const LONG = [
    [/\butili[sz](?:e[sd]?|ing)\b/gi, "use"], [/\bleverag(?:e[sd]?|ing)\b/gi, "use"], [/\bmethodolog(?:y|ies)\b/gi, "method"],
    [/\bfacilitat(?:e[sd]?|ing)\b/gi, "help"], [/\bdemonstrat(?:e[sd]?|ing)\b/gi, "show"], [/\bapproximately\b/gi, "about"],
    [/\bsubsequently\b/gi, "then"], [/\bnumerous\b/gi, "many"], [/\bsufficient(?:ly)?\b/gi, "enough"],
    [/\b(?:furthermore|moreover|additionally)\b/gi, "also, or nothing"], [/\bcommenc(?:e[sd]?|ing)\b/gi, "start"],
    [/\bendeavou?r(?:s|ed|ing)?\b/gi, "try"], [/\bascertain(?:s|ed|ing)?\b/gi, "find out"], [/\bobtain(?:s|ed|ing)?\b/gi, "get"],
    [/\bin order to\b/gi, "to"], [/\bdue to the fact that\b/gi, "because"], [/\ba (?:large )?number of\b/gi, "many, or the actual number"],
    [/\bprior to\b/gi, "before"], [/\bin the event that\b/gi, "if"], [/\b(?:is|are|was|were) able to\b/gi, "can, could"],
    [/\bhas the ability to\b/gi, "can"], [/\bthe majority of\b/gi, "most"], [/\bat this point in time\b/gi, "now"],
    [/\bin spite of the fact that\b/gi, "although"],
  ];
  const CUT = /\b(?:it is important to note that|it should be noted that|it is worth noting that|needless to say|as a matter of fact|of course|in fact|very|really|quite|rather|basically|actually|essentially|simply|clearly|obviously)\b/gi;
  const LONG_SENTENCE = 30;

  /* Marked ranges of one sentence, plus a count per kind. Overlapping hits share one mark. */
  function lint(s) {
    const ranges = [];
    const counts = { passive: 0, cliche: 0, long: 0, cut: 0 };
    function add(kind, re, tip) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(s))) {
        const a = m.index, b = a + m[0].length;
        if (b === a) { re.lastIndex++; continue; }
        counts[kind]++;
        const over = ranges.find((r) => a < r.b && r.a < b);
        if (over) over.tip += " Also: " + tip;
        else ranges.push({ a, b, kind, tip });
      }
    }
    add("passive", PASSIVE, "Rule 4. Who did this? Make them the subject.");
    add("cliche", CLICHE, "Rule 1. A phrase you are used to seeing in print. Say what you mean.");
    LONG.forEach(([re, rep]) => add("long", re, "Rule 2. Shorter: " + rep + "."));
    add("cut", CUT, "Rule 3. Does the sentence lose anything without it?");
    ranges.sort((x, y) => x.a - y.a);
    return { ranges, counts };
  }
  function markUp(s, ranges) {
    let out = "", pos = 0;
    ranges.forEach((r) => {
      out += esc(s.slice(pos, r.a)) + '<mark class="hw-k-' + r.kind + '" title="' + esc(r.tip) + '">' + esc(s.slice(r.a, r.b)) + "</mark>";
      pos = r.b;
    });
    return out + esc(s.slice(pos));
  }

  /* ----- Title ----- */
  const TITLE_KEYWORDS = [/\bstatic\b/i, /\bdynamic\b/i, /\bsyntactic\b/i, /\bsemantic\w*\b/i, /\babstract(?:ions?)?\b/i, /\binterpret\w+\b/i,
    /\bfuzz\w*\b/i, /\bsymbolic\b/i, /\bconcolic\b/i, /\bcall[- ]graphs?\b/i, /\btest\w*\b/i, /\bregression\b/i, /\bintervals?\b/i, /\bsigns?\b/i,
    /\bwidening\b/i, /\bsound\w*\b/i, /\bbytecode\b/i, /\bJVM\b/i, /\bJava\b/i, /\bLLMs?\b/i, /\btaint\b/i, /\bdata[- ]?flow\b/i, /\bincremental\w*\b/i,
    /\bcoverage\b/i, /\bSMT\b/i, /\bsynthe\w+\b/i, /\bterminat\w+\b/i, /\bnull\w*\b/i, /\bbounds?\b/i, /\bmutation\w*\b/i, /\bhybrid\b/i,
    /\bcontext[- ]sensitiv\w+\b/i, /\bdirected\b/i, /\bguided\b/i, /\bwarnings?\b/i, /\bfixed[- ]points?\b/i, /\bgalois\b/i, /\bloops?\b/i, /\barrays?\b/i];
  const TITLE_LABEL = /\b(?:project|group|study|report|assignment|course|exam|02242)\b/i;
  const TITLE_HOW = /\b(?:using|via|with|by|through|from|based on|guided|directed|driven)\b|:/i;
  function titleCheck(t) {
    const words = wordCount(t);
    const found = [];
    TITLE_KEYWORDS.forEach((re) => { const m = t.match(re); if (m && found.indexOf(m[0].toLowerCase()) < 0) found.push(m[0].toLowerCase()); });
    return {
      words, found,
      checks: [
        [!TITLE_LABEL.test(t), "No group, project or course label.", "Your group is in the author list. Words such as \"project\" or \"study\" are true of every paper."],
        [words >= 4 && words <= 15, "Between 4 and 15 words (now " + words + ").", "One or two words cannot name both a goal and a technique. Much more than a line is hard to scan."],
        [found.length >= 2, "At least two keywords people recognise (found " + found.length + ").", "Name the technique and the problem with the words of the field: static analysis, fuzzing, intervals, call graph, ..."],
        [TITLE_HOW.test(t), "Says how: a word such as \"using\", \"with\", \"via\", \"by\", or a colon.", "The good titles in the notes all have the shape: what it achieves, using which technique."],
      ],
    };
  }

  /* ----- Introduction checklist ----- */
  function introCheck(t) {
    const has = (re) => re.test(t);
    return [
      [has(/\bin this (?:paper|work|report|project|proposal),? we\b/i) || has(/\bwe (?:propose|present|introduce|show|use|build|built|implement|design|develop|combine|describe)\b/i),
        "Innovation: it says what <em>we</em> do.", "Look for a sentence such as \"In this paper, we ...\". It marks where the story turns from the world to your idea."],
      [has(/\\cite\w*\s*(?:\[[^\]]*\])*\{|\[\d+(?:\s*[,;-]\s*\d+)*\]|\([A-Z][A-Za-z-]+(?: et al\.?| and [A-Z][A-Za-z-]+)?,? (?:19|20)\d{2}[a-z]?\)|[A-Z][A-Za-z-]+(?: et al\.?)? \((?:19|20)\d{2}[a-z]?\)|\bet al\b/),
        "Gap: it cites prior work.", "The gap is where a few references show that current approaches fall short."],
      [has(/\b(?:however|but|currently|cannot|can't|do(?:es)? not|fails?|only|no (?:tool|technique|approach|analysis)|inefficient|slow|expensive|limited|imprecise|error-prone|manual(?:ly)?)\b/i),
        "Gap: it names a shortcoming of the current state.", "Say why current approaches do not solve the problem completely."],
      [has(/\b(?:example|listing|consider)\b/i) || has(/\\begin\{(?:lstlisting|verbatim|minted)\}/),
        "A motivating example.", "One small, concrete case anchors the reader."],
      [has(/\b(?:figure|fig\.|diagram|overview)\b/i) || has(/\\includegraphics|\\begin\{(?:figure|tikzpicture)\}/),
        "A process diagram.", "A picture of the steps of your approach makes the idea much easier to understand."],
      [has(/\d+(?:\.\d+)?\s*(?:%|\\%|x\b|ms\b|s\b|seconds?\b|minutes?\b|hours?\b|times\b|methods?\b|tests?\b|commits?\b|programs?\b|edits?\b)/i),
        "Evaluation: it contains concrete numbers.", "How have you shown that it works? Give sizes and results, or for a proposal, the targets."],
      [has(/contributions?/i) && (has(/\\item\b/) || has(/^\s*(?:[-*•]|\d+[.)])\s+\S/m)),
        "It has a bullet list of contributions.", "End the introduction with the list of what you claim. Don't ask your reader to guess what you did."],
      [has(/(?:\bsection|\bsec\.|§)\s*~?\s*(?:\d|\\ref)|\\[cC]ref\{sec/i),
        "The contributions have forward references.", "Each contribution should say in which section the reader finds it."],
    ];
  }

  /* Exposed for tests and for curious readers in the console. */
  PA.writing = { sentences, paragraphs, wordCount, flow, lint, titleCheck, introCheck };

  function checkList(items) {
    const ul = h("ul", { class: "hw-checks" });
    items.forEach(([ok, text, hint]) => {
      ul.append(h("li", { class: ok ? "ok" : "no" }, [
        h("span", { text: ok ? "✓" : "○", "aria-hidden": "true" }),
        h("span", { html: text + (ok ? "" : '<span class="hw-hint">' + hint + "</span>") }),
      ]));
    });
    return ul;
  }

  /* A row of sentences, each to be classified with one of a few labels. */
  function drill(box, items, labels, meaning, onchange) {
    const state = items.map(() => ({ solved: false, first: null }));
    box.innerHTML = "";
    items.forEach((it, i) => {
      const fb = h("div", { class: "hw-fb", role: "status" });
      fb.hidden = true;
      const btns = h("div", { class: "hw-choice", role: "group", "aria-label": "Classify sentence " + (i + 1) });
      const row = h("div", { class: "hw-row" }, [h("p", { class: "hw-sent-text", text: it[0] }), btns, fb]);
      const all = [];
      labels.forEach(([k, label]) => {
        const b = h("button", { type: "button", class: "btn sm", text: label });
        all.push(b);
        b.addEventListener("click", () => {
          if (state[i].solved) return;
          if (state[i].first == null) state[i].first = k === it[1];
          fb.hidden = false;
          if (k === it[1]) {
            state[i].solved = true;
            row.classList.add("ok");
            b.classList.add("right");
            all.forEach((x) => (x.disabled = true));
            fb.className = "hw-fb good";
            fb.innerHTML = "<b>" + esc(label) + ".</b> " + it[2];
          } else {
            b.classList.add("wrong");
            b.disabled = true;
            fb.className = "hw-fb bad";
            fb.innerHTML = "<b>Not " + esc(label.toLowerCase()) + ".</b> " + meaning[k] + " Try again.";
          }
          onchange(state);
        });
        btns.append(b);
      });
      box.append(row);
    });
    onchange(state);
  }

  /* =====================================================================
     LABS
     ===================================================================== */

  /* --- The skim test --- */
  function labSkim(el) {
    const { controls, view } = PA.lab(el, {
      title: "The skim test",
      hint: "Paste a section of your paper, with a blank line between paragraphs. The tool shows what a skimming reader gets: the first sentence of every paragraph. Read them in a row. Do they tell the story on their own?",
    });
    el.classList.add("wide");
    const SAMPLE = [
      "There are many kinds of program analysis. Fuzzers run the program on many inputs. Static analyses do not run it at all. In our experiments the fuzzer found every division by zero in the benchmark within a second, so for this kind of error, running the program is the cheaper choice.",
      "Fuzzing cannot show that an error is absent. A fuzzer only reports on the inputs it has run, and a method with one 32-bit argument already has more than four billion of them. After a million runs without a failure, the next input may still fail.",
      "We therefore combine the two.",
    ].join("\n\n");
    const txt = PA.textInput(controls, { label: "Your text", value: SAMPLE, rows: 10 });
    const row = h("div", { class: "hw-ctl" });
    controls.append(row);
    const mode = PA.seg(row, { label: "Show", options: [["skim", "First sentences only"], ["full", "Whole text"]], value: "skim" });
    const btns = PA.btnRow(row);
    PA.button(btns, "Use the example", () => txt.set(SAMPLE));
    PA.button(btns, "Clear", () => txt.set(""));
    const stats = PA.stats(view, [{ key: "par", label: "Paragraphs" }, { key: "avg", label: "Sentences per paragraph" }, { key: "flag", label: "Paragraphs to look at" }]);
    const out = h("div", { class: "panel hw-out" });
    const verdict = h("div", { class: "verdict" });
    view.append(out, verdict);
    function update() {
      const ps = paragraphs(txt.value);
      out.innerHTML = "";
      let flagged = 0, total = 0;
      ps.forEach((p, i) => {
        const ss = sentences(p);
        total += ss.length;
        const first = ss[0] || "";
        const notes = [];
        if (ss.length === 1) notes.push("one sentence only: a point without support");
        if (ss.length > 8 || wordCount(p) > 200) notes.push("long (" + ss.length + " sentences, " + wordCount(p) + " words): probably more than one point");
        if (wordCount(first) > 35) notes.push("the first sentence has " + wordCount(first) + " words: the point is hard to find");
        if (notes.length) flagged++;
        const body = h("p", null, [h("b", { text: first })]);
        if (ss.length > 1) {
          body.append(mode.value === "full"
            ? h("span", { class: "hw-rest", text: " " + ss.slice(1).join(" ") })
            : h("span", { class: "hw-more", text: " (+" + (ss.length - 1) + " supporting)" }));
        }
        out.append(h("div", { class: "hw-par" + (notes.length ? " flag" : "") }, [
          h("span", { class: "hw-par-n", text: "P" + (i + 1) }),
          h("div", null, [body, notes.length ? h("div", { class: "hw-note", text: notes.join("; ") }) : null]),
        ]));
      });
      if (!ps.length) out.append(h("span", { class: "hw-empty", text: "Nothing to check yet." }));
      stats.set("par", String(ps.length));
      stats.set("avg", ps.length ? String(Math.round((total / ps.length) * 10) / 10) : "-");
      stats.set("flag", String(flagged), flagged ? "warn" : ps.length ? "good" : "");
      verdict.className = "verdict" + (flagged ? " warn" : "");
      verdict.innerHTML = !ps.length ? "Paste some text to start."
        : "<b>Now read only the bold sentences, top to bottom.</b> If one of them is not the point of its paragraph, move the point up. " +
          "In the example, the first paragraph makes its point in its last sentence, so the skimming reader only learns that \"there are many kinds of program analysis\".";
    }
    txt.onchange = update;
    mode.onchange = update;
    update();
  }

  /* --- Flow checker --- */
  function labFlow(el) {
    const { controls, view } = PA.lab(el, {
      title: "Old before new",
      hint: "For every sentence, the tool looks at its first " + OPENING + " words (underlined) and checks whether they pick up something old: a word from an earlier sentence, or a pointer such as \"this\", \"it\" or \"we\". Sentences that open with only new words are marked. It cannot know what your reader knows, so treat a mark as a question, not a verdict.",
    });
    el.classList.add("wide");
    const NOFLOW = "Program analysis is one of the most fun disciplines in computer science. After taking this course, we hope that the students will also feel this as well. Concolic execution is a great example of why people should understand program analysis. Sadly, it is not well known.";
    const FLOW = "Program analysis is one of the most fun disciplines in computer science. After taking this course, we hope you will feel that way as well. One example of a program analysis that might entice students to take and enjoy the course is concolic execution. Unfortunately, concolic execution is not well known.";
    const txt = PA.textInput(controls, { label: "Your paragraph", value: NOFLOW, rows: 7 });
    const btns = PA.btnRow(controls);
    PA.button(btns, "Notes: no flow", () => txt.set(NOFLOW));
    PA.button(btns, "Notes: flow", () => txt.set(FLOW));
    PA.button(btns, "Clear", () => txt.set(""));
    const stats = PA.stats(view, [{ key: "n", label: "Sentences" }, { key: "ok", label: "Open with old" }, { key: "no", label: "Open with new" }]);
    const out = h("div", { class: "panel hw-out" });
    const verdict = h("div", { class: "verdict" });
    view.append(out, verdict);
    function update() {
      const rows = flow(txt.value);
      out.innerHTML = "";
      let ok = 0, no = 0;
      rows.forEach((r, i) => {
        let badge, cls = "";
        if (r.first) badge = i === 0 ? "start" : "new paragraph";
        else if (r.linked) { badge = "old first"; cls = " ok"; ok++; }
        else { badge = "new first"; cls = " no"; no++; }
        const open = r.toks.slice(0, OPENING).map((t, ti) => (r.marks[ti] ? '<mark class="hw-old">' + esc(t) + "</mark>" : esc(t))).join(" ");
        const rest = esc(r.toks.slice(OPENING).join(" "));
        out.append(h("div", { class: "hw-flow" + (r.first && i > 0 ? " gap" : "") }, [
          h("span", { class: "hw-badge" + cls, text: badge }),
          h("p", { html: '<span class="hw-open">' + open + "</span>" + (rest ? " " + rest : "") }),
        ]));
      });
      if (!rows.length) out.append(h("span", { class: "hw-empty", text: "Nothing to check yet." }));
      stats.set("n", String(rows.length));
      stats.set("ok", String(ok), ok ? "good" : "");
      stats.set("no", String(no), no ? "warn" : rows.length ? "good" : "");
      verdict.className = "verdict " + (no ? "warn" : rows.length ? "good" : "");
      verdict.innerHTML = !rows.length ? "Paste a paragraph to start."
        : no ? "<b>" + no + (no === 1 ? " sentence opens" : " sentences open") + " with new information.</b> Move something the reader already has to the front, and let the new thing come at the end. The first sentence of a paragraph is not checked: it states a new point."
        : "<b>Every sentence opens with something old.</b> Now check the ends: does each sentence finish on its new information?";
    }
    txt.onchange = update;
    update();
  }

  /* --- Orwell lint --- */
  function labLint(el) {
    const { controls, view } = PA.lab(el, {
      title: "Orwell's rules as a spotter",
      hint: "Paste a paragraph. The tool marks likely passives (rule 4), long words with a short alternative (rule 2), words you can probably cut (rule 3), stock phrases (rule 1), and sentences of more than " + LONG_SENTENCE + " words, which are hard to read aloud in one breath. Hover a mark for the suggestion. Every mark is a question: rule 6 says you decide.",
    });
    el.classList.add("wide");
    const SAMPLE = "In order to facilitate the detection of errors, a novel methodology was developed. It should be noted that the fuzzer was utilized in order to confirm the warnings that were reported by the static analysis. State-of-the-art tools were compared, and it was found that our approach is very fast. We basically leverage a large number of heuristics, and at the end of the day the results that were obtained demonstrate that the analysis is able to find numerous errors prior to the program being run, which is the holy grail of program analysis and which we think is really quite important for developers who do not have sufficient time.";
    const txt = PA.textInput(controls, { label: "Your text", value: SAMPLE, rows: 8 });
    const btns = PA.btnRow(controls);
    PA.button(btns, "Use the example", () => txt.set(SAMPLE));
    PA.button(btns, "Clear", () => txt.set(""));
    const legend = h("div", { class: "legend hw-legend" });
    [["passive", "Passive (rule 4)"], ["long", "Shorter word exists (rule 2)"], ["cut", "Can it go? (rule 3)"], ["cliche", "Stock phrase (rule 1)"], ["sent", "Over " + LONG_SENTENCE + " words"]]
      .forEach(([k, t]) => legend.append(h("span", null, [h("i", { class: k }), document.createTextNode(t)])));
    controls.append(legend);
    const stats = PA.stats(view, [{ key: "sent", label: "Sentences" }, { key: "passive", label: "Passive" }, { key: "long", label: "Long words" }, { key: "cut", label: "Cuttable" }, { key: "cliche", label: "Stock phrases" }, { key: "ls", label: "Long sentences" }]);
    const out = h("div", { class: "panel hw-out" });
    const verdict = h("div", { class: "verdict" });
    view.append(out, verdict);
    function update() {
      const ss = [];
      paragraphs(txt.value).forEach((p) => sentences(p).forEach((s) => ss.push(s)));
      const tot = { passive: 0, cliche: 0, long: 0, cut: 0 };
      let longS = 0;
      out.innerHTML = ss.map((s) => {
        const r = lint(s);
        Object.keys(tot).forEach((k) => (tot[k] += r.counts[k]));
        const n = wordCount(s), isLong = n > LONG_SENTENCE;
        if (isLong) longS++;
        return '<span class="hw-sent' + (isLong ? " long" : "") + '" title="' + n + ' words">' + markUp(s, r.ranges) + "</span>";
      }).join(" ") || '<span class="hw-empty">Nothing to check yet.</span>';
      const tone = (v) => (v ? "warn" : ss.length ? "good" : "");
      stats.set("sent", String(ss.length));
      stats.set("passive", String(tot.passive), tone(tot.passive));
      stats.set("long", String(tot.long), tone(tot.long));
      stats.set("cut", String(tot.cut), tone(tot.cut));
      stats.set("cliche", String(tot.cliche), tone(tot.cliche));
      stats.set("ls", String(longS), tone(longS));
      const any = tot.passive + tot.long + tot.cut + tot.cliche + longS;
      verdict.className = "verdict " + (any ? "warn" : ss.length ? "good" : "");
      verdict.innerHTML = !ss.length ? "Paste a paragraph to start."
        : any ? "<b>" + any + " things to look at.</b> For each passive, ask who did it. For each long word, try the short one. For each struck-through word, read the sentence without it. Then read the result aloud."
        : "<b>Nothing marked.</b> The tool only knows a short list of patterns, so read it aloud as well.";
    }
    txt.onchange = update;
    update();
  }

  /* --- Page budget --- */
  function labBudget(el) {
    const { controls, view } = PA.lab(el, {
      title: "Spend your ten pages",
      hint: "Give each part of the paper its pages. The first bar shows your paper against the course's limit of 10 pages (the appendix is not counted). The second bar weighs each part by the notes' reader counts, to show where the reading actually happens. The notes' upper ends add up to 12.5 pages before the abstract, so not every part can be at its maximum.",
    });
    el.classList.add("wide");
    controls.classList.add("hw-ctl");
    const LIMIT = 10;
    /* name, readers, suggested min and max (pages), slider min, max and start */
    const PARTS = [
      ["Title block and abstract", 1000, null, null, 0.25, 1, 0.5],
      ["Introduction", 100, 1, 2, 0.5, 3, 1.5],
      ["Key idea", 50, 2, 3, 0.5, 4, 2],
      ["Technical meat", 10, 3, 5, 1, 7, 4],
      ["Related work", 100, 1, 2, 0, 3, 1.5],
      ["Conclusion", 100, 0, 0.5, 0, 1.5, 0.5],
    ];
    const fmtPages = (v) => v + (v === 1 ? " page" : " pages");
    const sliders = PARTS.map((p) => PA.slider(controls, {
      label: p[0] + (p[2] != null ? ' <span class="hw-sub">(notes: ' + p[2] + " to " + p[3] + ")</span>" : ""),
      min: p[4], max: p[5], step: 0.25, value: p[6], fmt: fmtPages,
    }));
    const stats = PA.stats(view, [{ key: "total", label: "Total pages" }, { key: "left", label: "Against the limit of " + LIMIT }, { key: "front", label: "Reading on abstract and introduction" }]);
    const bars = h("div", { class: "hw-bars" });
    const tableWrap = h("div", { class: "table-wrap" });
    const verdict = h("div", { class: "verdict" });
    view.append(bars, tableWrap, verdict);
    const pct = (x) => Math.round(x * 100) + "%";
    function update() {
      const pages = sliders.map((s) => s.value);
      const total = PA.num(pages.reduce((a, b) => a + b, 0));
      const reading = pages.map((p, i) => p * PARTS[i][1]);
      const readTotal = reading.reduce((a, b) => a + b, 0) || 1;
      const scale = Math.max(total, LIMIT);
      const seg = (w, i, label) => (w > 0 ? '<div class="s' + i + '" style="width:' + w * 100 + '%" title="' + esc(PARTS[i][0]) + '">' + label + "</div>" : "");
      bars.innerHTML =
        '<div class="hw-bars-title">Your pages (dashed line: the 10 page limit)</div>' +
        '<div class="hw-pages">' + pages.map((p, i) => seg(p / scale, i, p)).join("") + '<span class="hw-limit" style="left:' + (LIMIT / scale) * 100 + '%"></span></div>' +
        '<div class="hw-bars-title">Where the reading goes (pages times readers)</div>' +
        '<div class="hw-pages">' + reading.map((r, i) => seg(r / readTotal, i, pct(r / readTotal))).join("") + "</div>";
      const t = h("table", { class: "dt" });
      t.innerHTML = '<thead><tr><th>Part</th><th class="num">Pages</th><th>Notes suggest</th><th class="num">Readers</th><th class="num">Share of pages</th><th class="num">Share of reading</th></tr></thead>';
      const tb = h("tbody");
      const off = [];
      PARTS.forEach((p, i) => {
        const low = p[2] != null && pages[i] < p[2], high = p[3] != null && pages[i] > p[3];
        if (low) off.push(p[0] + " is below the notes' " + p[2] + " to " + p[3] + " pages");
        if (high) off.push(p[0] + " is above the notes' " + p[2] + " to " + p[3] + " pages");
        tb.append(h("tr", { class: low || high ? "bad" : "" }, [
          h("td", { html: '<span class="hw-swatch s' + i + '"></span>' + esc(p[0]) }),
          h("td", { class: "num", text: String(pages[i]) }),
          h("td", { text: p[2] != null ? p[2] + " to " + p[3] + " pages" : "1 to 2 paragraphs" }),
          h("td", { class: "num", text: p[1].toLocaleString("en") }),
          h("td", { class: "num", text: pct(pages[i] / (total || 1)) }),
          h("td", { class: "num", text: pct(reading[i] / readTotal) }),
        ]));
      });
      t.append(tb);
      tableWrap.innerHTML = "";
      tableWrap.append(t);
      const diff = PA.num(total - LIMIT);
      const frontShare = (reading[0] + reading[1]) / readTotal;
      stats.set("total", String(total), diff > 0 ? "bad" : "good");
      stats.set("left", diff > 0 ? diff + " over" : diff < 0 ? -diff + " left" : "exactly full", diff > 0 ? "bad" : "good");
      stats.set("front", pct(frontShare));
      verdict.className = "verdict " + (diff > 0 ? "bad" : off.length ? "warn" : "good");
      verdict.innerHTML = (diff > 0 ? "<b>" + fmtPages(diff) + " over the limit.</b> " : diff < 0 ? "<b>" + fmtPages(-diff) + " left.</b> " : "<b>Exactly 10 pages.</b> ") +
        (off.length ? off.join(". ") + ". " : "") +
        "The abstract and introduction take " + pct((pages[0] + pages[1]) / (total || 1)) + " of your pages and " + pct(frontShare) + " of the reading; the technical meat takes " +
        pct(pages[3] / (total || 1)) + " of the pages and " + pct(reading[3] / readTotal) + " of the reading. The reader counts are the notes' rough orders of magnitude, so read the second bar as a shape, not a measurement.";
    }
    sliders.forEach((s) => (s.onchange = update));
    update();
  }

  /* --- Title check --- */
  function labTitle(el) {
    const { controls, view } = PA.lab(el, {
      title: "Check a title",
      hint: "Type the title of your paper, or load one from the notes. The four checks are this page's reading of the notes' good and bad titles: no empty labels, enough words to name a goal and a technique, keywords people recognise, and a word that says how.",
    });
    const TITLES = [
      "Test Case Selection using Static Call-Graph Analysis",
      "Testing Static Analysis using LLM-Synthesized Code",
      "Confirming Static Analysis Results using Directed Dynamic Analysis",
      "Project 10",
      "Group 10",
      "Program Analysis",
      "Testcase Prediction",
    ];
    const txt = PA.textInput(controls, { label: "Your title", value: TITLES[6] });
    const pick = PA.select(controls, { label: "Or load a title from the notes", options: [["", "Choose a title"]].concat(TITLES.map((t, i) => [String(i), (i < 3 ? "Good: " : "Bad: ") + t])), value: "6" });
    const checks = h("div");
    const pills = h("div", { class: "hw-pills" });
    const verdict = h("div", { class: "verdict" });
    view.append(h("div", { class: "panel-title", text: "Checks" }), checks, h("div", { class: "panel-title", text: "Keywords found" }), pills, verdict);
    function update() {
      const t = txt.value.trim();
      const r = titleCheck(t);
      checks.innerHTML = "";
      checks.append(checkList(r.checks));
      pills.innerHTML = "";
      if (r.found.length) r.found.forEach((k) => pills.append(h("span", { class: "pill info", text: k })));
      else pills.append(h("span", { class: "hw-empty", text: "none" }));
      const failed = r.checks.filter((c) => !c[0]).length;
      verdict.className = "verdict " + (!t ? "" : failed ? "warn" : "good");
      verdict.innerHTML = !t ? "Type a title to start."
        : failed ? "<b>" + failed + " of 4 checks fail.</b> Try the shape of the notes' good titles: what the paper achieves, using which technique."
        : "<b>The title names a goal and a technique.</b> Now show it to someone outside your group and ask what they expect the paper to be about.";
    }
    txt.onchange = update;
    pick.onchange = () => { if (pick.value !== "") txt.set(TITLES[Number(pick.value)]); };
    update();
  }

  /* --- CGIE sorter --- */
  function labCgie(el) {
    const { controls, view } = PA.lab(el, {
      title: "Which part of CGIE is this sentence?",
      hint: "The sentences of an abstract, in shuffled order. Decide for each whether it is Context, Gap, Innovation or Evaluation. When all are placed, the abstract is put back together.",
    });
    el.classList.add("wide");
    controls.classList.add("hw-ctl");
    const SETS = {
      notes: [
        ["The regression test suites of large software projects can contain thousands of tests.", "c", "It sets the scene with something the reader recognises. No solution is mentioned yet."],
        ["Running all of these tests can take multiple days.", "c", "Still the scene: this is what makes it a problem."],
        ["Selecting which tests to run is therefore crucial to maintain developer productivity.", "c", "The context ends by stating the problem the paper is about. Nothing has been said about how people handle it today."],
        ["Currently, developers manually select which tests to run after a change.", "g", "\"Currently\" introduces the current approach, which the next sentence finds lacking."],
        ["This is inefficient and error-prone.", "g", "Why the current approach does not solve the problem completely."],
        ["In this paper, we use syntactic static analysis and information logged in an initial run of the test-suite to predict which tests might have changed.", "i", "\"In this paper, we\" is the hinge from the world to the authors' idea."],
        ["Our key insight is ...", "i", "It names the one idea that sets the work apart."],
        ["In a case study, we ran our approach on Maven, which has 8323 tests.", "e", "How it was shown to work: on what, and on how much."],
        ["Over the last 300 commits we were able to correctly predict 98 % of the changed tests, and were able to on average save 23.2 minutes of test time per commit.", "e", "The evidence, with numbers."],
      ],
      second: [
        ["Static analyses warn about possible errors, such as a division by zero, before a program runs.", "c", "The scene: what exists and what it is for."],
        ["Developers act on these warnings only if most of them are real.", "c", "Why the reader should care. It still says nothing about what is missing."],
        ["A sound abstract interpreter over intervals also warns about divisions that can never fail, because it loses the relation between variables.", "g", "A shortcoming of a current approach, with its cause."],
        ["A fuzzer could confirm a warning with a failing input, but random inputs rarely reach the instruction the warning is about.", "g", "The obvious alternative, and why it does not close the gap either."],
        ["In this paper, we direct a coverage-guided fuzzer with the warnings of the static analysis: it keeps an input only if the input gets closer to an instruction with a warning.", "i", "\"In this paper, we\": the idea."],
        ["Our key insight is that a warning already says where to look, so the fuzzer does not have to search the whole program.", "i", "The one idea to remember."],
        ["On a benchmark of 200 small Java methods, the directed fuzzer confirmed 41 of 60 warnings within one second each, against 17 for the undirected fuzzer.", "e", "Evidence with numbers, and a comparison with a baseline. (The numbers are made up for this exercise.)"],
      ],
    };
    const LABELS = [["c", "Context"], ["g", "Gap"], ["i", "Innovation"], ["e", "Evaluation"]];
    const NAMES = { c: "Context", g: "Gap", i: "Innovation", e: "Evaluation" };
    const MEANING = {
      c: "The context is about the world: what the reader needs to know to care about the problem. It mentions neither the shortcomings of current approaches nor your idea.",
      g: "The gap says why current approaches do not solve the problem completely.",
      i: "The innovation is what you do and what sets it apart. Look for \"we\" and for the idea itself.",
      e: "The evaluation is evidence: what you ran it on, and what came out, with numbers.",
    };
    const which = PA.seg(controls, { label: "Abstract", options: [["notes", "The notes' example"], ["second", "A second example"]], value: "notes" });
    const btns = PA.btnRow(controls);
    let seed = 7;
    PA.button(btns, "Shuffle and restart", () => { seed++; start(); });
    const stats = PA.stats(view, [{ key: "done", label: "Placed" }, { key: "first", label: "Right on first try" }]);
    const box = h("div", { class: "hw-drill" });
    const done = h("div");
    view.append(box, done);
    function start() {
      const items = SETS[which.value];
      const rand = PA.rng(seed * 31 + (which.value === "notes" ? 1 : 2));
      const order = items.map((_, i) => i);
      for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); const t = order[i]; order[i] = order[j]; order[j] = t; }
      drill(box, order.map((i) => items[i]), LABELS, MEANING, (state) => {
        const solved = state.filter((s) => s.solved).length, first = state.filter((s) => s.first === true).length;
        stats.set("done", solved + " / " + items.length, solved === items.length ? "good" : "");
        stats.set("first", String(first));
        done.innerHTML = "";
        if (solved === items.length) {
          let html = "", prev = null;
          items.forEach((it) => {
            if (it[1] !== prev) {
              html += (prev ? "</span> " : "") + '<span class="cg cg-' + it[1] + '"><em>(' + NAMES[it[1]] + ")</em> ";
              prev = it[1];
            } else html += " ";
            html += esc(it[0]);
          });
          done.append(
            h("div", { class: "panel-title", text: "The abstract, back in order" }),
            h("div", { class: "panel hw-assembled", html: html + "</span>" }),
            h("div", { class: "verdict good", html: "<b>All placed.</b> Notice the order: the world, what is wrong with it, the idea, the evidence." + (which.value === "second" ? " This second abstract and its numbers are invented for this page." : "") })
          );
        }
      });
    }
    which.onchange = start;
    start();
  }

  /* --- Introduction checklist --- */
  function labIntro(el) {
    const { controls, view } = PA.lab(el, {
      title: "Does your introduction have everything?",
      hint: "Paste your introduction as plain text or LaTeX. The tool looks for signs of the parts the notes ask for. It matches words and commands, so it can be fooled in both directions: a tick means \"something like this is there\", not \"this is good\".",
    });
    el.classList.add("wide");
    const SAMPLE = [
      "The regression test suites of large software projects can contain thousands of tests, and running all of them can take days. Developers therefore select tests by hand after each change, which is inefficient and error-prone [4, 7].",
      "Consider the change in Listing 1. It renames one local variable in one method, and still all 8323 tests of the project run again.",
      "In this paper, we use a syntactic analysis of each commit, together with the log of one full test run, to predict which tests a change can affect. Figure 1 gives an overview of the approach.",
      "On the last 300 commits of Maven, we predicted 98% of the changed tests and saved 23.2 minutes of test time per commit on average.",
      "In summary, we make the following contributions:\n- a syntactic analysis that maps a commit to the tests it can affect (Section 3),\n- a case study on 300 commits of Maven (Section 6).",
    ].join("\n\n");
    const txt = PA.textInput(controls, { label: "Your introduction", value: SAMPLE, rows: 12 });
    const btns = PA.btnRow(controls);
    PA.button(btns, "Use the example", () => txt.set(SAMPLE));
    PA.button(btns, "Clear", () => txt.set(""));
    const stats = PA.stats(view, [{ key: "ok", label: "Checks passed" }, { key: "words", label: "Words" }, { key: "par", label: "Paragraphs" }]);
    const checks = h("div");
    const verdict = h("div", { class: "verdict" });
    view.append(checks, verdict);
    function update() {
      const t = txt.value;
      const items = introCheck(t);
      const ok = items.filter((c) => c[0]).length;
      checks.innerHTML = "";
      checks.append(checkList(items));
      stats.set("ok", ok + " / " + items.length, !t.trim() ? "" : ok === items.length ? "good" : "warn");
      stats.set("words", String(wordCount(t)));
      stats.set("par", String(paragraphs(t).length));
      verdict.className = "verdict " + (!t.trim() ? "" : ok === items.length ? "good" : "warn");
      verdict.innerHTML = !t.trim() ? "Paste an introduction to start."
        : ok === items.length ? "<b>All the parts seem to be there.</b> Now check the order (context, gap, innovation, evaluation, contributions) and run the skim test of topic 02 on it. The example is the notes' abstract, extended with invented details."
        : "<b>" + (items.length - ok) + " of " + items.length + " parts not found.</b> Check whether they are missing or only worded in a way the tool does not recognise.";
    }
    txt.onchange = update;
    update();
  }

  /* --- Threats to validity --- */
  function labThreats(el) {
    const { view } = PA.lab(el, {
      title: "Internal or external?",
      hint: "Six sentences from threats to validity sections. For each, decide whether it threatens internal validity (the measurement itself may be wrong) or external validity (the result may not hold outside the experiment). The first three are the notes' own examples.",
    });
    el.classList.add("wide");
    const ITEMS = [
      ["We tried to keep our system under test as quiet as possible, but laptops are inherently noisy.", "int", "Noise can make the measured times wrong for this very experiment. The notes' remedy: take multiple measurements over time."],
      ["Our experiment was run on a small set of Java benchmarks.", "ext", "The numbers may be right for these benchmarks and still not generalise to other languages or other uses of Java."],
      ["The implementations were both done by us; better implementations might exist that invalidate our results.", "ext", "The notes file this under external: the comparison holds for these two implementations, and may not carry over to others."],
      ["We ran every configuration once, and the fuzzer chooses its inputs at random.", "int", "Another seed could give other numbers for the same experiment. Repeat the runs and analyse the variation."],
      ["All methods in our benchmark are shorter than 30 lines and none of them allocates objects.", "ext", "A limit of the scope: nothing is known about longer methods or about code with objects."],
      ["We labelled the expected outcome of each new benchmark method by hand, and may have labelled some wrongly.", "int", "If the reference answers are wrong, the precision we report is wrong, on exactly the data we used."],
    ];
    const MEANING = {
      int: "Internal validity is about measuring errors inside your experiment that might have made your analysis of it wrong. Here the measurement can be right, and the question is how far it reaches.",
      ext: "External validity is about the scope of the experiment limiting what you may infer. Here the doubt is about the measurement itself.",
    };
    const stats = PA.stats(view, [{ key: "done", label: "Classified" }, { key: "first", label: "Right on first try" }]);
    const box = h("div", { class: "hw-drill" });
    const verdict = h("div", { class: "verdict" });
    view.append(box, verdict);
    drill(box, ITEMS, [["int", "Internal"], ["ext", "External"]], MEANING, (state) => {
      const solved = state.filter((s) => s.solved).length, first = state.filter((s) => s.first === true).length;
      stats.set("done", solved + " / " + ITEMS.length, solved === ITEMS.length ? "good" : "");
      stats.set("first", String(first));
      verdict.className = "verdict" + (solved === ITEMS.length ? " good" : "");
      verdict.innerHTML = solved === ITEMS.length
        ? "<b>Done.</b> Two questions sort every threat: did we measure this right (internal), and does it also hold elsewhere (external)? In your paper, follow each threat with what you did about it."
        : "Ask of each sentence: is the doubt about the measurement, or about how far the result reaches?";
    });
  }

  /* =====================================================================
     Boot
     ===================================================================== */
  const qn = Object.values(QUIZ).reduce((a, b) => a + b.length, 0);
  document.querySelectorAll("[data-qcount]").forEach((e) => (e.textContent = qn + " questions"));

  PA.boot("how-to-write-a-paper", { skim: labSkim, flow: labFlow, lint: labLint, budget: labBudget, title: labTitle, cgie: labCgie, intro: labIntro, threats: labThreats }, QUIZ);
})();
