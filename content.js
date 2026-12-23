/*
  ============================================================
  ALL YOUR CONTENT LIVES HERE. Edit this file only.
  ============================================================

  For each riddle:
    question   – the riddle text (use \n for a line break)
    answers    – every answer you accept. Capitals, punctuation, umlauts
                 and leading "a / an / the / der / die / das / ein / eine"
                 are ignored automatically, so "The Cheese!" matches "cheese".
    hint       – optional; leave "" for no hint button
    title      – heading of this story chapter
    story      – the story part unlocked by this riddle. Blank lines start
                 a new paragraph.
    comic      – path to the comic image (put images in the comics/ folder)
    comicAlt   – short description of the comic, for screen readers

  The texts below are PLACEHOLDERS – replace them with your own.
*/

window.SITE = {
  title: "Mäuserätsel",
  tagline: "Es waren einmal zwei kleine Mäuse, die kleine Maus und die noch kleinere Maus ... und es war der Morgen des 24. Dezembers. Die " +
      "KM war schon ganz aufgeregt, weil sie sich schon so auf Mausnachten freute. " +
      "Als sie aufstand, hörte sie neben sich ein leises Kichern \"hihihi...\". Sie drehte sich zur NKM rüber, die bereits wach im Bett neben " +
      "ihr lag. Das war sehr komisch. Es passierte praktisch nie, dass die NKM vor der KM aufstand. Die KM wusste sofort, dass die NKM etwas im " +
      "Schilde führen musste. Also tat sie, als würde sie noch schlafen, drehte sich mit zuen Augen und laut schnarchend Richtung NKM (um ihren Popo " +
      "vor Angriffen in Schutz zu bringen...) und tat weiter so, als würde sie schlafen, die augen nur einen Spalt offen, um die NKM zu beobachten. Aber die NKM tat nichts außer Kichern. Kein Zwick- oder Beißangriff, kein Weglaufen oder Käse essen, keine " +
      "Wasserspritzflaschen oder Kitzelfedern in Sicht. Die KM wurde skeptisch. Führte die NKM vielleicht doch gar nichts im " +
      "Schilde? Nein, das Kichern war unverkennbar, die NKM musste etwas geplant haben. Aber was? Die KM öffnete die Augen und " +
      "sagte:\n \"Na gut, NKM, attackier mich schnell, damit es vorbei ist.\" \n" +
      "\"hu?\" sagte die NKM. \n" +
      "\"Willst du mich nicht attackieren?\" Die KM war sich noch nicht sicher, ob sie der NKM trauen konnte. \n" +
      "\"Oh, ich?\" Sagte die NKM, aber die KM hörte in ihrer Stimme einen kichernden Unterton. \"Ich würde dich doch nicht " +
      "angreifen, nein, nein, sowas mach ich nicht... hihihi\" \n" +
      "Doch da entdeckte die KM aus dem Augenwinkel schon, was die NKM gemacht hatte. Durch die offene Mäuseschlafzimmertür " +
      "konnte sie sehen, dass alle Mausnachstsgeschenke, die sie so mühevoll verpackt hatte, und der Mausnachtsbaum, den sie " +
      "noch viel mühevoller geschmückt hatte, weg waren.\n" +
      "\"NKM!\" Die KM war außer sich vor Wut. \"WAS HAST DU SCHON WIEDER ANGESTELLT?\"\n" +
      "Doch die NKM kicherte nur und sagte: \"Oh, wie schön, dass du wach bist KM, wie ich sehe, hast du bereits gesehen, " +
      "dass ich alle Geschenke versteckt habe,\" sie lächelte verschmitzt, als die KM die Couch anhob, um drunter zu schauen \"nein, " +
      "nein, Suchen hat keinen Zweck, KM. Die Geschenke sind an einem geheimen, sicheren Ort, ebenso der Baum und die kleine Ameise Alonso... " +
      "Es gibt nur einen Weg, um sie wieder zu bekommen. Du musst meine Fragen beantworten.\"\n" +
      "\"Nicht schon wieder, NKM,\" die KM schnaufte \"deine Lieblingsfarbe ist grün, dein Lieblingskäse Gruyere und am liebsten hast du mich, " +
      "sie schaute die NKM genervt an \"kannst du mir jetzt sagen, wo du alles versteckt hast, bitte?\"\n" +
      "\"Ach Maus, nei nein, so leicht wird das heute nicht. Ich habe drei Rätsel für dich vorbereitet.",
  mascotSays: "Hullo! Jedes Rätsel schaltet einen neuen Comic und einen neuen Teil der Mäusegeschichte frei! ",
  // The ending of the story, shown in a box on the ending screen (above the title).
  // Use \n for a line break and \n\n for a new paragraph.
  finaleStory: "Aber als die KM das Geschenk öffnen wollte, kam die NKM angeflogen und riss es ihr aus der Hand. \"NEIN!\" Sie schaute plötzlich noch viel kleiner aus als sonst. \n" +
      "\"Das ist mein Mausnachtsgeschenk für dich, Maus...,\" sie rieb mit ihren Füßen im Boden herum, \"ich hoffe, es gefällt dir, aber ich glaub, ich muss das zuerst erklären.\" " +
      "Jetzt zog die KM ihre Oberlippe hoch und zeigte ihre Mäusezähne. \n" +
      "\"Weißt du... manchmal wenn du arbeiten bist, will ich dir sagen, wie lieb ich dich habe... Oder wie mausig ich gerade bin, oder wie ich mich fühle. Und oft kann ich das gar nicht so gut " +
      "ausdrücken. Oft wünsche ich mir, dass du mich in dem Moment sehen könntest, damit du siehst, wie mausig ich gerade bin ... verstehst du?\" \n" +
      "Die Km verstand nicht wirklich, was die NKM sagen wollte. \n" +
      "\"Du darfst jetzt aufmachen.\" \n" +
      "\"Oh aber... davor noch... Ich habe versucht, für jede Situation eines zu machen... Ich hab mir gedacht, du kannst dir immer einfach ein Bild von mir anschauen, dann weißt du immer, wie es mir geht und siehst, wie mausig ich bin, auch " +
      "wenn du mich gerade gar nicht wirklich siehst. Und ich hab alle Bilder zweimal gemacht, damit auch ich sehen kann, wie mausig du bist.\" \n" +
      "Die KM war nun noch verwirrter.",
  finaleTitle: "ENDE?",
  finaleText: "",
  // Optional button on the ending screen. Leave finaleLink "" for no button.
  finaleLinkText: "Sie machte das Geschenk auf...",
  finaleLink: "https://signal.art/addstickers/#pack_id=fd4341ea41c953b725a7020ef6084b58&pack_key=53f96beaf3f2e3e32b140b445a907664192714a86cc98ced41e8ce9c7039e02a",

  // Burst words shown when a riddle is solved, used in this order
  // (after the last one it starts again from the first).
  // A single riddle can have its own word instead:  burst: "…",
  bursts: ["Schlaus", "oh, wow", "hihihi"],

  riddles: [
    {
      question: "Die KM hat 100g, die Ameise Alonso und NKM jeweils 50g. Sie wollen über den Fluss fahren, aber ihr Nussschalenboot trägt höchstens 100g. Wie viele Fahrten brauchen die drei mindestens, um über den Fluss zu kommen?",
      answers: ["5", "fünf", "Fünf"],
      hint: "Die NKM / AA müssen alleine fahren.",
      title: "1",
      story: "\"Tststs... Das macht gar nichts,\" sagte die NKM, aber man konnte ihr ansehen, dass sie es nur halb ernst meinte. \"Das war erst das erste Rätsel,\" sie zog die Oberlippe in die Höhe und zeigte ihre noch kleineren Zähne. " +
          "\"Die anderen Rätsel sind viel schwieriger... Und ich sag dir sicher nicht, wo die Mondmaus und ich alles versteckt haben, bevor du nicht alle Rätsel gelöst hast. Nicht einmal wenn du mich kitzelst.\" Ihr Wille schien eisern, " +
          "ihr Geist hölzern. \n" +
          "\"Die Mondmaus hat die also dabei geholfen?\" Die KM war sichtbar erzürnt. " +
          "\"Nein! Das darfst du gar nicht wissen!\" Die NKM lief schnell weg, als die KM auf die Mulde im Bett schaute, in die gerade noch die NKM gekuschelt war, fand sie einen Zettel, darauf stand (mit unzähligen Rechtschreibfehlern, aber" +
          "unverkennbar in der Hand ... \"Schrift\" der NKM):",
      comic: "comics/comic1.png",
      comicAlt: "Comic 1"
    },
    {
      question: "1.\tEs gibt fünf Häuser mit je einer anderen Farbe.\n" +
          "2.\tIn jedem Haus wohnt eine Maus aus einem anderen Wald.\n" +
          "3.\tJede Maus bevorzugt ein bestimmtes Getränk, isst eine bestimmte Käsesorte und ist mit einem anderen Tier befreundet.\n" +
          "4.\tKeine der fünf Mäuse trinkt das gleiche Getränk, isst den gleichen Käse oder ist mit dem gleichen Tier befreundet, wie ihre Nachbarsmaus.\n" +
          "Frage: \n" +
          "Wer ist mit dem Fisch befreundet?\n" +
          "Die Hinweise:\n" +
          "– Die Waldmaus lebt im roten Haus.\n" +
          "– Die Meermaus ist mit dem Hund befreundet.\n" +
          "– Die Strandmaus trinkt gerne Tee.\n" +
          "– Das grüne Haus steht direkt links vom weißen Haus.\n" +
          "– Die Maus im grünen Hauses trinkt Kaffee.\n" +
          "– Die Maus, die Gruyere isst, ist mit dem Vogel befreundet.\n" +
          "– Die Maus im mittleren Haus trinkt Milch.\n" +
          "– Die Maus im gelben Haus isst Mozzarella.\n" +
          "– Die Bergmaus wohnt im ersten Haus.\n" +
          "– Die Maus, die Gouda isst, wohnt neben der Maus, die mit der Katze befreundet ist.\n" +
          "– Die Maus, die mit dem Pferd befreundet ist, wohnt neben der Maus, die Mozzarella isst.\n" +
          "– Die Maus, die alte Hexe isst, trinkt gerne Bier.\n" +
          "– Die Bergmaus wohnt neben dem blauen Haus.\n" +
          "– Die Mäusewaldmaus isst rote Hexe.\n" +
          "– Die Gouda essende Maus hat eine Nachbarsmaus, die Wasser trinkt.\n" +
          "" +
          "Wer ist mit dem Fisch befreundet?",
      // clicking a line of this riddle crosses it out (and clicking again undoes it)
      strikeLines: true,
      answers: ["Mäusewaldmaus", "die Mäusewaldmaus", "mäusewaldmaus", "die Maus aus dem Mäusewald"],
      hint: "Zeichne die Häuser auf.",
      title: "2",
      story: "Nun wurden die Augen der NKM sehr groß. \"Oh nein oh nein, oh je oh je!\" Sie hatte zwei Wochen an diesem Rätsel " +
          "gesessen... Es war beinahe das schwerste Rätsel, dass sie sich je ausgedacht hatte. Übertroffen nur vom nächsten Rätsel, dass sie der KM " +
          "nun zugegeben etwas nervös auf einen Zettel gekritzelt zuschob. " +
          "\"Aber das Rätsel ist so schwer, dass ich selbst nicht weiß, ob ich es lösen kann...\"",
      comic: "comics/comic2.png",
      comicAlt: "Comic 2"
    },
    {
      question: "In einer Höhle leben 1000 Mäuse.\n" +
          "Die Mäuse können auf keinerlei Art und Weise miteinander kommunizieren und sich selbst (bspw. in Spiegeln) nicht sehen. Sie sehen die anderen Mäuse 3x täglich zu den Mahlzeiten.\n" +
          "Eines Tages kommt eine Ameise und verkündet: „Unter euch ist eine Mäusekrankheit! Einige von euch haben einen roten Punkt auf der Stirn. Jeder, der 100%ig sicher weiß, dass er einen Punkt auf der Stirn hat, bekommt 1-2 Stunden später Bauchweh.“\n" +
          "Am 14. Tag haben ein paar Mäuse Bauchweh.\n" +
          "Wie viele? \n",
      answers: ["40", "41", "43"],
      hint: "Die Antwort ändert sich mit der Tageszeit des 14. Tages.",
      title: "3",
      story: "\"NEIN! OH NEIN! OH NEIN OH NEIN!\" Die NKM lief schreiend durch die Mäusehöhle. In diesem Moment kam die Mondmaus aus dem Schrank, in dem sie sich versteckt hatte. " +
          "\"Das ist dann wohl mein Stichwort. Hallo, KM, tut mir leid, dass ich der NKM geholfen hab, sie hat gesagt, sie wünscht es sich zu Mausnachten...\" Die NKM lief noch immer panisch schreiend durch die Höhle. " +
          "\"Ich hab den Baum, die Deko und die Geschenke in mein UFO eingeladen. Es steht hinter dem Mäusebaum versteckt, komm, hilf mir tragen...\" \n" +
          "Die Mondmaus und KM trugen also alle Weihnachtsdeko und Geschenke wieder in die Mäusehöhle. Beim Räumen fiel der KM ein Geschenk auf, das die nicht selbst unter den Baum gelegt hatte.",
      comic: "comics/comic3.png",
      comicAlt: "Comic 3"
    }
  ]
};
