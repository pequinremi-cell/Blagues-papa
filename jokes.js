var jokes = [
  {
    "q": "Alzheimer possède plusieurs avantages : 1. On peut aller chercher les œufs de Pâques qu'on a nous même cachés.",
    "a": "2. On rencontre de nouvelles personnes chaque jour.  3. On peut aller chercher les œufs de Pâques qu'on a nous-même cachés.",
    "type": "dark"
  },
  {
    "q": "Ce matin, en voulant m'habiller, le bouton de ma chemise m'est resté dans les mains. En voulant mettre mes chaussures, mon lacet m'est resté dans les mains.",
    "a": "Je me suis dit \"Vaut mieux pas que j'aille pisser\"",
    "type": "global"
  },
  {
    "q": "C'est un enfant qui écrit sa lettre au Père Noël : \"Cher Père Noël. Pour Noël, je veux une petite soeur.\"",
    "a": "Le Père Noël lui renvoya une lettre, lui disant : \"Pas de problème, amène moi ta mère et on vas s'arranger.\"",
    "type": "dark"
  },
  {
    "q": "Une Porsche double un fermier en tracteur en disant : « Pousse-toi, j'ai 200 chevaux sous le capot ! »",
    "a": "Plus tard, le fermier retrouve la Porsche dans une mare et dit : « Alors, on donne à boire aux bêtes ? »",
    "type": "global"
  },
  {
    "q": "Dans le métro, une femme sent qu'un homme lui met la main sur la cuisse. Elle se retourne et lui dit : - Vous ne pourriez pas mettre votre main ailleurs ?",
    "a": "- J'y ai pensé, mais je n'osais pas...",
    "type": "limit"
  },
  {
    "q": "Un homme à l'hôpital dit à son infirmière : Vous êtes mon infirmière préférée, voudriez-vous passer me voir quand je serai sorti de l'hôpital ?",
    "a": "Je suis désolée, mais j'ai horreur des cimetières !",
    "type": "dark"
  },
  {
    "q": "Maman, pourquoi tu reprends ma température dans ma bouche ? Tu l'as déjà prise dans mon derrière, il y a 10 minutes !",
    "a": "Je sais mon chéri, mais cette fois, c'est juste pour nettoyer le thermomètre.",
    "type": "dark"
  },
  {
    "q": "Un médecin félicite le mari d'un couple pour le nouveau-né. La femme demande au médecin pourquoi elle n'est pas félicitée.",
    "a": "Quand un plat est réussi, on félicite le cuisinier pas le four !",
    "type": "beauf"
  },
  {
    "q": "Une personne appelle la police pour leur dire que deux filles se battaient pour lui. La police lui demande donc quel est le problème.",
    "a": "Le garçon répond : \"C'est la moche qui gagne !\"",
    "type": "beauf"
  },
  {
    "q": "A la maternité un nouveau père tout content demande à l'infirmière : Vous trouvez que mon fils me ressemble ?",
    "a": "Oui, mais c’est pas grave, l’essentiel c’est qu’il soit en bonne santé !",
    "type": "beauf"
  },
  {
    "q": "Deux blondes discutent : Dis, tu as revu Nathalie depuis tout ce temps ? Oh... Tu ne savais pas ? Elle est morte...",
    "a": "Ah bien tant mieux... j'ai cru qu'elle était fâchée avec moi !",
    "type": "blondes"
  },
  {
    "q": "Tout à l'heure un policier m'a arrêté et m'a dit \"Papier\".",
    "a": "J'ai répondu \"Ciseaux\", j'ai gagné et j'ai accéléré. Depuis 35 minutes, il me poursuit... je pense qu'il veut une revanche.",
    "type": "dark"
  },
  {
    "q": "C’est un homme à table avec sa femme. Il lui dit : Tu vas plus me voir pendant 5 minutes. Elle lui demande, pourquoi ? Il lui répondit :",
    "a": "Parce que je vais t’enculer.",
    "type": "limit"
  },
  {
    "q": "La joie la plus profonde du développeur qui travaille sur un projet depuis plusieurs heures...",
    "a": "... c'est quand le message d'erreur qu'il obtient est différent du précédent.",
    "type": "dev"
  },
  {
    "q": "Un homme demande à une femme son métier, la femme lui répond « Je suis pro. » L’homme répond « Pro ? Dans quel domaine ? »",
    "a": "La femme répliqua « Je suis pro stituée ! »",
    "type": "limit"
  },
  {
    "q": "En vieillissant, je me surprends à regretter toutes les personnes que j'ai perdu au fil des années.",
    "a": "Peut-être que guide de randonnée n'était pas un métier fait pour moi.",
    "type": "dark"
  },
  {
    "q": "Une blonde appelle son copain : \"Je n'arrive pas à démarrer la voiture !\"",
    "a": "Je te l'ai déjà dit cent fois que lorsque ce n'est pas moi qui conduis, tu dois te mettre à gauche !",
    "type": "blondes"
  },
  {
    "q": "Lorsqu'une consonne est suivie d'une voyelle entre 2 mots, on doit faire la liaison. Mais il y a des exceptions.",
    "a": "\"L'habit à papa\" et \"l'achat à maman\" par exemple.",
    "type": "beauf"
  },
  {
    "q": "Toto à son père : \"Dis papa, t'aurais pas deux euros pour un pauvre monsieur dans la rue ?\" Il lui demande pourquoi.",
    "a": "Depuis tout à l'heure il crie \"Glace à 2€\"...",
    "type": "global"
  },
  {
    "q": "Un homme dit à sa conjointe blonde : \"Chérie, tu n'as pas changé l'eau des poissons cette semaine !\"",
    "a": "Celle-ci répond : \"Mais chéri, ils n'ont pas fini de la boire !\"",
    "type": "blondes"
  },
  {
    "q": "Lundi : Pique-nique. Mardi : Pique-nique. Mercredi : Pique-nique. Jeudi : Pique-nique. Vendredi : Pique-nique. Samedi : Pique-nique",
    "a": "Dimanche, Pique se repose.",
    "type": "limit"
  },
  {
    "q": "Quand Chuck Norris joue à GTA, il tue plein de gangsters, obtient les 5 étoiles, braque une banque et brasse des millions d'euros.",
    "a": "Ensuite, il allume la PS4.",
    "type": "global"
  },
  {
    "q": "Il y a toujours un truc qui me remonte le moral et c'est : \"le bonheur des uns fait le malheur des autres\"...",
    "a": "... et c'est pour ça que je suis toujours heureux.",
    "type": "global"
  },
  {
    "q": "Dans un hôpital, deux fous jouent aux cartes. Soudain, une infirmière arrive avec une seringue. L'un des deux fous s'écrie :",
    "a": "Tiens, voilà la dame de pique !",
    "type": "global"
  },
  {
    "q": "Guillaume enlève tes doigts du nez de grand-père ! Guillaume, laisse grand-père tranquille !",
    "a": "Guillaume, dernier avertissement, arrête ou je referme le cercueil.",
    "type": "dark"
  },
  {
    "q": "Chaque semaine, les fonctionnaires se donnent à 100 % dans leur travail :",
    "a": "10 % le lundi, 40 % le mardi, 25 % le mercredi, 20 % le jeudi et enfin 5 % le vendredi !",
    "type": "global"
  },
  {
    "q": "Lorsqu'une consonne suit une voyelle entre 2 mots. On doit faire la liaison. Mais il y a des exceptions.",
    "a": "\"L'habit à papa\" et \"l'achat à maman\" par exemple.",
    "type": "beauf"
  },
  {
    "q": "Que dire à une blonde installée en première classe d'un avion allant à Paris refusant d'aller en seconde classe ?",
    "a": "\"La première classe ne va pas à Paris.\"",
    "type": "blondes"
  },
  {
    "q": "Quel est le point commun entre une bouteille de vin de 8 mois et une enfant de 8 ans ?",
    "a": "Les deux se gardent à la cave en attendant qu'elles deviennent bonnes !",
    "type": "dark"
  },
  {
    "q": "Quelle est la différence entre un wagon rempli de balles de ping pong et un wagon rempli de juifs ?",
    "a": "Il y en a un qu'on ne peut pas décharger à la fourche.",
    "type": "dark"
  },
  {
    "q": "Quelle est la différence entre un catcheur et un développeur JavaScript ?",
    "a": "Le catcheur fait des techniques de catch et le développeur fait des .catch techniques",
    "type": "dev"
  },
  {
    "q": "C'est l'histoire de deux personnes qui s'aiment dans le Nord. La femme dit à l'homme \"T'es comme un frère pour moi\".",
    "a": "Il répondit : \"Je sais sœurette\".",
    "type": "dark"
  },
  {
    "q": "L'eau résout vraiment tout les problèmes. Tu veux maigrir ? Bois de l'eau. Tu veux une belle peau ? Bois de l'eau.",
    "a": "Tu n'aimes pas quelqu'un ? Noie le.",
    "type": "dark"
  },
  {
    "q": "Quelle est la différence entre un zèbre et un barman ?",
    "a": "Le zèbre a des barres autour de son trou du cul, alors que le barman a des trous du cul autour de son bar.",
    "type": "beauf"
  },
  {
    "q": "Hitler se rend à Auschwitz et va voir une petite fille. - Bonjour, ma petite, quel âge as-tu ? - J'aurai 8 ans demain !",
    "a": "C'est bien d'être optimiste.",
    "type": "dark"
  },
  {
    "q": "Une fillette est retrouvée égorgée dans la rue… L'enquêteur questionne le légiste : Elle a été violée ?",
    "a": "Non pas encore, j'attendais votre autorisation.",
    "type": "dark"
  },
  {
    "q": "Quel est le point commun entre une bière congelée, une pizza carbonisées et une femme enceinte ?",
    "a": "Pour chaque cas c'est un homme qui la sortie trop tard.",
    "type": "beauf"
  },
  {
    "q": "Pourquoi les échecs est un jeu encore très populaire ?",
    "a": "Car c'est un des seuls où l'on peut faire se battre des blancs contre des noirs sans être sanctionné.",
    "type": "dark"
  },
  {
    "q": "Un chômeur confie à son conseiller Pôle Emploi :  - Je déteste qu'on parle derrière mon dos !",
    "a": "- Dommage, j'avais un poste de taxi à vous proposer...",
    "type": "global"
  },
  {
    "q": "2 militaires discutent : \"Pourquoi tu t'es engagé ?\". Je suis célibataire et j'aime la guerre, et toi ?",
    "a": "Je suis marié et je voulais avoir la paix.",
    "type": "beauf"
  },
  {
    "q": "J'ai acheté une rappe à fromage pour mon ami aveugle à son anniversaire.",
    "a": "Il m'a dit plus tard que c'était le livre le plus violent qu'il ait jamais lu !",
    "type": "dark"
  },
  {
    "q": "Un homme se rend sur un site proposant des conseils concernant la perte du poids.",
    "a": "Dès son arrivée sur le site, on lui demande s'il veut des cookies...",
    "type": "global"
  },
  {
    "q": "Un enfant juif dans un camp de concentration joue avec de la poussière. Un garde s’approche et dit...",
    "a": "Eh bien alors ? On joue avec papa et maman ?",
    "type": "dark"
  },
  {
    "q": "Quel est le point commun entre un camp de concentration et une maison de retraite ?",
    "a": "Dans les deux cas, les pensionnaires n'en ressortent pas vivants.",
    "type": "dark"
  },
  {
    "q": "Quelle est la différence entre la science et la religion ?",
    "a": "La science construit des avions et des immeubles tandis que la religion les fait se rencontrer.",
    "type": "dark"
  },
  {
    "q": "Comment faire pour qu’un macho arrête de se vanter sur la taille de son sexe pendant l’amour ?",
    "a": "En lui demandant : \"Est-ce qu’elle est dedans là ?\"",
    "type": "limit"
  },
  {
    "q": "Une femme à son amie blonde : - Fais gaffe sur la route, il y a un chauffard qui roule en sens inverse !",
    "a": "- C'est pire, il y en a des centaines !",
    "type": "blondes"
  },
  {
    "q": "De quelle nationalité étaient Adam et Eve ?",
    "a": "Soviétiques, parce qu'ils vivaient nus, n'avaient qu'une pomme à se partager et qu'ils se croyaient au paradis.",
    "type": "global"
  },
  {
    "q": "Pourquoi les belges aiment bien les blagues ?",
    "a": "Parce qu’ils en rient trois fois : quand on leur raconte, que on leur explique et quand ils les comprennent.",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre les seins d'une femme et un train électrique ?",
    "a": "Les deux sont destinés aux enfants, mais c'est le père qui joue avec.",
    "type": "limit"
  },
  {
    "q": "Les programmes informatiques, c’est comme la masturbation :",
    "a": "Pendant, on se dit que c’est vachement bien. Et après, on se demande pourquoi on l’a fait…",
    "type": "dev"
  },
  {
    "q": "Quelle est la différence entre l'homme et le chameau ?",
    "a": "Le chameau peut travailler 10 jours sans boire, et l'homme peut boire 10 jours sans travailler.",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre travailler au Pôle Emploi et à une autre structure ?",
    "a": "Celui qui est viré au Pôle Emploi y retournera le lendemain.",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre les places de parking et les femmes ?",
    "a": "Les bonnes sont déjà prises, il ne reste que les payantes et les handicapées.",
    "type": "beauf"
  },
  {
    "q": "Quel est le point commun entre une femme et une grenade ?",
    "a": "Lorsque tu leur enlèves l'anneau, elles te prennent toute les deux la moitié de la maison.",
    "type": "beauf"
  },
  {
    "q": "Il y'a de l'orage dehors. Mes enfants regardent par la fenêtre, déprimes. Il me font de la peine...",
    "a": "Je pense que je vais les faire rentrer.",
    "type": "beauf"
  },
  {
    "q": "Il y'a de l'orage dehors. Mes enfants regardent par la fenêtre, déprimés. Il me font de la peine...",
    "a": "Je pense que je vais les faire rentrer.",
    "type": "beauf"
  },
  {
    "q": "Dans un four, un muffin croise un autre muffin, il lui dit \"Tu ne trouves pas qu'il fait chaud ?\"",
    "a": "L'autre crie \"HA ! Un muffin qui parle !\"",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre de la neige et une bite ?",
    "a": "On ne sait jamais sur combien de centimètres on va tomber ni combien de temps ça va tenir.",
    "type": "limit"
  },
  {
    "q": "Quelle est la viennoiserie que les blondes préparent quand elles ont froid aux pieds ?",
    "a": "Le chausson aux pommes, car elles l'ont mis au four !",
    "type": "blondes"
  },
  {
    "q": "Une brune dit à sa copine blonde :  - Cet été, je pars en vacances à cheval sur juillet et août.",
    "a": "Moi aussi. Mais moi, j'y vais en voiture!",
    "type": "blondes"
  },
  {
    "q": "Une blonde reçoit un texto d'une personne, contenant \"JTM très fort\".",
    "a": "Il paraît que même les voisins ont entendu le journal télévisé matinal...",
    "type": "blondes"
  },
  {
    "q": "En quel objet veut être récussiter un clochard ?",
    "a": "En casserole pour avoir le ventre plein, le cul au chaud et la queue dans les mains d’une femme.",
    "type": "beauf"
  },
  {
    "q": "Un gamin, perpétuellement inquiet, demande à ses parents, \"Est-ce que j'ai été adopté ?\"",
    "a": "Pas encore. Nous n'avons mis l'annonce qu'hier !",
    "type": "dark"
  },
  {
    "q": "Mon grand-père avait prédit que le Titanic coulerait, il l'avait répété maintes fois...",
    "a": "Mais on a préféré le virer de la salle de cinéma",
    "type": "global"
  },
  {
    "q": "Pourquoi l’ouverture de la pêche arrive avant l’ouverture de la chasse ?",
    "a": "Parce qu’il faut toujours sortir la gaule avant de tirer un coup !",
    "type": "global"
  },
  {
    "q": "Pourquoi les cyclistes et les pratiquants de Stand-up Paddle ne s'entendent pas bien ?",
    "a": "Car les cyclistes pédalent et les autres pagaies.",
    "type": "beauf"
  },
  {
    "q": "- Docteur, j'ai des brûlures d'estomac à chaque fois que je mange un gâteau d'anniversaire.",
    "a": "- Avez-vous essayé de retirer les bougies ?",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre la poitrine d'une femme et un train électrique ?",
    "a": "C'est fait pour les enfants, mais c'est papa qui y joue.",
    "type": "beauf"
  },
  {
    "q": "Quelle est la différence entre des oiseaux et des fraudeurs du fisc ?",
    "a": "Les oiseaux font leur nid alors que les fraudeurs nient leurs fonds.",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre Bigard l'humoriste et Bigard la marque ?",
    "a": "Les deux aiment vérifier la viande pour voir si elle est fraîche.",
    "type": "beauf"
  },
  {
    "q": "Qu'est-ce qui se lève quand tu t'en sers, qui s'abaisse quand tu as fini de t'en servir et qui goutte après usage ?",
    "a": "Un parapluie",
    "type": "limit"
  },
  {
    "q": "Tu sais quelle est la différence entre un moustique et moi ?",
    "a": "Contrairement au moustique, moi, je continue de te sucer quand tu me claques.",
    "type": "limit"
  },
  {
    "q": "Toto, à quoi sert un fusil ? À fusilier !  À quoi sert une mitraillette ?  À mitrailler ! Et à quoi sert un tank ?",
    "a": "À tankuler !",
    "type": "global"
  },
  {
    "q": "Un trisomique se rend chez un ami. Il sonne à la porte, son ami ouvre et lui dit :",
    "a": "Ben dis donc, tu t’es mis sur ton 21 aujourd’hui !",
    "type": "dark"
  },
  {
    "q": "Selon une étude, 25 % des enfants européens savent utiliser une tablette. Ridicule :",
    "a": "100 % des enfants Chinois savent les fabriquer.",
    "type": "dark"
  },
  {
    "q": "C'est en voyant un moustique se poser sur ses testicules...",
    "a": "...qu'on réalise qu'on ne peut pas régler tous ses problèmes par la violence.",
    "type": "beauf"
  },
  {
    "q": "Dis, s'il y avait les olympiques du sexe, tu penses que je pourrai representer mon pays ?",
    "a": "Oh oui, si c'est une epreuve de vitesse !",
    "type": "limit"
  },
  {
    "q": "Mon père, tous les jours, j'entends une voix qui me dit ce que je doit faire... Suis-je possédé ?",
    "a": "Non, mon fils... Tu est marié !",
    "type": "global"
  },
  {
    "q": "Une femme à son homme : \"Pourquoi tu as acheté un pneu ? Tu n'as pas de voiture !\"",
    "a": "\"Ben quoi ? T'achètes bien des soutien-gorges...\"",
    "type": "beauf"
  },
  {
    "q": "Quel est le point commun entre une pizza brûlée et une femme enceinte ?",
    "a": "Dans les deux cas, il y en a un qui ne l’a pas sorti à temps !",
    "type": "beauf"
  },
  {
    "q": "Quel est le point commun entre les petites filles et les bouteilles de vin ?",
    "a": "Les meilleures ont douze ans d'âge et sont dans ma cave.",
    "type": "dark"
  },
  {
    "q": "Maman, maman, je ne veux plus dormir avec mon petit frère.",
    "a": "Tais-toi ! Je t'ai déjà dit qu'on n'avait pas assez d'argent pour l'enterrer.",
    "type": "dark"
  },
  {
    "q": "Un jour, une chinoise cherchait son mari dans la foule, en vain.",
    "a": "C'est ainsi que naquit l'expression \"les hommes sont tous les mêmes\".",
    "type": "beauf"
  },
  {
    "q": "Quel est le point commun entre un Gynécologue et un Pizzaiolo ?",
    "a": "Ils peuvent tous les deux sentir ce qu'ils font, mais pas la bouffer !",
    "type": "beauf"
  },
  {
    "q": "Vous savez la différence entre un Juif et une pizza ?",
    "a": "Après cuisson, la pizza colle au plat alors que le Juif part en un coup de balai !",
    "type": "dark"
  },
  {
    "q": "Quelle est la différence entre une mine d'or et une mousse au chocolat ?",
    "a": "Aucune, dans les 2 cas, c'est le noir qui se fait fouetter.",
    "type": "dark"
  },
  {
    "q": "Une femme enrobée : Miroir, Miroir, qui est la plus belle de toutes ?",
    "a": "Le miroir répond : \"Veuillez vous écarter, je ne vois rien...\"",
    "type": "global"
  },
  {
    "q": "C'est l'histoire d'un développeur qui déclare sa flamme à une femme. Il dit \"Veux-tu sortir avec moi\" ?",
    "a": "Elle répondit \"!Oui\"",
    "type": "dev"
  },
  {
    "q": "Qu'est-ce qui est pareil entre une bière congelée, une pizza carbonisées et une femme enceinte ?",
    "a": "Un gars la sortie trop tard.",
    "type": "global"
  },
  {
    "q": "Pourquoi une blonde a-t-elle les cheveux mouillés quand elle va se coucher ?",
    "a": "Parce qu'elle a dit bonne nuit à son poisson rouge.",
    "type": "blondes"
  },
  {
    "q": "On m'a dit de toujours voir le bon côté des choses.",
    "a": "Du coup quand je suis tombé de l'escalier, je me suis réjouit d'être déjà en bas.",
    "type": "dark"
  },
  {
    "q": "Quelle est la différence entre un camp d'entraînement terroriste et un orphelinat ?",
    "a": "Je ne sais pas, je conduis juste le drone.",
    "type": "dark"
  },
  {
    "q": "Que souhaitait-on aux servantes ayant une grosse patate au milieu du visage le jour de la Saint-Sylvestre ?",
    "a": "Bonne à nez !",
    "type": "beauf"
  },
  {
    "q": "J'comprend pas pourquoi les femmes ne pourraient pas être archéologue...",
    "a": "... C'est pareil que faire le ménage dans des maisons !",
    "type": "beauf"
  },
  {
    "q": "Pourquoi un breton préfère avoir Parkinson qu'Alzheimer ?",
    "a": "Il vaut mieux renverser la moitié de son verre que d'oublier de le boire.",
    "type": "dark"
  },
  {
    "q": "La maîtresse demande à Toto : \"Pourquoi mets tu un S majuscules à savon dans tes dictées ?\"",
    "a": "Bah... C'est un nom propre non ?",
    "type": "global"
  },
  {
    "q": "Pourquoi les développeurs préfèrent-ils la nuit plutôt que le jour ?",
    "a": "Parce que les bugs ne se reproduisent pas à cette heure-là.",
    "type": "dev"
  },
  {
    "q": "Quelle est la différence entre une prostituée et une boule de bowling ?",
    "a": "On ne peut mettre que 3 doigts à la fois dans la boule.",
    "type": "limit"
  },
  {
    "q": "C'est l'histoire d'un fichier compressé qui en regardant l'heure croyait qu'il était tôt...",
    "a": "Alors qu’en fait, il était tar.",
    "type": "dev"
  },
  {
    "q": "Une blonde téléphone à son copain : \"Chéri pourquoi t'as mis le nouveau poisson dans un bocal d'eau ?!\"",
    "a": "Il va se noyer !",
    "type": "blondes"
  },
  {
    "q": "Pourquoi les pédophiles appellent-ils leur quéquette \"La vérité\" ?",
    "a": "Parce que la vérité sort toujours de la bouche des enfants !",
    "type": "limit"
  },
  {
    "q": "Pourquoi y a-t-il une barrière entre les cyclistes et les supporters ?",
    "a": "Car il est dangereux de mélanger la drogue et l'alcool.",
    "type": "dark"
  },
  {
    "q": "Un jeune homme demande à son boucher : Bonjour Monsieur, je voudrais la main de votre fille !",
    "a": "D'accord, avec ou sans os ?",
    "type": "dark"
  },
  {
    "q": "C'est quoi le point commun entre un cheval qui tire un carrosse et des esclaves ?",
    "a": "On met un bon coup de fouet et ça repart.",
    "type": "dark"
  },
  {
    "q": "Si tu entends une voix qui te dit ce que tu dois faire, surtout ne t'affole pas.",
    "a": "Tu n'es pas schizophrène, juste en couple.",
    "type": "global"
  },
  {
    "q": "Ce sont deux savons qui se rencontrent. Tiens ta maigri depuis la dernière fois, comment t'as fait ?",
    "a": "J'ai pris un bain.",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre un animalier et un connard ?",
    "a": "L'animalier vend des laisses alors que le connard laisse des vents.",
    "type": "global"
  },
  {
    "q": "Pourquoi les mathématiciens détestent-ils les chiffres impairs ?",
    "a": "Parce que les chiffres impairs ne peuvent jamais être carrés.",
    "type": "global"
  },
  {
    "q": "Pourquoi les poulets ont des ailes alors qu'ils ne volent pas ?",
    "a": "Et pourquoi les Arabes n'ont pas d'ailes alors qu'ils volent ?",
    "type": "dark"
  },
  {
    "q": "Maman, maman, ça prend combien de \"T\" le mot \"bite\" ?",
    "a": "Ah, tu sais, mets en beaucoup ; c'est jamais assez long ce genre de chose.",
    "type": "limit"
  },
  {
    "q": "Quels sont les animaux les plus dangereux ?",
    "a": "Le serpent parce qu'il serre et il pend, et la tortue parce qu'elle tord et elle tue !",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui a deux antennes et qui se cogne contre les murs ?",
    "a": "Une petite fille avec deux fourchettes plantées dans les yeux.",
    "type": "dark"
  },
  {
    "q": "Quel est le point commun entre un homme au réveil et un élastique ?",
    "a": "Eh bien, il s'étire, il s'étire, il s'étire, et il pète !",
    "type": "beauf"
  },
  {
    "q": "Un enfant africain à son père : « Papa je peux jouer avec ta kékette ? »",
    "a": "« D'accord mon chéri mais ne t'éloignes pas trop. »",
    "type": "dark"
  },
  {
    "q": "Un fils à sa mère : - \"Maman, je peux avoir de la limonade ?\" Sa mère répond : - \"S'il... s'il...\"",
    "a": "- \"S'il en reste ?\"",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre un gamin fugueur et un bonbon ?",
    "a": "Le gamin fugueur se barre en car alors que le bonbon carambar.",
    "type": "global"
  },
  {
    "q": "Deux curés sous la douche discutent : Dis donc, tu n’as pas grossi de la bite ?",
    "a": "Bah non, je rentre encore dans du 12 ans.",
    "type": "limit"
  },
  {
    "q": "Quelle est la différence entre les chauffeurs de bus et Claude François ?",
    "a": "Les chauffeurs ne sont pas de bons conducteurs !",
    "type": "dark"
  },
  {
    "q": "Vous savez comment on convertit de l'argent africain en argent européen ?",
    "a": "Non ? Eh bien, on fait du blanchiment d'argent !",
    "type": "dark"
  },
  {
    "q": "Quelle est la collation que les enfants cannibales ne mangent pas quand leurs parents sont absents ?",
    "a": "Leurs parents !",
    "type": "beauf"
  },
  {
    "q": "Pourquoi les fonctionnaires ne regardent jamais par la fenêtre le matin ?",
    "a": "Pour avoir quelque chose à faire l’après-midi !",
    "type": "beauf"
  },
  {
    "q": "Quelle est la différence entre un couple gay et un couple hétéro ?",
    "a": "Le couple hétéro se démonte et le couple Gay s’emboîte.",
    "type": "dark"
  },
  {
    "q": "Quelle est la différence entre les Etats-Unis et un yaourt ?",
    "a": "En 200 ans, le yaourt aura le temps de développer une culture.",
    "type": "dark"
  },
  {
    "q": "Un arabe et un français s'ennuient dans une salle. Ils font un concours de pets. Qui pètent en premier ?",
    "a": "La salle.",
    "type": "dark"
  },
  {
    "q": "Que faut-il faire lorsque votre lave-vaisselle est cassé ?",
    "a": "Vous lui donnez une fessée et vous lui dites d'aller travailler.",
    "type": "dark"
  },
  {
    "q": "Quel est le point commun entre la vaisselle et la branlette ?",
    "a": "Ça fait mal au bras, mais quand c'est finis ça fait du bien.",
    "type": "limit"
  },
  {
    "q": "Quel est le point commun entre un gynécologue myope et un chien en bonne santé ?",
    "a": "Ils ont tous les deux le nez mouillé.",
    "type": "beauf"
  },
  {
    "q": "Une fille dit à son frère : \"Tu sais que tu fais l'amour beaucoup mieux que papa ?\"",
    "a": "Je sais, maman me l'a déjà dit...",
    "type": "limit"
  },
  {
    "q": "Qu'est ce qu'il ne faut jamais dire à une personne sur chaise roulante ?",
    "a": "\"On est partie du mauvais pied tout les deux\"",
    "type": "dark"
  },
  {
    "q": "Quelle différence y-a-t-il entre Gabriel Attal et Emmanuel Macron ?",
    "a": "L'un a sauté une classe et l'autre a sauté la prof.",
    "type": "global"
  },
  {
    "q": "Superman vole au-dessus des immeubles, Spiderman vole entre les immeubles...",
    "a": "... et musulman vole dans les immeubles.",
    "type": "dark"
  },
  {
    "q": "2 mouches discutent sur un caca de chien : J'ai une de ces envies de péter moi.",
    "a": "Grosse dégueulasse, on est à table !",
    "type": "global"
  },
  {
    "q": "Un homme va a la boucherie et demande de la viande en criant.  - Pourquoi tu cries ?",
    "a": "- Beh parce que t'es boucher !",
    "type": "global"
  },
  {
    "q": "Pourquoi est-ce difficile de rompre avec une copine japonaise ?",
    "a": "Tu dois larguer deux bombes avant qu'elle ne comprenne.",
    "type": "dark"
  },
  {
    "q": "Quelle est la différence entre une part de pizza et une prostituée ?",
    "a": "La pizza, tu as le choix d'avoir des champignons.",
    "type": "dark"
  },
  {
    "q": "Docteur, j'ai mal à l'œil gauche quand je bois mon café. Pourquoi ?",
    "a": "Normal, essayez d'enlever la cuillère de la tasse.",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre un Ricard et un 69 ?",
    "a": "Le Ricard, c’est le nez dans l’anis, le 69, c’est le nez dans l’anus.",
    "type": "beauf"
  },
  {
    "q": "Quelle est la différence entre toi et un chirurgien ?",
    "a": "Le chirurgien il ampute des jambes et toi, tu enjambes des putes !",
    "type": "limit"
  },
  {
    "q": "Quel est le point commun entre l'addiction aux réseaux sociaux et un prêtre ?",
    "a": "Les deux touchent surtout les jeunes.",
    "type": "dark"
  },
  {
    "q": "Que dit une blonde quand on lui demande ce que ça fait d'avoir des jumeaux ?",
    "a": "Le plus dur, c'est d'attendre 18 mois.",
    "type": "blondes"
  },
  {
    "q": "Quelle est la différence entre une pizza et une prositituée ?",
    "a": "Avec la pizza, on peut choisir avec ou sans champignons…",
    "type": "limit"
  },
  {
    "q": "Jean d'Arc est sur le bûcher et dit : \"Je veux descendre !\"",
    "a": "Le peuple lui répond : \"T'inquiète pas, tu vas en avoir !\"",
    "type": "dark"
  },
  {
    "q": "Quelle est la différence entre toi et un sapin ?",
    "a": "Un sapin, c'est un conifère et toi t'es con et on ne peut rien y faire.",
    "type": "global"
  },
  {
    "q": "Je ne prétends pas être Staline.",
    "a": "Je dis juste que personne ne m'a jamais vu avec Staline dans la même pièce au même moment.",
    "type": "global"
  },
  {
    "q": "Pourquoi la moustache de Hitler était si populaire pendant la Seconde Guerre mondiale ?",
    "a": "Car elle faisait Führer.",
    "type": "dark"
  },
  {
    "q": "Pourquoi les alcooliques sont-ils des animaux à sang froid ?",
    "a": "Parce qu'ils ont en permanence 12 degrés 5 sous le bras.",
    "type": "beauf"
  },
  {
    "q": "Quelle est la différence entre une femme et une haie ?",
    "a": "Pour sauter la haie, pas besoin de lui faire des compliments...",
    "type": "limit"
  },
  {
    "q": "Quelle est la différence entre un prêtre et l'acné ?",
    "a": "L'acné attend que les enfants aient 14 ans avant de les toucher !",
    "type": "dark"
  },
  {
    "q": "Papa ! Papa ! C'est quoi le dernier mot du dictionnaire ?",
    "a": "Demande à ta mère, filston. Elle a toujours le dernier mot.",
    "type": "global"
  },
  {
    "q": "Le point commun entre une fille vierge et une chaussette mouillée ?",
    "a": "Elles sont toutes les deux difficiles à enfiler",
    "type": "limit"
  },
  {
    "q": "Pourquoi vaut il mieux être software que hardware ?",
    "a": "Car c’est le hardware qui prend des coups quand le software plante",
    "type": "dev"
  },
  {
    "q": "Dans le ciel, il y a des nuages, dans le désert, il y a des mirages...",
    "a": "... et dans la rivière un Grégory qui nage.",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qui est plus merveilleux que de faire tourner un enfant sur un tourniquet ?",
    "a": "L'arrêter avec une pelle.",
    "type": "dark"
  },
  {
    "q": "Pourquoi ne devrait-on jamais donner de pause café à une blonde ?",
    "a": "C’est trop long pour lui réapprendre son travail.",
    "type": "blondes"
  },
  {
    "q": "Chérie, dis moi quelque chose qui fera battre mon cœur encore plus vite !",
    "a": "Ta femme viens d'entrer dans le resto !",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre un cornichon et un corbillard ?",
    "a": "Ils accompagnent tous les deux de la viande froide !",
    "type": "dark"
  },
  {
    "q": "Je pense que l’imprimeur à côté de chez moi dissimule un club libertin.",
    "a": "Il m’a proposé un plan A3, A4 et même A5.",
    "type": "limit"
  },
  {
    "q": "Embrasser une fille qui n'est pas ta copine, ce n'est pas tromper.",
    "a": "On appelle ça \"Apprendre une langue étrangère\".",
    "type": "beauf"
  },
  {
    "q": "On pense que sous l'un des casques des Daft Punk se cache Chuck Norris.",
    "a": "Alors qu'en fait : il est sous les deux !",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre un macho et un pêcheur ?",
    "a": "Le macho ne se vantera jamais d'en avoir attrapé une grosse.",
    "type": "beauf"
  },
  {
    "q": "Pourquoi la statue de la liberté est-elle une femme ?",
    "a": "Parce qu'il fallait une tête vide pour y mettre un restaurant.",
    "type": "beauf"
  },
  {
    "q": "C'est l'histoire d'Hitler qui prend l'ascenseur avec un juif et qui lui demande...",
    "a": "... si il veut des cendres.",
    "type": "dark"
  },
  {
    "q": "Hé Chéri ! On mate un film porno ou un match de Foot ce soir ?",
    "a": "Un film porno ! Vu que tu sais déjà jouer au foot !",
    "type": "limit"
  },
  {
    "q": "L'autre jour, je suis allé chez le coiffeur et il m'a demandé comment j'allais...",
    "a": "Je lui ai répondu \"au poil\".",
    "type": "global"
  },
  {
    "q": "En cours de sport, le prof cri \"Faites 10 pompes !\"",
    "a": "Le chinois se retourne brusquement et demande \"Nike ou Adidas ?\"",
    "type": "dark"
  },
  {
    "q": "Quel est le point commun entre un cunnilingus et un lapsus ?",
    "a": "Une erreur de langue et vous êtes vite dans la merde.",
    "type": "limit"
  },
  {
    "q": "Pourquoi les filles baissent-elles toujours les yeux quand on leur dit \"Je t'aime\" ?",
    "a": "Pour voir si c'est vrai.",
    "type": "limit"
  },
  {
    "q": "Quel est le point commun entre une blonde intelligente et un alien ?",
    "a": "Leurs existences n'ont jamais été prouvées.",
    "type": "blondes"
  },
  {
    "q": "J'ai acheté un livre \"Comment arnaquer les gens sur internet ?\"",
    "a": "Ça va faire 6 mois, je ne l'ai toujours pas reçu.",
    "type": "global"
  },
  {
    "q": "Mon plus grand défaut est l'honnêteté... Vous pensez le contraire ?",
    "a": "J'en ai rien à foutre de ce que vous pensez.",
    "type": "global"
  },
  {
    "q": "Quelle question est posée dans le bac de chimie en Allemagne ?",
    "a": "Déterminer la concentration de la solution finale.",
    "type": "dark"
  },
  {
    "q": "Sur le titanic, le commandant à un rhume.",
    "a": "Un officier dit :\"Mauvaise nouvelle! Il n'y a pas que votre nez qui coule!\"",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre un ami et un arbre ?",
    "a": "Ils tombent tous les deux au sol quand on les abat à la hache !",
    "type": "dark"
  },
  {
    "q": "Quelle est la durée de vie d’une moule ?",
    "a": "Douze ou treize ans, car après, il y a des poils et ça s’appelle une chatte.",
    "type": "limit"
  },
  {
    "q": "Quelle est la différence entre un vieux et un renard ?",
    "a": "Le renard a la queue touffue et le vieux a la queue foutue.",
    "type": "limit"
  },
  {
    "q": "Quel est la différence entre un terroriste et une femme avant ses règles ?",
    "a": "Tu peux négocier avec le terroriste",
    "type": "beauf"
  },
  {
    "q": "Quel est le point commun entre une pantoufle et une pute ?",
    "a": "Les deux quand tu rentre dedans tu veut plus en sortir",
    "type": "limit"
  },
  {
    "q": "Quelle est la différence entre un homme et un bébé ?",
    "a": "Le bébé au moins on peut le laisser seul avec la baby-sitter.",
    "type": "beauf"
  },
  {
    "q": "Quel est le point commun entre un vieux marseillais et une prostituée ?",
    "a": "Les deux aiment jouer avec des boules.",
    "type": "limit"
  },
  {
    "q": "Quel est le point commun entre un soda dans un four et une papillote ?",
    "a": "Ce sont tous les deux des chauds colas.",
    "type": "global"
  },
  {
    "q": "Comment fait une blonde pour éviter que son ordinateur n'attrape un virus ?",
    "a": "Elle l'entoure d'un préservatif !",
    "type": "blondes"
  },
  {
    "q": "Quelle est la différence entre une femme et une grue ?",
    "a": "La grue débite des caisses et la femme encaisse des bites.",
    "type": "limit"
  },
  {
    "q": "Maman, j'ai presque eu 20/20 ! La mère : Tu as eu combien ?",
    "a": "4/20 mais celui qui était à côté de moi a eu 20/20 !",
    "type": "global"
  },
  {
    "q": "Quelle est la différance entre une femme et une grue ?",
    "a": "La grue débite des caisses et la femme encaisse des bites.",
    "type": "limit"
  },
  {
    "q": "Quel est le point commun entre James Bond et Astérix ?",
    "a": "Les deux ont un épisode où le ciel leur tombe sur la tête.",
    "type": "global"
  },
  {
    "q": "Pourquoi les femmes n’ont pas besoin de permis ?",
    "a": "Car il n’y a pas de route entre la machine à laver et la cuisine.",
    "type": "beauf"
  },
  {
    "q": "Deux poissons se cognent, un poisson dit à l’autre :",
    "a": "Désolé, je ne t’avais pas vu, j’avais de l’eau dans les yeux",
    "type": "global"
  },
  {
    "q": "Un gars tente de draguer une fille, en boîte : On échange nos numéros ?",
    "a": "Non, j'aime beaucoup le mien, merci !",
    "type": "global"
  },
  {
    "q": "Un blonde, d'humeure généreuse, veut faire une fleur à quelqu'un.",
    "a": "Elle s'inscrit donc au cours d'horticulture.",
    "type": "blondes"
  },
  {
    "q": "Une blonde, d'humeur généreuse, veut faire une fleur à quelqu'un.",
    "a": "Elle s'inscrit donc au cours d'horticulture.",
    "type": "blondes"
  },
  {
    "q": "Proverbe africain : Quand moustique se poser sur testicules.",
    "a": "Toi comprendre que violence pas toujours solution.",
    "type": "beauf"
  },
  {
    "q": "Quelle est la différence entre toi et un chirurgien ?",
    "a": "Le chirurgien ampute des jambes et tu enjambes des putes !",
    "type": "limit"
  },
  {
    "q": "Quel est le point commun entre la sodomie et les choux-fleurs ?",
    "a": "Même avec du beurre, les enfants n'aiment pas.",
    "type": "dark"
  },
  {
    "q": "L'essence est un combustible fossile qui vient d'animaux décomposés.",
    "a": "Les vegans ne peuvent donc pas conduire.",
    "type": "global"
  },
  {
    "q": "Pourquoi le coq est-il l'emblème de la France ?",
    "a": "Parce que c'est le seul animal à chanter les pieds dans la merde.",
    "type": "beauf"
  },
  {
    "q": "Quel est le point commun entre une femme et une voiture de sport ?",
    "a": "Les deux font du bruit lorsqu'on accélère.",
    "type": "beauf"
  },
  {
    "q": "Que dit une imprimante qui ne se sens pas écoutée ?",
    "a": "J'ai l'impression que tu n'imprimes rien à ce que je te dis.",
    "type": "global"
  },
  {
    "q": "J'ai arrêté de fumer il y a 13 ans.",
    "a": "Mais je suis encore loin du record de Jeanne d'Arc qui a arrêté il y a 592 ans.",
    "type": "dark"
  },
  {
    "q": "Un policier arrête un conducteur : \"Vous n'avez pas vu le feu rouge ?\"",
    "a": "Si. C'est vous que je n'avais pas vu.",
    "type": "global"
  },
  {
    "q": "2 cacas vont à la guerre et rencontrent une diarrhée : Je peux venir ?",
    "a": "Non. La guerre, c'est pour les durs !",
    "type": "beauf"
  },
  {
    "q": "4 Arabes sont dans une voiture, la voiture saute dans l'eau, que regrettes-tu ?",
    "a": "Qu'il n'y en ait pas plus.",
    "type": "dark"
  },
  {
    "q": "Un x² rentre dans une forêt. Il en ressort en étant x. Qu'est-ce qu'il a fait ?",
    "a": "Il s'est pris une racine !",
    "type": "dev"
  },
  {
    "q": "Quand Chuck Norris va aux toilettes, il y a toujours du papier.",
    "a": "Chuck Norris n'est jamais au bout du rouleau.",
    "type": "global"
  },
  {
    "q": "Un enfant dit à sa mère -\"Maman,maman, j'ai eu 20 aujourd'hui\" -\"Bravo, 20 dans quoi ?\"",
    "a": "\"Dans ma bouche\"",
    "type": "limit"
  },
  {
    "q": "Pourquoi les blondes n'aiment-elles pas les ordinateurs ?",
    "a": "Il n'y a pas de télécommande pour changer de chaîne.",
    "type": "blondes"
  },
  {
    "q": "Quel est le point commun entre un motard célibataire et sa moto ?",
    "a": "Ils dorment tous les deux sur la béquille.",
    "type": "limit"
  },
  {
    "q": "Quel est le point commun entre une étoile d'un sapin et le clitoris ?",
    "a": "Les deux sont difficiles à atteindre.",
    "type": "limit"
  },
  {
    "q": "Monsieur, savez-vous que votre chien aboie toute la nuit ?",
    "a": "Oh, ce n'est pas grave, il dort toute la journée !",
    "type": "beauf"
  },
  {
    "q": "Comment fait une blonde pour savoir si on lui a envoyé un e-mail ?",
    "a": "Elle va voir dans sa boîte aux lettres !",
    "type": "blondes"
  },
  {
    "q": "C'est l'histoire d'une carotte qui veut se suicider. Elle n'y arrive pas et dit :",
    "a": "Oh, zut ! C'est rapé !",
    "type": "global"
  },
  {
    "q": "Pourquoi les armes n'ont que 30 balles par chargeur aux USA ?",
    "a": "Car c'est le nombre moyen d'élèves par classe.",
    "type": "dark"
  },
  {
    "q": "Pourquoi un homme est mort en buvant du lait ?",
    "a": "Parce que la vache a eu envie de s'asseoir pendant qu'il buvait.",
    "type": "global"
  },
  {
    "q": "Quel est le métier le plus sentimental ?",
    "a": "Le jardinier, car tu roules des pelles mais tu te prends des râteaux...",
    "type": "global"
  },
  {
    "q": "Un sans abris m'a demandé si j'avais une petite pièce, je lui ai répondu...",
    "a": "...non je vis dans une maison",
    "type": "global"
  },
  {
    "q": "Pourquoi y a-t-il une baignoire au-dessus des camions de pompiers des blondes ?",
    "a": "Pour y mettre la sirène.",
    "type": "blondes"
  },
  {
    "q": "À quoi sert un chef d'orchestre ?",
    "a": "Quand il arrête de remuer les bras, les sourds savent qu'ils doivent applaudir.",
    "type": "dark"
  },
  {
    "q": "Un patient appelle son médecin : \"Docteur je ne pourrais pas venir aujourd'hui...\"",
    "a": "... je suis malade.\"",
    "type": "global"
  },
  {
    "q": "Alors, c'est vrai ce que tu m'as dit ? Tu es vraiment vierge ?",
    "a": "Je te le jure...sur la tête de mes enfants !",
    "type": "blondes"
  },
  {
    "q": "Pourquoi mon ordinateur ne marche plus ? Qu'as-tu fait ?",
    "a": "Vu qu'il était sale, je l'ai nettoyé avec de l'eau.",
    "type": "blondes"
  },
  {
    "q": "Ma copine ne transforme pas les chats en pâtés ou en kebabs.",
    "a": "Elle les transforme en crêpes sur l'autoroute.",
    "type": "dark"
  },
  {
    "q": "Pourquoi les standardistes sont-ils couverts de bleus ?",
    "a": "Parce qu'ils reçoivent plein de coups de téléphone !",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre un pédophile et Vladimir Poutine ?",
    "a": "Ils entrent tout les deux sans demander.",
    "type": "dark"
  },
  {
    "q": "Pour être officier, il faut avoir été sous-officier...",
    "a": "... et pour être marin il faut avoir été sous-marin !",
    "type": "global"
  },
  {
    "q": "Jouer à cache-cache avec un banquier est une très mauvaise idée.",
    "a": "Vous finirez toujours par être découvert.",
    "type": "global"
  },
  {
    "q": "Comment on sait quand il faut rompre ?",
    "a": "C'est quand elle te casse plus les couilles que ce qu'elle te les vides.",
    "type": "limit"
  },
  {
    "q": "Une brune dit à une blonde : \"Ho, un oiseau mort !!\".",
    "a": "Et puis la blonde, regardant vers le ciel : \"Ou ça ?\".",
    "type": "blondes"
  },
  {
    "q": "Quelle est la différence entre un Juif et une pizza ?",
    "a": "Vous avez déjà vu une pizza taper à la porte du four ?",
    "type": "dark"
  },
  {
    "q": "Qu’est-ce que le livre de mathématiques dit au conseiller d’orientation ?",
    "a": "J’ai tellement de problèmes...",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre un tampon et un téléphone ?",
    "a": "Avec le tampon, on sait qui est au bout du fils.",
    "type": "limit"
  },
  {
    "q": "Pourquoi rejoindre le côté obscur de la force ?",
    "a": "Parce qu'ils ont des masques et des respirateurs artificiels.",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre un vieux et un zizi ?",
    "a": "Tu n'as pas besoin de secouer le vieux pour qu'il bave.",
    "type": "limit"
  },
  {
    "q": "Si tu rentres chez quelqu'un et qu'il a un drapeau de l'URSS accroché au mur,",
    "a": "C'est un énorme Red Flag.",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre une meuf et une merguez ?",
    "a": "Les deux donnent du jus quand elles sont chaudes !",
    "type": "limit"
  },
  {
    "q": "Je voulais envoyer des médicaments en Afrique.",
    "a": "Mais j'ai remarqué que ça devait être prit après chaque repas.",
    "type": "dark"
  },
  {
    "q": "Quelle est la différence entre un divorce et la grammaire ?",
    "a": "En grammaire, c'est le masculin qui l'emporte.",
    "type": "dark"
  },
  {
    "q": "Que fait une blonde pour se connecter à Internet par CPL ?",
    "a": "Elle met ses doigts dans la prise de téléphone.",
    "type": "blondes"
  },
  {
    "q": "Quelle est la différence entre un tampon et un téléphone ?",
    "a": "Avec le tampon, on sait qui est au bout du fil.",
    "type": "limit"
  },
  {
    "q": "Pourquoi Marine Le Pen ne s'épile que les poils blancs de son cul ?",
    "a": "Pour mettre les noirs dans la merde.",
    "type": "dark"
  },
  {
    "q": "Quel bonus possède-t'on dans la version agricole de Qui veut gagner des millions ?",
    "a": "La pelle à un ami.",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre une porte et une femme ?",
    "a": "La porte ne dit pas \"Oh, oui\" quand on la défonce.",
    "type": "limit"
  },
  {
    "q": "Pourquoi les blondes ne mangent-elles pas de bananes ?",
    "a": "Parce qu'elles ne trouvent pas la fermeture éclair.",
    "type": "blondes"
  },
  {
    "q": "Pourquoi les femmes à caractère explosif sont-elles toujours magnifiques ?",
    "a": "Parce qu'elles sont canon !",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre Jésus et un tableau de Picasso ?",
    "a": "Le tableau s'accroche avec un seul clou.",
    "type": "dark"
  },
  {
    "q": "Quel est le point commun entre un lave-linge et un alcoolique ?",
    "a": "Plus c'est bourré, moins ça tourne bien.",
    "type": "beauf"
  },
  {
    "q": "Quel est le point commun entre la Chine et les blondes ?",
    "a": "Les deux pensent que Taiwan n'est pas un pays...",
    "type": "blondes"
  },
  {
    "q": "Quel est le point commun entre Claude François et Ayrton Senna ?",
    "a": "Les deux étaient de bons conducteurs.",
    "type": "dark"
  },
  {
    "q": "Comment faire rentrer 60 Juifs dans une voiture ?",
    "a": "2 à l'avant 3 à l'arrière et le reste dans le cendrier.",
    "type": "dark"
  },
  {
    "q": "Que dit une blonde lorsqu'on lui demande si elle a passé une bonne nuit ?",
    "a": "\"Je sais pas, je dormais.\"",
    "type": "blondes"
  },
  {
    "q": "On a beau critiquer les pédophiles ...",
    "a": "... mais au moins eux, en voiture, ils s'arrêtent devant les écoles.",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qui commence par un E, finit par un E et qui ne contient qu'une lettre ?",
    "a": "Une enveloppe !",
    "type": "global"
  },
  {
    "q": "- Tout le monde devrait dormir la fenêtre ouverte. - Vous êtes médecin ?",
    "a": "- Non, je suis cambrioleur.",
    "type": "global"
  },
  {
    "q": "Une pomme est à moitié verte et à moitié rouge. Comment l'appelle t-on ?",
    "a": "On la pèle avec un couteau.",
    "type": "global"
  },
  {
    "q": "Pourquoi y a-t-il de l'air conditionné dans les maisons de retraite ?",
    "a": "Pour garder les légumes frais.",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce que les hommes apprécient plus que le sexe ?",
    "a": "Que leurs amis les croient quand ils en parlent.",
    "type": "limit"
  },
  {
    "q": "Pourquoi les électriciens sont-ils les meilleurs au judo ?",
    "a": "Parce qu'ils connaissent toutes les prises.",
    "type": "global"
  },
  {
    "q": "Quel point commun y-a-t'il entre le Père Noël et un pédophile ?",
    "a": "Ils vident leur sac pour les enfants.",
    "type": "dark"
  },
  {
    "q": "Que dit un poisson à un autre poisson en train de nager dans de l'huile ?",
    "a": "Mais t'es pané Baptiste !",
    "type": "global"
  },
  {
    "q": "Une requête NoSQL entre dans un bar, qu'est-ce qu'elle fait ?",
    "a": "Elle repart, car il n'y a pas de table.",
    "type": "dev"
  },
  {
    "q": "Que dit un crustacé quand on lui dit \"Au secours, je me noie !\" ?",
    "a": "Tu devrais flotter, t'es palourde.",
    "type": "global"
  },
  {
    "q": "Maman, tu sais que papa a recommencé à fumer ? Ah bon ?",
    "a": "Hier il a dit à sa copine merci pour la pipe !",
    "type": "limit"
  },
  {
    "q": "Quand je fais du judo avec mes gosses, c'est comme à la maison :",
    "a": "Je les bats avec ma ceinture noire.",
    "type": "dark"
  },
  {
    "q": "Si lorsqu'on raconte une blague à un huissier et qu'il ne rit pas...",
    "a": "C'est qu'il ne l'a pas saisie.",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre un chien et un chat ?",
    "a": "Un chien a des maîtres et un chat a du personnel.",
    "type": "global"
  },
  {
    "q": "Pourquoi s'embêter à créer des grenades...",
    "a": "quand on peut laisser la petite cuillère dans le micro-onde ?",
    "type": "dark"
  },
  {
    "q": "Quel est le point commun entre ta mère et la coupe de la LDC ?",
    "a": "Tout le monde a envie de la soulever.",
    "type": "limit"
  },
  {
    "q": "Mr et madame Duciel ont 5 filles, comment s’appellent-elles ?",
    "a": "Betty, Baba, Noëlle, Candice et Sandra",
    "type": "global"
  },
  {
    "q": "C'est l'histoire d'un pingouin qui respirait par les fesses.",
    "a": "Un jour, il s'est assis et il est mort.",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on le fait de se retrouver coincé entre Marine et Jean-Marie ?",
    "a": "Une double Pen.",
    "type": "beauf"
  },
  {
    "q": "Je ne dis pas que mon professeur est sadique.",
    "a": "Il a simplement convoqué les parents de Théo, l'orphelin.",
    "type": "dark"
  },
  {
    "q": "Quelle est la différence entre un chewing-gum et un avion ?",
    "a": "Le chewing-gum colle et l'avion décolle.",
    "type": "global"
  },
  {
    "q": "Comment une blonde héberge-t-elle un site web ?",
    "a": "Elle va dans un restaurant et elle choisit un serveur.",
    "type": "blondes"
  },
  {
    "q": "Que dit une fille après une nuit avec un juif ?",
    "a": "Je savais qu'on les circonsisait, mais pas à ce point.",
    "type": "limit"
  },
  {
    "q": "Pourquoi les poètes sont-ils de bons pêcheurs ?",
    "a": "Parce qu'ils mettent des vers au bout de leurs lignes.",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre un mauvais musicien et un cancre ?",
    "a": "Les deux ont de mauvaises notes.",
    "type": "beauf"
  },
  {
    "q": "maman maman comment tu m'as fait ?",
    "a": "tu sais il y a plusieurs facteurs qui sont rentrés dans ta conception",
    "type": "limit"
  },
  {
    "q": "Quel est le point commun entre de la cocaïne et une bombe au napalm ?",
    "a": "Tous les deux, t'exploses !",
    "type": "dark"
  },
  {
    "q": "Pourquoi une blonde danse-t-elle devant un feu tricolore ?",
    "a": "Parce qu'elle se croit en boîte de nuit.",
    "type": "blondes"
  },
  {
    "q": "Pourquoi est-ce difficile de conduire dans le Nord ?",
    "a": "Parce que les voitures n'arrêtent pas de caler.",
    "type": "global"
  },
  {
    "q": "Un psychologue à un prêtre : \"- Qu'est-ce qui vous empêche d'être vous même ?",
    "a": "- Le code pénal.\"",
    "type": "dark"
  },
  {
    "q": "En programmation, c'est le seul endroit où...",
    "a": "...tu arrives à faire rentrer deux bool dans un string.",
    "type": "dev"
  },
  {
    "q": "Que disait Pythagore lorsqu’il voulait promener son chien ?",
    "a": "On va se promener, va chercher Thalès.",
    "type": "global"
  },
  {
    "q": "Hier, j'ai croisé 2 roux. Vous savez ce que je leur ai demandé ?",
    "a": "Bah alors, il est où le guidon ?",
    "type": "beauf"
  },
  {
    "q": "Pourquoi les blondes portent-elles des ceintures D&G ?",
    "a": "Pour reconnaître leur droite et leur gauche.",
    "type": "blondes"
  },
  {
    "q": "Seuls les imbéciles ne changent pas d'avis.",
    "a": "J'en suis sûr et certain, rien ne me fera changer d'avis.",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre un Juif et une pizza ?",
    "a": "la pizza ne crie pas quand on la met au four.",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qui est dur, blanc, avec le bout rouge, et qui sent la pisse ?",
    "a": "Une borne Kilométrique",
    "type": "beauf"
  },
  {
    "q": "Les actrices porno sont les personnes les plus actives dans la vie.",
    "a": "Les autres ne branlent rien.",
    "type": "limit"
  },
  {
    "q": "Pourquoi les Chinois ne cessent de manger des nouilles ?",
    "a": "Parce qu'ils trouvent la leur trop petite",
    "type": "dark"
  },
  {
    "q": "Un architecte a décidé de se reconvertir en professeur.",
    "a": "On l'appelle désormais le maître mesureur.",
    "type": "global"
  },
  {
    "q": "J'ai beaucoup de blagues sur les personnes handicapées,",
    "a": "... mais aucune d'entre elles ne marchent.",
    "type": "dark"
  },
  {
    "q": "Pourquoi le fermier fait manger du fer à ses moutons ?",
    "a": "Pour qu'ils produisent de la laine d'acier.",
    "type": "global"
  },
  {
    "q": "Pourquoi les filles ne mettent pas de mini-jupes en hiver ?",
    "a": "Pour ne pas avoir les lèvres gercées.",
    "type": "beauf"
  },
  {
    "q": "Comment une blonde fait-elle pour mettre du texte en italique dans Word ?",
    "a": "Elle penche l'écran.",
    "type": "blondes"
  },
  {
    "q": "Savez-vous pourquoi le petit Grégory n'était jamais en retard ?",
    "a": "Parce qu'il était dans l'étang !",
    "type": "dark"
  },
  {
    "q": "Quel est le meilleur site pour un homme qui cherche un lave-vaisselle ?",
    "a": "Un site de rencontres.",
    "type": "beauf"
  },
  {
    "q": "Un Français et un Arabe sont sur le toit d'un immeuble. Lequel saute en premier ?",
    "a": "L'immeuble",
    "type": "dark"
  },
  {
    "q": "Pour un chasseur, qu'elle est la différence entre son chien et sa femme ?",
    "a": "Le prix du collier.",
    "type": "beauf"
  },
  {
    "q": "C'est une mauvaise idée de prendre un pilote arabe pour...",
    "a": "faire plusieurs tours des États-Unis.",
    "type": "dark"
  },
  {
    "q": "C'est un père Noël juif qui entre et qui dit...",
    "a": "Bonjour les enfants, qu'est-ce que je vous vends ?",
    "type": "dark"
  },
  {
    "q": "Pourquoi les femmes se maquillent et se parfument ?",
    "a": "Parce qu'elles sont moches et qu'elles puent.",
    "type": "beauf"
  },
  {
    "q": "Quelle est la différence entre un ordinateur et une blonde ?",
    "a": "L'ordinateur a de la mémoire, lui.",
    "type": "blondes"
  },
  {
    "q": "Que dit une blonde après avoir pêché un poisson ?",
    "a": "Il était temps que j'arrive, il allait se noyer",
    "type": "blondes"
  },
  {
    "q": "Pourquoi une blonde n'a pas confiance en son médecin ?",
    "a": "Parce que tous ses patients sont malades.",
    "type": "blondes"
  },
  {
    "q": "Pourquoi certaines personnes jettent-elles leur ordinateur à la mer ?",
    "a": "Pour surfer sur le net.",
    "type": "global"
  },
  {
    "q": "Pourquoi les cuisiniers n'aiment-ils pas se baigner ?",
    "a": "Parce qu'ils font tout le temps des plats.",
    "type": "global"
  },
  {
    "q": "Violer quelqu'un, c'est comme un cambriolage...",
    "a": "... tu pénètres par effraction et tu casses tout.",
    "type": "limit"
  },
  {
    "q": "On me dit souvent que je suis un boulet...",
    "a": "... et comme t'es canon, je pourrai te rentrer dedans ?",
    "type": "beauf"
  },
  {
    "q": "Quel est le point commun entre les blagues et les jupes ?",
    "a": "Les plus courtes sont les meilleures.",
    "type": "beauf"
  },
  {
    "q": "J'ai un chapeau mais pas de tête et un pied mais pas de jambes, qui suis-je ?",
    "a": "Un champignon",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre un marteau piqueur et un somalien ?",
    "a": "Les deux crèvent la dalle.",
    "type": "limit"
  },
  {
    "q": "Quel est le point commun entre une vache et un SS ?",
    "a": "Ils regardent tous les deux le train passer.",
    "type": "dark"
  },
  {
    "q": "Je ne suis pas raciste, le racisme est un crime...",
    "a": "et ce sont les étrangers qui font des crimes.",
    "type": "dark"
  },
  {
    "q": "Un policier a arrêté Chuck Norris l'autre jour...",
    "a": "Le policier est reparti avec un avertissement.",
    "type": "global"
  },
  {
    "q": "Pourquoi le facteur se lave-t-il les mains ?",
    "a": "Parce qu'il doit remettre une lettre en main propre.",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre un Juif et une patate ?",
    "a": "La patate ne crie pas quand on la brûle.",
    "type": "dark"
  },
  {
    "q": "Toto dit à sa mère : J'aurais aimé vivre au Moyen-Âge.",
    "a": "Moins de cours d'histoire à apprendre...",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre les Siths et les vampires ?",
    "a": "Les deux détestent les jets d’ails.",
    "type": "global"
  },
  {
    "q": "Mon fils m'a demandé ce que sont les taxes.",
    "a": "Je lui ai pris 20 % de son goûter, il a tout compris.",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre une blonde et un écureuil ?",
    "a": "Les deux courent après les glands !",
    "type": "limit"
  },
  {
    "q": "C'est l'histoire d'un cochon transexuel. Il a commencé Henri...",
    "a": "...et a terminé en rillettes.",
    "type": "global"
  },
  {
    "q": "Ce sont 2 nombrils qui se rencontrent.",
    "a": "L'un dit à l'autre : \"J'pense qu'il y a une soirée en bas\".",
    "type": "beauf"
  },
  {
    "q": "Mon petit, m'aimeras-tu encore lorsque je serai grosse et veille ?",
    "a": "Mais maman, tu l'es déjà.",
    "type": "global"
  },
  {
    "q": "Pourquoi les femmes ont de plus petits pieds que les hommes ?",
    "a": "Pour être plus près de l'évier!",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce que la beauté intérieure ?",
    "a": "Un concept inventé par les moches pour pouvoir se reproduire.",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qui est mieux que de gagner une médaille d'or aux jeux paralympiques ?",
    "a": "Marcher.",
    "type": "dark"
  },
  {
    "q": "Pourquoi une blonde saute-t-elle dans une flaque à pieds joints ?",
    "a": "Pour avoir de l'eau plate.",
    "type": "blondes"
  },
  {
    "q": "Quels sont les risques pour un pitbull de bouffer un bébé diabétique ?",
    "a": "Attraper des caries.",
    "type": "dark"
  },
  {
    "q": "Un enfant dit : \"Ma maman a toujours faim !\"",
    "a": "\"Elle n'arrête pas de manger le zizi de mon papa !\"",
    "type": "beauf"
  },
  {
    "q": "Pourquoi grand-mère sait faire un bon café ?",
    "a": "Parce qu’elle a que ça à foutre cette vieille peau.",
    "type": "dark"
  },
  {
    "q": "Quelle est la différence entre une dinde et ma sœur ?",
    "a": "La dinde, je ne l'ai pas encore fourrée.",
    "type": "beauf"
  },
  {
    "q": "Pourquoi tu vas toujours aux toilettes avec du pain ?",
    "a": "C'est pour donner à manger à Canard W-C.",
    "type": "global"
  },
  {
    "q": "Pourquoi une blonde court-elle après un cochon avec une hache ?",
    "a": "Pour se faire une tirelire !",
    "type": "blondes"
  },
  {
    "q": "Pourquoi les blondes se mettent devant la fenêtre lors d'un orage ?",
    "a": "Pour être sur la photo.",
    "type": "blondes"
  },
  {
    "q": "Que font les blondes quand l'eau du bain de bébé est trop chaude ?",
    "a": "Elles mettent des gants.",
    "type": "blondes"
  },
  {
    "q": "Qui sont les plus grands magiciens ?",
    "a": "Les mafieux, car ils arrivent à faire disparaître des gens !",
    "type": "dark"
  },
  {
    "q": "Pendant l'acte, ma femme me dit : Dis-moi des choses sales !",
    "a": "La cuisine, la salle de bain...",
    "type": "beauf"
  },
  {
    "q": "Que fait une blonde dont le tupperware est cassé ?",
    "a": "Elle l’emmène voir le chirurgien plastique.",
    "type": "blondes"
  },
  {
    "q": "Pourquoi lorsqu'on mange une poutine le goût arrive 5 secondes après ?",
    "a": "Parce que le GouLag",
    "type": "dev"
  },
  {
    "q": "Quel est le point commun entre un noir et de la crème ?",
    "a": "C'est meilleur lorsqu'il est fouetté.",
    "type": "dark"
  },
  {
    "q": "Comment reconnaître une blonde dans un aéroport ?",
    "a": "C'est la seule qui lance du pain aux avions.",
    "type": "blondes"
  },
  {
    "q": "Pourquoi les développeurs doivent-ils suivre une formation incendie ?",
    "a": "À cause des pare-feu",
    "type": "dev"
  },
  {
    "q": "Pourquoi le petit garçon a fait tomber sa glace ?",
    "a": "Parce qu'il s'est fait renverser par un bus.",
    "type": "dark"
  },
  {
    "q": "Comment appelle-t-on un noir avec une cerise dans le trou de balle ?",
    "a": "Un chocolat Mon Chéri",
    "type": "dark"
  },
  {
    "q": "Comment appelle-t-on un chien qui n'a pas de pattes ?",
    "a": "On ne l'appelle pas, on va le chercher.",
    "type": "dark"
  },
  {
    "q": "Quelle est la différence entre un Ricard et un migrant ?",
    "a": "Le Ricard, il ne faut pas le noyer.",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qu'un américain qui mange deux menus dans un fast food ?",
    "a": "Un américain au régime.",
    "type": "dark"
  },
  {
    "q": "Pourquoi Claude François a eu son permis haut la main ?",
    "a": "Parce qu'il était un bon conducteur.",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qui est jaune, orange, rouge et qui tourne très vite ?",
    "a": "Un poussin dans un mixeur",
    "type": "dark"
  },
  {
    "q": "Pourquoi dit-on que les Bretons sont tous frères et sœurs ?",
    "a": "Parce qu'ils n'ont pas Quimper.",
    "type": "global"
  },
  {
    "q": "Pourquoi voulez-vous cet emploi ?",
    "a": "En fait, j'ai toujours été passionné par ne pas mourir de faim",
    "type": "dark"
  },
  {
    "q": "Pourquoi voulez-vous cet emploi ?",
    "a": "Le fait de ne pas mourir de faim me passionne depuis toujours.",
    "type": "dark"
  },
  {
    "q": "Quel est le point commun entre un homme et un chat ?",
    "a": "Les deux ont très peur de l'aspirateur.",
    "type": "beauf"
  },
  {
    "q": "Pourquoi les mamies sont les meilleures putes ?",
    "a": "Parce qu'elles se laissent toujours peloter !",
    "type": "beauf"
  },
  {
    "q": "Pourquoi les blondes passent-elles à la caisse avec un seau d'eau ?",
    "a": "Pour payer en liquide",
    "type": "blondes"
  },
  {
    "q": "C'est l'histoire d'une cocotte-minute connectée...",
    "a": "... qui utilise WinRAR pour décompresser.",
    "type": "dev"
  },
  {
    "q": "Que disent des arbres quand ils vont en boîte de nuit ?",
    "a": "Laquelle je vais brancher ce soir ?",
    "type": "global"
  },
  {
    "q": "Une momie fâchée quitte ses amies :",
    "a": "Puisque c'est comme ça, je ne fais plus partie de la bande.",
    "type": "global"
  },
  {
    "q": "Pourquoi les gens qui ont le coronavirus doivent boire du Pulco ?",
    "a": "Pour avoir Pulco vide !",
    "type": "global"
  },
  {
    "q": "Quels sont les fruits que nous trouvons dans toutes les maisons ?",
    "a": "Les coins et les mûres.",
    "type": "global"
  },
  {
    "q": "Peut-on dire que les blagues sur les tours jumelles...",
    "a": "... sont des blagues à deux chutes ?",
    "type": "dark"
  },
  {
    "q": "Quelle est l'activité préférée d'un électricien ?",
    "a": "Branler un poteau pour voir s'il a du jus.",
    "type": "beauf"
  },
  {
    "q": "Pourquoi ceux qui aiment les maths sont des menteurs ?",
    "a": "Car quand on aime, on ne compte pas.",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre les cheveux et les avions ?",
    "a": "Il y en a toujours qui tombent.",
    "type": "dark"
  },
  {
    "q": "Vladimir Poutine envoyait-t'il des lettres au Père Noël ?",
    "a": "Non, il envoyait des ultimatums.",
    "type": "global"
  },
  {
    "q": "Quels sont les seuls développeurs Web qui sont heureux d'avoir des bugs?",
    "a": "Les araignées.",
    "type": "dev"
  },
  {
    "q": "Comment fait on pour faire couler un sous-marin remplie de blonde ?",
    "a": "On toque à la porte.",
    "type": "blondes"
  },
  {
    "q": "Qu'est-ce qui est vert et qui pousse au fond du jardin ?",
    "a": "Un extraterrestre qui fait caca !",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre le paradis et le vagin ?",
    "a": "Pour y entrer, il faut être raide.",
    "type": "limit"
  },
  {
    "q": "Quand Chuck Norris fait une erreur lors de l'examen d'histoire...",
    "a": "... l'histoire change.",
    "type": "global"
  },
  {
    "q": "J’ai voulu recoller les morceaux avec mon ex…",
    "a": "Mais je sais plus où sont enterrés ses jambes…",
    "type": "dark"
  },
  {
    "q": "La vie mettra toujours des pierres sur ton chemin.",
    "a": "À toi de voir sur qui tu veux les lancer",
    "type": "global"
  },
  {
    "q": "Que dit un serpent quand il demande l'heure à un autre serpent ?",
    "a": "Quelle heure reptille ?",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui peut rendre un homme millionaire ?",
    "a": "Une femme, si il était milliardaire avant.",
    "type": "beauf"
  },
  {
    "q": "Pourquoi les pédophiles adorent Halloween ?",
    "a": "Parce que c'est livraison à domicile ce jour-là.",
    "type": "dark"
  },
  {
    "q": "La différence entre une blonde et un écureuil ?",
    "a": "Aucune, les deux courent après les glands !",
    "type": "limit"
  },
  {
    "q": "Pourquoi les blondes mettent-elles de l'eau sur leur clavier ?",
    "a": "Pour surfer sur Internet.",
    "type": "blondes"
  },
  {
    "q": "Pourquoi un développeur doit être fidèle en amour ?",
    "a": "Il a énormément de périodes de crush !",
    "type": "dev"
  },
  {
    "q": "En Suède, ils ont du fer mais ne savent pas quoi en foutre.",
    "a": "Au Vatican, c'est l'inverse.",
    "type": "dark"
  },
  {
    "q": "Que dit un programmeur SQL pour exprimer son mépris ?",
    "a": "SELECT finger FROM hand WHERE id=3;",
    "type": "dev"
  },
  {
    "q": "Qu'est-ce qui est pire que tenir le couteau de la main droite ?",
    "a": "Passer l'arme à gauche.",
    "type": "global"
  },
  {
    "q": "Pourquoi est-ce que les bières sont toujours stressées ?",
    "a": "Parce qu'elles ont la pression.",
    "type": "global"
  },
  {
    "q": "Deux lions discutent : Allez, avoue que tu es amoureux !",
    "a": "Arrête, tu vas me faire rugir !",
    "type": "global"
  },
  {
    "q": "Pourquoi fait-on des marathons dans les rues ?",
    "a": "Parce que dans la mer, ça serait compliqué.",
    "type": "global"
  },
  {
    "q": "Quel est le point commun entre Windows et un clou ?",
    "a": "Tous deux sont destinés à se planter.",
    "type": "global"
  },
  {
    "q": "Vous avez des céréales halal ?",
    "a": "Oui. J'ai aussi des tartines titine et de la confiture tuture.",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui fait 999 fois tic et une fois toc ?",
    "a": "Un mille-pattes avec une jambe de bois.",
    "type": "global"
  },
  {
    "q": "Ne faites pas l'amour dans votre jardin, l'amour est aveugle...",
    "a": "Mais pas votre voisin.",
    "type": "limit"
  },
  {
    "q": "Que dit un volcan qui arrive à côté d'une montagne ?",
    "a": "Ça ne vous dérange pas si je fume ?",
    "type": "global"
  },
  {
    "q": "Connaissez-vous l'histoire du lit escamotable ?",
    "a": "C'est une histoire à faire dormir debout.",
    "type": "global"
  },
  {
    "q": "Lorsque tu joues à pile ou face avec Chuck Norris...",
    "a": "... pile, il gagne, face, tu perds.",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui est pire que lancer un bébé en-bas d'un hélicoptère ?",
    "a": "Le lancer en-haut",
    "type": "dark"
  },
  {
    "q": "Pourquoi les documents Word sont parfaits pour discuter ?",
    "a": "Car ils font des petits Mo...",
    "type": "dev"
  },
  {
    "q": "De quoi a peur une blonde qui se fait prendre en photo ?",
    "a": "Du petit oiseau qui va sortir.",
    "type": "blondes"
  },
  {
    "q": "Au tribunal des couleurs, qui prend les décisions ?",
    "a": "Le vert, car il prend le vert dicte.",
    "type": "global"
  },
  {
    "q": "Il y a un boucher qui mesure 1 mètre 80, mais combien pèse-t-il ?",
    "a": "500g de boudin noir",
    "type": "global"
  },
  {
    "q": "Où trouve-t-on des chats marrants ?",
    "a": "Dans les livres. Parce qu'on y trouve des chats pitres.",
    "type": "global"
  },
  {
    "q": "Comment une blonde fait-elle pour faire un double de ses clefs ?",
    "a": "Elle les photocopie.",
    "type": "blondes"
  },
  {
    "q": "Comment appelle-t-on une blonde pendue par les pieds dans un garage ?",
    "a": "Une clé à pipe",
    "type": "beauf"
  },
  {
    "q": "qui a remporté le marathon de New-York de 2001 ?",
    "a": "Ben Laden, il avait deux tour d'avance.",
    "type": "dark"
  },
  {
    "q": "J'étais jeune et voulais devenir archéologue...",
    "a": "... ma carrière est maintenant en ruine.",
    "type": "global"
  },
  {
    "q": "Jusqu'à combien savent compter les geeks ?",
    "a": "404... car après, ils ne s'y retrouvent plus !",
    "type": "dev"
  },
  {
    "q": "Chéri, préfères-tu les femmes intelligentes ou belles ?",
    "a": "Aucune, car je n'aime que toi.",
    "type": "beauf"
  },
  {
    "q": "Pourquoi les hommes ne respectent-ils pas la loi ?",
    "a": "Parce qu'elle n'est pas au masculin.",
    "type": "beauf"
  },
  {
    "q": "Qu'est-ce que le coronavirus ?",
    "a": "C'est le seul truc chinois qui a tenu plus de deux semaines.",
    "type": "dark"
  },
  {
    "q": "Si une horloge sonne 13 fois, quelle heure est-il?",
    "a": "Il est l'heure de changer d'horloge.",
    "type": "global"
  },
  {
    "q": "Quelle est la résolution d'un informaticien pour la nouvelle année ?",
    "a": "Un 19\" pouces.",
    "type": "dev"
  },
  {
    "q": "Pourquoi les homophobes n'aiment pas les vélos ?",
    "a": "Parce qu'ils n'aiment pas les pédales.",
    "type": "dark"
  },
  {
    "q": "Quand Chuck Norris joue à shifumi dans un mirroir...",
    "a": "... il gagne contre son reflet...",
    "type": "global"
  },
  {
    "q": "Pourquoi une feuille se noie quand on la met dans l'eau ?",
    "a": "Parce qu'elle n'a pas pied.",
    "type": "global"
  },
  {
    "q": "Que dit un mec qui a perdu ses lunettes à son opticien ?",
    "a": "Mais t'es pas net Baptiste !",
    "type": "global"
  },
  {
    "q": "Wall Street n'est que la 3ème bourse au monde.",
    "a": "Il y a d'abord les deux de Chuck Norris.",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui a 5 bras, 3 jambes et 2 pieds ?",
    "a": "La ligne d’arrivée du marathon de Boston.",
    "type": "dark"
  },
  {
    "q": "Connaissez-vous le point commun entre Neymar et une femme ?",
    "a": "Les deux savent simuler.",
    "type": "limit"
  },
  {
    "q": "Comment appelle-t-on une personne douée en géographie au États-Unis ?",
    "a": "Un touriste.",
    "type": "global"
  },
  {
    "q": "Pourquoi les alpinistes aiment bien les blondes ?",
    "a": "Parce qu'ils n'ont pas peur du vide.",
    "type": "blondes"
  },
  {
    "q": "Pourquoi les hommes ne respecte t'il pas la loi ?",
    "a": "Parce qu'elle n'est pas au masculin.",
    "type": "beauf"
  },
  {
    "q": "Où vit une blonde amatrice de fleurs ?",
    "a": "Dans un marais, pour être en plein dans le vase !",
    "type": "blondes"
  },
  {
    "q": "Quel est l'animal le plus rapide du monde ?",
    "a": "Le poulet qui traverse le village Somalien.",
    "type": "dark"
  },
  {
    "q": "Que fait-on quand on questionne une personne de petite taille ?",
    "a": "Un nainterrogatoire",
    "type": "global"
  },
  {
    "q": "Si Chuck Norris dit \"Oui\" ou \"Non\" à un Ni Oui ni Non...",
    "a": "... c'est toi qui as perdu.",
    "type": "global"
  },
  {
    "q": "Que disent deux fesses dans une pirogue ?",
    "a": "Dis donc, ça commence à ramer du cul là non ?",
    "type": "beauf"
  },
  {
    "q": "Comment Pinocchio a découvert qu'il était en bois ?",
    "a": "Il s'est branlé et il a pris feu.",
    "type": "limit"
  },
  {
    "q": "Pourquoi les poules n'ont-elles pas de seins ?",
    "a": "Parce que les coqs n'ont pas de mains !",
    "type": "limit"
  },
  {
    "q": "Comment mieux apprendre à l’école ?",
    "a": "Il faut faire un tour dans un camp de concentration.",
    "type": "dark"
  },
  {
    "q": "Pourquoi une imprimante arabe ne peux pas fonctionner ?",
    "a": "Car elle n'a pas de papiers.",
    "type": "dark"
  },
  {
    "q": "Comment on dit bonjour aux femmes qui ont leur règles ?",
    "a": "Wesh, bien ou quoi le sang !",
    "type": "limit"
  },
  {
    "q": "Pourquoi les blondes frappent-elles le pain contre le mur ?",
    "a": "Pour casser la croûte !",
    "type": "blondes"
  },
  {
    "q": "Qu'est-ce qui permet à un ordinateur d'avancer dans l'eau ?",
    "a": "Les barrettes de RAMe !",
    "type": "dev"
  },
  {
    "q": "Pourquoi une brioche ne va jamais aux sports d'hiver ?",
    "a": "Parce qu'elle sait Pasquier !",
    "type": "global"
  },
  {
    "q": "Le point commun entre une naissance et une biscotte ?",
    "a": "Quand c'est noir, c'est raté !",
    "type": "dark"
  },
  {
    "q": "Pourquoi j'ai appelé mon pénis Bidou ?",
    "a": "Parce que quand je vais pisser, je s'coue Bidou.",
    "type": "limit"
  },
  {
    "q": "À quel endroit se retrouvent les poissons les plus sportifs ?",
    "a": "Dans une mare à thon",
    "type": "global"
  },
  {
    "q": "Comment s'appelle le fils de Monsieur et Madame Dipleu ?",
    "a": "Il s'appelle Homer Dipleu.",
    "type": "global"
  },
  {
    "q": "Si je télécharge illégalement depuis la Martinique…",
    "a": "Je suis un pirate des Caraïbes ?",
    "type": "global"
  },
  {
    "q": "Pourquoi le pervers a connecté sa clé au porc USB ?",
    "a": "Pour regarder des clips cochons.",
    "type": "beauf"
  },
  {
    "q": "Une femme discute avec une amie : \"J’ai un mari en or.\"",
    "a": "\"le mien, il est en taule.\"",
    "type": "global"
  },
  {
    "q": "Pourquoi prendre une assurance animalière à sa copine ?",
    "a": "Pour lui péter la chatte...",
    "type": "limit"
  },
  {
    "q": "Comment les développeurs se débarrassent des fantômes ?",
    "a": "En effectuant un XOR-cisme.",
    "type": "dev"
  },
  {
    "q": "Qu'est-ce qui est transparent et qui court dans les champs ?",
    "a": "Un troupeau de vitres",
    "type": "global"
  },
  {
    "q": "Connaissez-vous les soirées Bluetooth ?",
    "a": "Ces famuses soirées où tout le monde sans fil.",
    "type": "limit"
  },
  {
    "q": "L'amour, c'est comme la grippe...",
    "a": "... on l'attrape dans la rue, et on le résout au lit.",
    "type": "beauf"
  },
  {
    "q": "Si Mickey a quatre doigts...",
    "a": "c'est parce qu'il a fait un doigt d'honneur à Chuck Norris.",
    "type": "global"
  },
  {
    "q": "Un vieux proverbe dit : qui se branle face au vent...",
    "a": "... a le nombril tout gluant.",
    "type": "limit"
  },
  {
    "q": "L'humour noir, c'est comme les enfants qui ont le cancer,",
    "a": "ça ne vieillit jamais...",
    "type": "dark"
  },
  {
    "q": "C'est quoi la différence entre un homme et un sapin de Noël ?",
    "a": "Le nombre de boules",
    "type": "limit"
  },
  {
    "q": "Pourquoi met-on une selle sur un cheval ?",
    "a": "Parce que si on la met dessous, elle tombe.",
    "type": "global"
  },
  {
    "q": "Un jour Chuck Norris a joué à Mario.",
    "a": "Bowser lui a ramené la princesse et s'est excusé.",
    "type": "global"
  },
  {
    "q": "Que dit un arabe avant de faire un plongeon ?",
    "a": "Allah une, Allah deux, Allahu akbar...",
    "type": "dark"
  },
  {
    "q": "Quel est le point commun entre l'humour noir et l'eau ?",
    "a": "Tout le monde n'en a pas !",
    "type": "dark"
  },
  {
    "q": "Qu’est-ce qui sépare deux obsédés sexuels de trois salopes ?",
    "a": "Une porte de cockpit",
    "type": "limit"
  },
  {
    "q": "Les blondes sont surhumaines.",
    "a": "Elle sont à la fois cruches, gourdes, bananes et patates.",
    "type": "blondes"
  },
  {
    "q": "Les peintres utilisent, de l'imagination, de la créativité et...",
    "a": "De la peinture.",
    "type": "beauf"
  },
  {
    "q": "Où vit une blonde amatrice de fleurs ?",
    "a": "Dans un marais, pour être avec plein de vase !",
    "type": "blondes"
  },
  {
    "q": "Lorsque Chuck Norris va au cinéma et que son portable sonne...",
    "a": "On met sur pause.",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre une blonde et une patate ?",
    "a": "La patate est cultivée.",
    "type": "blondes"
  },
  {
    "q": "Quelle est la maladie la plus répandue chez les développeurs Rust ?",
    "a": "Le tétanos.",
    "type": "dev"
  },
  {
    "q": "À quoi jouaient les juifs de la Seconde Guerre mondiale ?",
    "a": "À la Nintend'Auschwitz.",
    "type": "dark"
  },
  {
    "q": "Pourquoi les portes sont des putes ?",
    "a": "Parce qu’elle se font touchée par tous le monde.",
    "type": "limit"
  },
  {
    "q": "Je ne dis pas que tu es une salope.",
    "a": "Mais tu es plus facile à pénétrer que la Pologne.",
    "type": "dark"
  },
  {
    "q": "Pourquoi les canards sont-ils toujours à l'heure ?",
    "a": "Parce qu'ils sont dans l'étang.",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on un duel entre une carotte et un petit-pois ?",
    "a": "Un Bonduelle.",
    "type": "global"
  },
  {
    "q": "Pourquoi les oiseaux volent-ils vers le sud ?",
    "a": "Car à pied, c'est beaucoup trop long.",
    "type": "beauf"
  },
  {
    "q": "Une vache maladroite, c'est parfait pour les barbecues.",
    "a": "Elle se viande plus vite.",
    "type": "global"
  },
  {
    "q": "Que dit la mère d'un gamer quand il est l'heure de manger ?",
    "a": "Alt Tab (A table)  !",
    "type": "global"
  },
  {
    "q": "Les maisons de retraite, c'est comme Koh-Lanta...",
    "a": "À la fin, il n'en restera qu'un.",
    "type": "dark"
  },
  {
    "q": "Toto si je te donne 50 gâteaux et tu en manges 48, tu as donc ?",
    "a": "Mal au ventre !",
    "type": "global"
  },
  {
    "q": "Quel est le comble du boulanger ?",
    "a": "Plus il a de la brioche, moins on voit sa baguette.",
    "type": "beauf"
  },
  {
    "q": "Qu'est-ce qui est pire qu'un bébé dans une poubelle ?",
    "a": "Un bébé dans deux poubelles",
    "type": "dark"
  },
  {
    "q": "La vie, c'est comme une boîte de chocolat !",
    "a": "Ça dure moins longtemps chez les gros !",
    "type": "dark"
  },
  {
    "q": "Chuck Norris a trouvé la huitième différence...",
    "a": "... dans le jeu des 7 différences.",
    "type": "global"
  },
  {
    "q": "Mon pote juif m'a demandé mon numéro.",
    "a": "Je lui ai dit que nous, on utilisait des noms.",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qu'une future mère toujours sur son portable ?",
    "a": "Une enceinte connectée.",
    "type": "beauf"
  },
  {
    "q": "Qu'est-ce qu'une prostituée qui se reconvertit dans la politique ?",
    "a": "Une députée",
    "type": "limit"
  },
  {
    "q": "Quel est l'animal poilu qui se rapproche le plus de l'homme ?",
    "a": "- Démis Roussos ?",
    "type": "global"
  },
  {
    "q": "Pourquoi l’opéra est il toujours propre ?",
    "a": "C’est là qu’il y a les meilleurs ballets.",
    "type": "global"
  },
  {
    "q": "Ce n’est pas l’habit qui fait le moine, …",
    "a": "… mais c’est le chinois qui fait l’habit.",
    "type": "dark"
  },
  {
    "q": "Que dit une bouteille en retard à son patron ?",
    "a": "Désolé, j'étais dans les bouchons !",
    "type": "global"
  },
  {
    "q": "Que fait une blonde contrebandière ?",
    "a": "Elle lave son argent sale à la machine à laver.",
    "type": "blondes"
  },
  {
    "q": "Pourquoi les Juifs sont-ils toujours propres ?",
    "a": "Parce qu'ils prennent des douches !",
    "type": "dark"
  },
  {
    "q": "Pourquoi les développeurs sont-ils en bonne santé ?",
    "a": "Parce qu'ils ont des fibres !",
    "type": "dev"
  },
  {
    "q": "Quelle est l'émission TV préférée des jardiniers constipés ?",
    "a": "Silence ça pousse.",
    "type": "global"
  },
  {
    "q": "Steve rentre dans un bar.",
    "a": "Le barman le met à la porte, car il ne sert pas les mineurs.",
    "type": "global"
  },
  {
    "q": "Pourquoi la girafe se fait arrêter par la police ?",
    "a": "Parce que c'est un cou-monté !",
    "type": "global"
  },
  {
    "q": "J'allais faire une blague sur l'erreur 504...",
    "a": "Mais elle est plus sur les serveurs.",
    "type": "dev"
  },
  {
    "q": "Je complimente toujours mes tomates quand elles poussent...",
    "a": "Ça les fait rougir.",
    "type": "global"
  },
  {
    "q": "Que fait-on à un enfant qui ne fait que perdre aux jeux vidéo ?",
    "a": "On le console.",
    "type": "global"
  },
  {
    "q": "Il existe deux types de mineurs :",
    "a": "L'un descend dans les mines, l'autre dans la cave.",
    "type": "dark"
  },
  {
    "q": "Comment fait-on pour tuer une blonde ?",
    "a": "On jette son rouge à lèvre sur l'autoroute !",
    "type": "blondes"
  },
  {
    "q": "Qu'est-ce qui est pire que de doigter sa sœur ?",
    "a": "Y trouver l'alliance de son père.",
    "type": "limit"
  },
  {
    "q": "Pourquoi les mathématiciens ont la peau douce ?",
    "a": "Car leur épilation est intégrale.",
    "type": "global"
  },
  {
    "q": "Si à la Saint Valentin elle te tient la main...",
    "a": "...vivement la Sainte Marguerite.",
    "type": "beauf"
  },
  {
    "q": "Quand Chuck Norris fait des pompes il ne s'abaisse pas...",
    "a": "...il soulève le sol.",
    "type": "global"
  },
  {
    "q": "Pourquoi les bots ne parlent pas avec les humains ?",
    "a": "Par peur de leur ressembler.",
    "type": "dev"
  },
  {
    "q": "Quel char d'assaut permet de construire et non de détruire ?",
    "a": "Le char pentier !",
    "type": "global"
  },
  {
    "q": "Pourquoi les portefeuilles sont-ils imperméables ?",
    "a": "Parce qu'on y met du liquide.",
    "type": "global"
  },
  {
    "q": "Le sperme, c’est comme un gros mensonge.",
    "a": "C’est toujours difficile à faire avaler !",
    "type": "limit"
  },
  {
    "q": "Si mon futur oncle crée le 4ème Reich comment je l'appellerai ?",
    "a": "Le für-oncle.",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qu'un noir et deux blancs dans un plan à trois ?",
    "a": "Un pain au chocolat",
    "type": "dark"
  },
  {
    "q": "Bon, on joue au poker ou on s'encule ?",
    "a": "Perso, je n'aime pas trop le poker alors...",
    "type": "beauf"
  },
  {
    "q": "Les humains, c'est comme le chocolat.",
    "a": "Ceux qui préfèrent le noir ont mauvais goût.",
    "type": "dark"
  },
  {
    "q": "Si Chuck Norris dort la lumière allumée...",
    "a": "c’est parce que le noir a peur de lui.",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qu'un spermatozoïde avec une valise ?",
    "a": "Un représentant de mes couilles.",
    "type": "limit"
  },
  {
    "q": "Chérie, pendant que tu dormais, tu m'as traité de connard",
    "a": "Je ne dormais pas...",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on une révolte dans des camps de concentration ?",
    "a": "Star wars",
    "type": "dark"
  },
  {
    "q": "La culture générale, c'est comme la confiture.",
    "a": "Moins tu en as, plus tu l'étales.",
    "type": "global"
  },
  {
    "q": "Pourquoi le prince Harry n’aime pas le rugby ?",
    "a": "Parce que le pilier a tué sa mère",
    "type": "dark"
  },
  {
    "q": "Pourquoi certain pigeons ne savent pas nager ?",
    "a": "Parce que les pigeons roucoulent.",
    "type": "global"
  },
  {
    "q": "Que se passe-t-il lorsqu'on écrase un diabétique ?",
    "a": "Il y a du caramel partout...",
    "type": "dark"
  },
  {
    "q": "Que fait une blonde quand elle a une idée derrière la tête ?",
    "a": "Elle se retourne",
    "type": "blondes"
  },
  {
    "q": "Quelle est la différence entre un jeu et un logiciel ?",
    "a": "Le prix de la licence !",
    "type": "dev"
  },
  {
    "q": "Pourquoi les charcutiers aiment-ils la mer ?",
    "a": "Parce qu'il y a des côtes de ports.",
    "type": "global"
  },
  {
    "q": "Pourquoi n'y a-t-il pas de noirs roux ?",
    "a": "Parce que Dieu ne punit jamais deux fois.",
    "type": "dark"
  },
  {
    "q": "Les filles, c'est comme les noms de domaine.",
    "a": "Celles que j'aime sont déjà prises.",
    "type": "dev"
  },
  {
    "q": "Quel est l'événement que fêtent tous les pharmaciens ?",
    "a": "La prise de la pastille",
    "type": "global"
  },
  {
    "q": "Une grosse queue qui rappelle un bon souvenir...",
    "a": "... ça reste dans les annales.",
    "type": "limit"
  },
  {
    "q": "Je ne suis pas raciste,",
    "a": "Pour preuve, mon jardinier, qui ramasse mon coton, est noir.",
    "type": "dark"
  },
  {
    "q": "Qu'elle est la différence entre l'Allemagne Nazie et la Chine ?",
    "a": "L'idéologie.",
    "type": "dark"
  },
  {
    "q": "Que fait un démon pour montrer l’étendue de ses pouvoirs ?",
    "a": "Une démonstration.",
    "type": "global"
  },
  {
    "q": "Quand Chuck Norris lance son code pour la première fois...",
    "a": "... il fonctionne.",
    "type": "dev"
  },
  {
    "q": "Tu veux entendre une blague sur le beurre ?",
    "a": "Finalement, je ne vais pas m'étaler.",
    "type": "global"
  },
  {
    "q": "Chuck Norris est capable de suivre quelqu'un...",
    "a": "... qui se trouve derrière lui.",
    "type": "global"
  },
  {
    "q": "J'ai crié \"JENGA !\" en classe...",
    "a": "On regardait un documentaire sur le 11 septembre.",
    "type": "dark"
  },
  {
    "q": "Quand quelqu'un perd un iPhone, est ce qu'on peut dire qu'il l'a...",
    "a": "paumé ?",
    "type": "global"
  },
  {
    "q": "Sur quel site internet peut-on trouver un lave-vaisselle pas cher ?",
    "a": "Meetic.",
    "type": "beauf"
  },
  {
    "q": "Quelle est la différence entre une blonde et un miroir ?",
    "a": "Le miroir réfléchit.",
    "type": "blondes"
  },
  {
    "q": "Qu'est-ce qu'un pirate informatique fait le mieux ?",
    "a": "Ce qui lui tient hackeur !",
    "type": "dev"
  },
  {
    "q": "Le prof dit à son élève : Ton devoir était mauvais.",
    "a": "QUOI ? Vous l'avez mangé ?",
    "type": "global"
  },
  {
    "q": "Quelle est la saison préférée d'un grimpeur ?",
    "a": "L'hiver, car il pleut des cordes.",
    "type": "global"
  },
  {
    "q": "On aurait dû filmer notre nuit d'amour !",
    "a": "Oh, moi tu sais, les courts métrages...",
    "type": "limit"
  },
  {
    "q": "Qu'est-ce qu'il faut dire aux noirs pour qu'ils partent dormir ?",
    "a": "DARK VADOR",
    "type": "dark"
  },
  {
    "q": "Que fait un arbre seul dans le désert ?",
    "a": "Il joue à cache-cache mais il est cramé.",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre un livre et un Arabe ?",
    "a": "Le livre a ses papiers.",
    "type": "dark"
  },
  {
    "q": "Quand un avocat n'est pas cru...",
    "a": "Est-ce qu'on peut dire que son client est cuit ?",
    "type": "global"
  },
  {
    "q": "Que dit une antenne TV à un paratonnerre ?",
    "a": "Tu y crois, toi, au coup de foudre ?",
    "type": "global"
  },
  {
    "q": "Le sperme c'est comme la vérité,",
    "a": "soit ça saute aux yeux, soit c'est dur à avaler.",
    "type": "limit"
  },
  {
    "q": "Quelle est la différence entre une blonde et un Pokémon ?",
    "a": "Le Pokémon évolue.",
    "type": "blondes"
  },
  {
    "q": "Comment reconnaît-on un aveugle sur une plage naturiste ?",
    "a": "Ce n'est pas dur !",
    "type": "beauf"
  },
  {
    "q": "Quel est le point commun entre un écrou de Bugatti et une Twingo ?",
    "a": "Le prix",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on une fleur qui prend sa graine à moitié ?",
    "a": "Une migraine.",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui commence par un B et qui finit par un G (jet) ?",
    "a": "Une branlette",
    "type": "limit"
  },
  {
    "q": "Quel est le moyen de transport le plus populaire au 18ème siècle ?",
    "a": "Le noir",
    "type": "dark"
  },
  {
    "q": "Pourquoi les japonais sont-ils stressés ?",
    "a": "Parce qu'ils se font trop de sushis !",
    "type": "global"
  },
  {
    "q": "Pourquoi les orphelins ont des iPhone X ?",
    "a": "Parce qu'il n'y a pas de bouton HOME.",
    "type": "dark"
  },
  {
    "q": "Pourquoi Bruce Lee a t'il les dents propres ?",
    "a": "Parce qu'il se Bruce Lee dents !",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui est rouge, blanc et noir ?",
    "a": "Un panda qui a pris un coup de soleil.",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre une poule et un canard ?",
    "a": "Ça n'a rien aviaire.",
    "type": "global"
  },
  {
    "q": "Pourquoi les écolos aiment bien les lépreux ?",
    "a": "Parce qu'ils sont biodégradables",
    "type": "dark"
  },
  {
    "q": "Quel est le point commun entre une vitre et un soldat ?",
    "a": "On y voit à travers.",
    "type": "dark"
  },
  {
    "q": "Maman, est-ce que tu m'aimes ?",
    "a": "Au vu du prix auquel je t'ai acheté, y a intérêt !",
    "type": "dark"
  },
  {
    "q": "L'index.js, c'est comme ton cœur...",
    "a": "... si il tombe en panne y'a tout qui foire.",
    "type": "dev"
  },
  {
    "q": "Quel est le jeu auquel les orphelins ne peuvent pas jouer ?",
    "a": "Le loup famille",
    "type": "dark"
  },
  {
    "q": "Comment appelle-t-on un chien sans organes ?",
    "a": "On ne l'appelle pas, il est mort.",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qu'une carotte dans une flaque d'eau ?",
    "a": "Un bonhomme de neige en été.",
    "type": "global"
  },
  {
    "q": "Quel est le dinosaure qui aime le plus le vélo en groupe ?",
    "a": "Le vélo 6 raptor",
    "type": "global"
  },
  {
    "q": "Un développeur non-binaire qui code, ça ferait quoi ?",
    "a": "Ça causerait des bugs.",
    "type": "dev"
  },
  {
    "q": "Chuck Norris peut gagner un Grand Prix de F1...",
    "a": "... à bord d'une tractopelle.",
    "type": "global"
  },
  {
    "q": "Pourquoi faut-il craindre le soleil ?",
    "a": "Parce que c'est le plus grand des astres.",
    "type": "global"
  },
  {
    "q": "Comment tu vas au travail ?",
    "a": "Moi je vais en vélo d'appartement à mon télétravail !",
    "type": "global"
  },
  {
    "q": "Quel est le comble pour un policier ?",
    "a": "Arrêter les oiseaux parce qu'ils volent !",
    "type": "global"
  },
  {
    "q": "Chuck Norris x 0 = Chuck Norris.",
    "a": "On n'élimine pas Chuck Norris aussi facilement.",
    "type": "global"
  },
  {
    "q": "Comment s'appellent les poils de couille déjà ?",
    "a": "Je m'en souviens plus bien...",
    "type": "limit"
  },
  {
    "q": "Comment appelle-t-on un bug sur une plateforme musicale ?",
    "a": "Une Spoti-faille.",
    "type": "dev"
  },
  {
    "q": "Ne pensez surtout pas que les Ch'tis soient idiots.",
    "a": "Certains sont sur Douai.",
    "type": "global"
  },
  {
    "q": "Pourquoi on met une selle sur un cheval ?",
    "a": "Parce qu'en dessous, elle tomberait.",
    "type": "global"
  },
  {
    "q": "Pourquoi n'y a t'il pas de juifs sur Saturne ?",
    "a": "Car c'est une planète gazeuse.",
    "type": "dark"
  },
  {
    "q": "Un jour, Chuck Norris a couru si vite...",
    "a": "... qu'il a failli se rentrer dedans.",
    "type": "global"
  },
  {
    "q": "Quel est le plus beau jour de sa vie pour un roux?",
    "a": "Son premier cheveu blanc.",
    "type": "dark"
  },
  {
    "q": "C'est l'histoire du nain aux 26 enfants.",
    "a": "Elle est courte, mais elle est bonne.",
    "type": "limit"
  },
  {
    "q": "Un jour Chuck Norris a eu un zéro en latin...",
    "a": "Depuis, c'est une langue morte.",
    "type": "global"
  },
  {
    "q": "Pourquoi Paris ne peut pas jouer aux échecs ?",
    "a": "Parce qu'il lui manque la Dame.",
    "type": "dark"
  },
  {
    "q": "Connaissez-vous la blague sur les magasins ?",
    "a": "En-tout-cas, elle a supermarché.",
    "type": "global"
  },
  {
    "q": "Le fusil à pompe de Chuck Norris est en prison...",
    "a": "Pour port d'arme illégale.",
    "type": "global"
  },
  {
    "q": "A quelle fête vend-on le plus de rasoirs au Portugal ?",
    "a": "A la fête des mères.",
    "type": "beauf"
  },
  {
    "q": "C'est l'histoire d'un poil. Avant, il était bien.",
    "a": "Maintenant, il est pubien.",
    "type": "global"
  },
  {
    "q": "C'est quoi un morceau de patate qui tombe sur la planète ?",
    "a": "Une météofrite.",
    "type": "beauf"
  },
  {
    "q": "J'ai mis une SDF enceinte...",
    "a": "... comme ça elle a le ventre plein pendant 9 mois.",
    "type": "limit"
  },
  {
    "q": "Que dit-on d'une voyante qui lit dans le sucre ?",
    "a": "Qu'elle est extra-glucide !",
    "type": "global"
  },
  {
    "q": "Pourquoi les développeurs ont-ils toujours le même style ?",
    "a": "Car CSS'style !",
    "type": "dev"
  },
  {
    "q": "Quel son fait la cigale d'un développeur ?",
    "a": "Css... css... css... css... css...",
    "type": "dev"
  },
  {
    "q": "\"J'apprends mes devoirs\", c'est à quel temps, Toto ?",
    "a": "Du temps perdu Madame.",
    "type": "global"
  },
  {
    "q": "Quand mon verre est plein, je le vide",
    "a": "Quand mon verre est vide, je me plains !",
    "type": "beauf"
  },
  {
    "q": "C'est l'histoire du petit déjeuner, vous la connaissez ?",
    "a": "Non ? Pas de bol.",
    "type": "global"
  },
  {
    "q": "Comment répare-t-on un fichier corrompu ?",
    "a": "On lui donne encore plus d'argent !",
    "type": "dev"
  },
  {
    "q": "Tu ne peux pas être raciste ...",
    "a": "... si tu as exterminé toutes les autres races.",
    "type": "dark"
  },
  {
    "q": "Pourquoi faut-il toujours écouter Jésus ?",
    "a": "Parce que lui au moins il est fixé.",
    "type": "dark"
  },
  {
    "q": "Comment appelle-t-on un enfant qui tue son père et sa mère ?",
    "a": "Un orphelin.",
    "type": "dark"
  },
  {
    "q": "Quel est l'animal que les informaticiens possèdent le plus ?",
    "a": "Une souris !",
    "type": "global"
  },
  {
    "q": "La France, c'est comme un paquet de Dragibus.",
    "a": "Il y a de toutes les couleurs.",
    "type": "dark"
  },
  {
    "q": "Que dit un Africain quand il loupe une cartouche ?",
    "a": "Oups, j'ai tiré à blanc.",
    "type": "dark"
  },
  {
    "q": "Comment appelle-t-on une entreprise dirigée par une blonde ?",
    "a": "Une Tarte-Up",
    "type": "blondes"
  },
  {
    "q": "Je connais un esquimau en phase terminale...",
    "a": "Il est à l'Arctique de la mort.",
    "type": "dark"
  },
  {
    "q": "Tu connais l'homme qui a 5 pénis ?",
    "a": "Apparemment, son slip lui va comme un gant.",
    "type": "beauf"
  },
  {
    "q": "Quel bout de la corde envoie-t-on à sa belle-mère qui se noie ?",
    "a": "Les deux",
    "type": "beauf"
  },
  {
    "q": "Pourquoi le vélo d'Hitler était bleu ?",
    "a": "Parce qu'il était sponsorisé Butagaz !",
    "type": "dark"
  },
  {
    "q": "Pourquoi les développeurs n'aiment pas les forêts ?",
    "a": "C'est rempli de bugs !",
    "type": "dev"
  },
  {
    "q": "Si un noir veut me prendre par les sentiments.",
    "a": "Je peux dire qu'il mamadou ?",
    "type": "limit"
  },
  {
    "q": "Quelqu'un explique quelque chose à un aveugle.",
    "a": "Il répond \"Ah ok, je vois !\"",
    "type": "dark"
  },
  {
    "q": "Quel est le point commun entre le C et les impôts ?",
    "a": "Il faut tout déclarer.",
    "type": "dev"
  },
  {
    "q": "Quel est le comble pour un vétérinaire ?",
    "a": "C'est d'être malade comme un chien.",
    "type": "global"
  },
  {
    "q": "Quel est le comble pour un joueur de rugby ?",
    "a": "Se faire plaquer par sa femme.",
    "type": "beauf"
  },
  {
    "q": "Quelles sont les chaussures préférées des alligators ?",
    "a": "Les crocs codiles.",
    "type": "global"
  },
  {
    "q": "Tu veux que je te raconte une blague à l'envers ?",
    "a": "Alors commence par rire.",
    "type": "global"
  },
  {
    "q": "C'est quoi une blonde conne ?",
    "a": "Bah une blonde tout ce qu'il y a de plus normal.",
    "type": "blondes"
  },
  {
    "q": "Comment appelle-t-on six prostituées allemandes ?",
    "a": "Une scie sauteuse Bosch.",
    "type": "limit"
  },
  {
    "q": "Qu'est-ce qu'un singe qui mange du riz avec des baguettes ?",
    "a": "Un Japonègre",
    "type": "dark"
  },
  {
    "q": "Savez-vous comment la femme d'Hitler est morte ?",
    "a": "En se trompant de douche.",
    "type": "dark"
  },
  {
    "q": "Pourquoi un ordinateur se gratte-t-il tout le temps ?",
    "a": "Car il a des puces.",
    "type": "dev"
  },
  {
    "q": "Comment fait-on descendre sa belle-mère d'un arbre ?",
    "a": "En coupant la corde.",
    "type": "dark"
  },
  {
    "q": "Robinson Crusoé habitait-t-il une île déserte ?",
    "a": "Non, puisqu'il y habitait.",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on un ascenseur en Amérique ?",
    "a": "En appuyant sur le bouton.",
    "type": "global"
  },
  {
    "q": "Que dit une feuille à sa femme en colère ?",
    "a": "- Je ne voulais pas te froisser.",
    "type": "global"
  },
  {
    "q": "C'est un panda qui en avait marre de la vie et un jour...",
    "a": "Il se panda...",
    "type": "dark"
  },
  {
    "q": "Comment appelle-t-on une lesbienne qui n'a pas de seins ?",
    "a": "Une homoplate.",
    "type": "limit"
  },
  {
    "q": "Emma n'a pas de bras. On frappe à la porte. Qui est là ?",
    "a": "Bah pas Emma...",
    "type": "dark"
  },
  {
    "q": "Quel est l'animal le plus chanceux ?",
    "a": "Le hibou puisque sa femme est chouette.",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre des haricots et un pet ?",
    "a": "Environ 1 heure.",
    "type": "beauf"
  },
  {
    "q": "Si un cycliste est fou...",
    "a": "... est-ce qu'on peux dire qu'il perds les pédales ?",
    "type": "global"
  },
  {
    "q": "Comment s'appellent les parents de l'homme invisible ?",
    "a": "Les transparents.",
    "type": "global"
  },
  {
    "q": "Que dit une pierre à une autre pierre ?",
    "a": "Rien : les pierres ne parlent pas !",
    "type": "global"
  },
  {
    "q": "Quelle est la différence entre un séducteur et un violeur ?",
    "a": "La patience",
    "type": "dark"
  },
  {
    "q": "À quoi sert le Dolipranus ?",
    "a": "À aller mieux lorsque tu as la tête dans le cul !",
    "type": "limit"
  },
  {
    "q": "J'avais une blague sur les Portugais.",
    "a": "Mais ce n'était pas très constructif.",
    "type": "global"
  },
  {
    "q": "Quel composant a un classement correct dans la société ?",
    "a": "La carte maire",
    "type": "dev"
  },
  {
    "q": "Comment surprendre un aveugle ?",
    "a": "Vous laissez la ventouse dans les toilettes.",
    "type": "dark"
  },
  {
    "q": "Quel est la voiture préférée des arabes ?",
    "a": "Les voitures sans surveillances.",
    "type": "dark"
  },
  {
    "q": "Quel est l'avantage d'être Chinois ?",
    "a": "De pouvoir acheter local n'importe où.",
    "type": "dark"
  },
  {
    "q": "Comment appelle-t-on un nain qui travaille à la Poste ?",
    "a": "Un nain posteur",
    "type": "global"
  },
  {
    "q": "Quelle est la partie de la voiture la plus dangereuse ?",
    "a": "La conductrice.",
    "type": "beauf"
  },
  {
    "q": "Avant j'étais raciste, mais j'ai perdu mon rasime.",
    "a": "Un arabe me l'a volé.",
    "type": "dark"
  },
  {
    "q": "Que demande un chat dans une pharmacie ?",
    "a": "Avez-vous du sirop pour ma toux ?",
    "type": "global"
  },
  {
    "q": "Le parking est cher ces temps-ci...",
    "a": "Chaque jour j'ai une facture de 135 € !",
    "type": "global"
  },
  {
    "q": "L'humour noir, c'est raciste.",
    "a": "Alors pourquoi on ne crée pas l'humour blanc ?",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qui est transparent et qui sent la carotte ?",
    "a": "Un pet de lapin.",
    "type": "global"
  },
  {
    "q": "Plus on me tire par la queue, plus je chante. Que suis-je ?",
    "a": "Une cloche",
    "type": "global"
  },
  {
    "q": "Comment on appelle une situation qui est gérée ?",
    "a": "Une situation sous CTRL",
    "type": "dev"
  },
  {
    "q": "Chuck Norris vends le jeu, gagne des millions...",
    "a": "... puis crée le jeu...",
    "type": "dev"
  },
  {
    "q": "Pourquoi l'agriculteur écrit sur les céréales ?",
    "a": "Parce qu'il Marc Lavoine",
    "type": "global"
  },
  {
    "q": "Quel était le couteau préféré de Jean-Marie Le Pen ?",
    "a": "Le couteau à beur.",
    "type": "dark"
  },
  {
    "q": "Quel est le réseau social où tout le monde se prend la tête ?",
    "a": "Discord",
    "type": "dev"
  },
  {
    "q": "Comment appelle-t-on un chat qui éteint des feux ?",
    "a": "Un chat-peur pompier",
    "type": "global"
  },
  {
    "q": "Une fois, Chuck Norris a frôlé la mort.",
    "a": "Elle ne s'en est jamais remise...",
    "type": "global"
  },
  {
    "q": "Qu'accepte un geek a son mariage ?",
    "a": "Les conditions et termes d'utilisation.",
    "type": "dev"
  },
  {
    "q": "Pourquoi les girafes ont-elles un long cou ?",
    "a": "Parce qu'elles puent du cul",
    "type": "global"
  },
  {
    "q": "Que fait-on lorsqu'un bébé s'étouffe ?",
    "a": "On recule de quelques centimètres.",
    "type": "dark"
  },
  {
    "q": "Docteur, j'ai besoin de lunettes.",
    "a": "Oui certainement. Ici, c'est une banque.",
    "type": "global"
  },
  {
    "q": "Comment est-ce que les abeilles communiquent entre elles ?",
    "a": "Par e-miel",
    "type": "global"
  },
  {
    "q": "Hey Google, pourquoi je suis célibataire ?",
    "a": "D'accord ! J'ouvre la caméra.",
    "type": "beauf"
  },
  {
    "q": "Dans la vie, 2 mots t'ouvriront beacoup de portes...",
    "a": "Pousser et tirer.",
    "type": "global"
  },
  {
    "q": "Mon humour est tellement noir...",
    "a": "... que son code hexadécimal est #000000.",
    "type": "dev"
  },
  {
    "q": "Comment se caractérise la thalassophobie ?",
    "a": "On a une peur bleue de l'eau.",
    "type": "global"
  },
  {
    "q": "J'avais une blague sur les orphelins.",
    "a": "Mais j'ai décidé de l'abandonner...",
    "type": "dark"
  },
  {
    "q": "Quel est le comble pour un plombier ?",
    "a": "Que ses clients prennent la fuite !",
    "type": "global"
  },
  {
    "q": "Que dit-on en Afrique quand un lieu est bondé ?",
    "a": "Il est noir de monde...",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qui est bleu, blanc et rouge ?",
    "a": "Un schtroumf qui saigne du nez.",
    "type": "global"
  },
  {
    "q": "J'allais faire une blague sur l'erreur 404...",
    "a": "Je ne l'ai pas trouvée...",
    "type": "dev"
  },
  {
    "q": "Que se passe-t-il lorsque deux poissons se disputent ?",
    "a": "Le thon monte.",
    "type": "global"
  },
  {
    "q": "Un jour, quelqu'un a dit à Inch d'aller à Marrakech...",
    "a": "Et Inch alla !",
    "type": "dark"
  },
  {
    "q": "Comment appelle - t - on une pute qui ne se lave pas ?",
    "a": "Une sale pute.",
    "type": "limit"
  },
  {
    "q": "Si un gay m'attaque dans la rue...",
    "a": "On peut dire que c'est un guet-apens ?",
    "type": "global"
  },
  {
    "q": "Les enfants c'est comme les clés.",
    "a": "Quand tu les perds tu en fais d'autres.",
    "type": "dark"
  },
  {
    "q": "Un jour, les flemmards domineront le monde.",
    "a": "Mais pas demain. La flemme.",
    "type": "global"
  },
  {
    "q": "Mon humour est tellement noir...",
    "a": "... qu'il manque d'eau et de nourriture.",
    "type": "dark"
  },
  {
    "q": "Monsieur et madame Cale ont un fils, comment s'appelle-t-il ?",
    "a": "Medhi",
    "type": "global"
  },
  {
    "q": "Que fait une blonde enceinte de jumeaux ?",
    "a": "Elle cherche le deuxieme père",
    "type": "blondes"
  },
  {
    "q": "J'ai vu un alien dans le frigo.",
    "a": "Il m'a dit : \"Ils sont extra tes restes\".",
    "type": "global"
  },
  {
    "q": "Les villageois de Minecraft ne sont que des images…",
    "a": "ce sont des .png.",
    "type": "dev"
  },
  {
    "q": "J'aimerais qu'il y ait quelque chose entre nous...",
    "a": "Un mur, ça me va !",
    "type": "global"
  },
  {
    "q": "De quelle couleur est le ciel à Paris ?",
    "a": "On sait pas, on le voit jamais.",
    "type": "global"
  },
  {
    "q": "J'ai adopté un cerf, je l'ai appelé Danette.",
    "a": "C'est la crème des cerfs.",
    "type": "global"
  },
  {
    "q": "Pourquoi Napoléon n'a jamais déménagé ?",
    "a": "Parce qu'il avait un Bonaparte.",
    "type": "global"
  },
  {
    "q": "Quelle est la nourriture préférée d'un cannibal ?",
    "a": "Le croque-monsieur.",
    "type": "global"
  },
  {
    "q": "La prime de rentrée scolaire à 390 € c'est abusé.",
    "a": "La PS5 coûte 400 €.",
    "type": "global"
  },
  {
    "q": "Quelle est la carte pokémon la plus rare en Afrique ?",
    "a": "L'énergie eau.",
    "type": "dark"
  },
  {
    "q": "Les élèves, c'est comme les vêtements,",
    "a": "quand il fait beau, ils sèchent.",
    "type": "global"
  },
  {
    "q": "Comment casser les dents d'une blonde?",
    "a": "Tu dessines une bite sur un mur.",
    "type": "limit"
  },
  {
    "q": "Un clown arrive chez le docteur.",
    "a": "Docteur, vite, je me sens tout drôle...",
    "type": "global"
  },
  {
    "q": "Mon humour est tellement noir...",
    "a": "... qu'il traverse la mer Méditerranée.",
    "type": "dark"
  },
  {
    "q": "Comment s'appelle un agent secret qui regarde un porno ?",
    "a": "James Band",
    "type": "limit"
  },
  {
    "q": "Les seins c'est comme l'argent.",
    "a": "Ceux qui en ont ne veulent pas partager.",
    "type": "beauf"
  },
  {
    "q": "Pourquoi il n'y a plus de Mammouth ?",
    "a": "Parce qu'il n'y a plus de Papouth.",
    "type": "global"
  },
  {
    "q": "Melon et Melèche jouent au Scrabble.",
    "a": "Melon pioche le W et Melèche le Q.",
    "type": "limit"
  },
  {
    "q": "Vous savez pourquoi les pets puent ?",
    "a": "Pour que les sourds en profitent !",
    "type": "global"
  },
  {
    "q": "Que dit un ordinateur pour draguer ?",
    "a": "Coucou, tu veux voir mes 64 bits ?",
    "type": "dev"
  },
  {
    "q": "Pourquoi Lenny trace un trait sur la phrase ?",
    "a": "Parce que Lenny barre !",
    "type": "beauf"
  },
  {
    "q": "Comment appelle-t-on une africaine enceinte ?",
    "a": "Deux pour le prix d'un.",
    "type": "dark"
  },
  {
    "q": "Pourquoi as-tu mangé tes devoirs ?",
    "a": "Le prof a dit que c'était du gâteau.",
    "type": "global"
  },
  {
    "q": "Que fait un développeur en python qui a trop bu ?",
    "a": "Il va faire pypi !",
    "type": "dev"
  },
  {
    "q": "Quel est l'endroit le moins vu de stackoverflow ?",
    "a": "La page d'accueil.",
    "type": "dev"
  },
  {
    "q": "Quel est le comble pour un kangourou ?",
    "a": "Avoir des poches sous les yeux.",
    "type": "global"
  },
  {
    "q": "Comment sont les gardes du corps de Sonic ?",
    "a": "Ses gars, c'est du lourd.",
    "type": "dev"
  },
  {
    "q": "Dans quel continent se trouve l'Allemagne ?",
    "a": "L'Allemagne est en nazie.",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce que les enfants usent le plus à l'école ?",
    "a": "Le professeur !",
    "type": "global"
  },
  {
    "q": "Que cause une éclipse durant le ramadan ?",
    "a": "3 minutes pour vite manger.",
    "type": "dark"
  },
  {
    "q": "L'humour noir c'est comme les parents...",
    "a": "... certains n'en n'ont pas.",
    "type": "dark"
  },
  {
    "q": "Que fait une blonde sur une planche de surf ?",
    "a": "Elle cherche la voile.",
    "type": "blondes"
  },
  {
    "q": "$ npm find LaFemmeDeMaVie",
    "a": "Error: Unable to find package ‘LaFemmeDeMaVie’",
    "type": "dev"
  },
  {
    "q": "Le sexe, c'est l'inverse des maths.",
    "a": "Plus c'est dur et mieux ça rentre.",
    "type": "limit"
  },
  {
    "q": "Quel est le comble pour un agriculteur ?",
    "a": "Ne pas avoir de détracteurs.",
    "type": "global"
  },
  {
    "q": "Il ne faut pas donner du pain aux canards...",
    "a": "Aux connards non plus !",
    "type": "beauf"
  },
  {
    "q": "Chuck Norris a gagné un tournoi de poker...",
    "a": "avec des cartes Pokémon.",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on les minorités sexuelles au Portugal ?",
    "a": "LGBTP.",
    "type": "dark"
  },
  {
    "q": "Des scientifiques ont trouvé de l'eau sur Mars !",
    "a": "Mars 1 - 0 Afrique",
    "type": "dark"
  },
  {
    "q": "La peur de tomber,",
    "a": "...c'est ce qui fait grimacer les gens qui se pendent.",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qui est jaune et qui court ?",
    "a": "Un Chinois qui a raté son bus.",
    "type": "dark"
  },
  {
    "q": "Comment appelle-t-on deux noirs dans un sac de couchage ?",
    "a": "Un Twix",
    "type": "dark"
  },
  {
    "q": "Comment une blonde éteint la lumière le soir ?",
    "a": "En fermant les yeux.",
    "type": "blondes"
  },
  {
    "q": "Quel est le collectif le plus rentable ?",
    "a": "Le collectif Mais Tissez !!",
    "type": "global"
  },
  {
    "q": "Quel est le met le plus apprécié des toxicomanes ?",
    "a": "L'œuf à la coke",
    "type": "global"
  },
  {
    "q": "Quelle est la dernière chose que Lady Diana ait mangé ?",
    "a": "Le volant",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qu'un grain de riz dans un lavabo ?",
    "a": "Le vomi d'un Somalien",
    "type": "dark"
  },
  {
    "q": "Qu'elle est la salle de sport préféré des obèses ?",
    "a": "Le Basic Frite.",
    "type": "dark"
  },
  {
    "q": "Comment on appelle t’on un voleur de viagra ?",
    "a": "Un criminel endurci !",
    "type": "limit"
  },
  {
    "q": "Qu'est-ce qu'une blonde avec de l'eau dans la bouche ?",
    "a": "Une cruche",
    "type": "blondes"
  },
  {
    "q": "Qu’est ce qu’on a avec un soutien-gorge Disney ?",
    "a": "Des seins animés.",
    "type": "limit"
  },
  {
    "q": "Pourquoi avez-vous frappé cet homme sourd ?",
    "a": "C'était un malentendu !",
    "type": "global"
  },
  {
    "q": "Chuck Norris n'a pas de montre...",
    "a": "... il décide de l'heure qu'il est.",
    "type": "global"
  },
  {
    "q": "Que dit-on d'un chauffeur de train qui devient fou ?",
    "a": "Il déraille.",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on une personne agréable à Paris ?",
    "a": "Un touriste.",
    "type": "global"
  },
  {
    "q": "π² va dans un bar. Que fait-il 5 minutes plus tard ?",
    "a": "Il fait ππ !",
    "type": "global"
  },
  {
    "q": "Quand est ce que Windows ne bug pas ?",
    "a": "Quand l'ordinateur est éteint.",
    "type": "dev"
  },
  {
    "q": "Je suis Tintin, mais je ne suis pas Tintin. Qui suis-je ?",
    "a": "Milou.",
    "type": "global"
  },
  {
    "q": "Quel est le language de programmation préféré de Hitler ?",
    "a": "Le CSS",
    "type": "dark"
  },
  {
    "q": "Comment peut-on aussi appeler un ingénieur du son ?",
    "a": "Un stéréotype",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qu'une bouteille qui voit l'avenir ?",
    "a": "Une bouteille devin",
    "type": "global"
  },
  {
    "q": "Quel est le collectif le plus rentable ?",
    "a": "Le collectif Mais Tissez !",
    "type": "global"
  },
  {
    "q": "L'humour noir c'est comme les parents...",
    "a": "... certains en n'ont pas.",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qui est vert et qui pue ?",
    "a": "Un scout mort au fond d'un bois.",
    "type": "dark"
  },
  {
    "q": "Quelle est la seule chose à ne jamais dire à un Juif ?",
    "a": "Ça gaze ?",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce que ça donne une tempête à Halloween ?",
    "a": "Des vents pires.",
    "type": "global"
  },
  {
    "q": "Ce que j'ai en commun avec mon mari ?",
    "a": "On s'est mariés le même jour.",
    "type": "beauf"
  },
  {
    "q": "Quel est le comble pour un aveugle ?",
    "a": "Avoir un sentiment de déjà vu.",
    "type": "global"
  },
  {
    "q": "Que font les développeurs le matin ?",
    "a": "Ils boivent leur CoffeeScript.",
    "type": "dev"
  },
  {
    "q": "Quel est le comble pour un cuistot ?",
    "a": "Ne pas être dans son assiette.",
    "type": "global"
  },
  {
    "q": "Attention au chien !",
    "a": "Il est si petit que vous pourriez marcher dessus.",
    "type": "global"
  },
  {
    "q": "Pourquoi le patinage artistique est pénible ?",
    "a": "Car le patin agace.",
    "type": "global"
  },
  {
    "q": "Vous savez comment on dit se nourrir en Somalien ?",
    "a": "Eux non plus.",
    "type": "dark"
  },
  {
    "q": "Dis à ta mère de manger moins de citron.",
    "a": "Ma bite est toute fripée.",
    "type": "limit"
  },
  {
    "q": "Que fait un pigeon portugais qui vole en arrière ?",
    "a": "Il roucoule !",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui a 2 branches, mais pas de feuilles ?",
    "a": "Des lunettes.",
    "type": "global"
  },
  {
    "q": "- Chang, fait moi 20 pompes !",
    "a": "- D'accord Monsieur, quelle pointure ?",
    "type": "dark"
  },
  {
    "q": "Que dit un cuisinier quand il rate une omelette ?",
    "a": "Des œufs laids",
    "type": "global"
  },
  {
    "q": "Quel est l'hokage qui reçu le plus d'attentats ?",
    "a": "Kakashi Hatake.",
    "type": "global"
  },
  {
    "q": "Qu'est-ce que deux fous avec des mitraillettes ?",
    "a": "Une fousillade.",
    "type": "global"
  },
  {
    "q": "Pourquoi Hulk a-t-il un beau jardin ?",
    "a": "Parce qu'il a la main verte.",
    "type": "global"
  },
  {
    "q": "Que dit une bière quand elle tombe dans l'eau ?",
    "a": "Je sais panaché.",
    "type": "beauf"
  },
  {
    "q": "Qu'est-ce qui est rouge et qui fait mal aux dents ?",
    "a": "Une brique.",
    "type": "global"
  },
  {
    "q": "Vous connaissez l'histoire de l'armoire ?",
    "a": "Elle n'est pas commode.",
    "type": "global"
  },
  {
    "q": "Avec quel fromage peut-on faire grossir les seins ?",
    "a": "Du Boursin.",
    "type": "limit"
  },
  {
    "q": "Pourquoi Mario attends devant les toilettes ?",
    "a": "Parce que Yoshi...",
    "type": "global"
  },
  {
    "q": "Que redoutent le plus les ouvriers de Tchernobyl ?",
    "a": "Le radiateur",
    "type": "dark"
  },
  {
    "q": "Quel est le légume le plus bête ?",
    "a": "Le chicon, car il est archi con.",
    "type": "global"
  },
  {
    "q": "J'ai dit une blague sur les déserts...",
    "a": "... mais elle n'a pas plu.",
    "type": "global"
  },
  {
    "q": "Sur quel métier les chiens peuvent-ils exercer ?",
    "a": "Electrichien !",
    "type": "global"
  },
  {
    "q": "Comment une blonde tue-t-elle un ver de terre ?",
    "a": "Elle l'enterre.",
    "type": "blondes"
  },
  {
    "q": "Un âne dit a un autre : comment tu t'appelles ?",
    "a": "Bob, dit l'âne.",
    "type": "global"
  },
  {
    "q": "Comment dit-on \"Castration\", en espagnol ?",
    "a": "Adios, à mes gosses !",
    "type": "limit"
  },
  {
    "q": "Qu'est-ce qu'un terroriste sur un fauteuil roulant ?",
    "a": "Une RC-XD",
    "type": "dev"
  },
  {
    "q": "Quelle est la partie la plus blanche chez un noir ?",
    "a": "Son maître",
    "type": "dark"
  },
  {
    "q": "Tous les champigons sont comestibles",
    "a": "Certains uniquement une fois",
    "type": "global"
  },
  {
    "q": "Ta mère est tellement grosse.",
    "a": "Que quand elle sort y a une éclipse.",
    "type": "dark"
  },
  {
    "q": "Quelle est la chanteuse préférée des serruriers ?",
    "a": "Alicia Keys.",
    "type": "global"
  },
  {
    "q": "Que dit un égyptien qui se fiche de sa capitale ?",
    "a": "I dont Caire",
    "type": "global"
  },
  {
    "q": "Un jour, Dieu demanda au coca de coller...",
    "a": "... et le Coca-Cola.",
    "type": "global"
  },
  {
    "q": "Que fais un zoophile dans une ferme ?",
    "a": "Il passe du coq à l'âne...",
    "type": "limit"
  },
  {
    "q": "Deux gars sont au camping, l'un dit :",
    "a": "On va dormir ça te tente ?",
    "type": "global"
  },
  {
    "q": "Maman, j'ai peur du noir !",
    "a": "Ne t'inquiète pas, il est bien attaché.",
    "type": "dark"
  },
  {
    "q": "Comment appelle-t-on une douche qui n'a pas d'eau ?",
    "a": "Une duche",
    "type": "beauf"
  },
  {
    "q": "Qu'est-ce qui est pire qu'un meurtrier ?",
    "a": "Un policier fanatique.",
    "type": "beauf"
  },
  {
    "q": "Que fait une blonde dans un labyrinthe ?",
    "a": "Elle cherche l'entrée.",
    "type": "blondes"
  },
  {
    "q": "Que dit un Italien pour dire au revoir ?",
    "a": "Pasta la vista, baby !",
    "type": "global"
  },
  {
    "q": "Qu'est ce qui est jaune et qui n'attend pas ?",
    "a": "Un citron pressé",
    "type": "global"
  },
  {
    "q": "Quel est le meilleur magazine pour développeurs ?",
    "a": "Pomme d'api",
    "type": "dev"
  },
  {
    "q": "Les enfants, c'est comme les pets.",
    "a": "On ne supporte que les siens.",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on un crime sans représailles ?",
    "a": "Un suicide.",
    "type": "global"
  },
  {
    "q": "Merci de ne pas frapper",
    "a": "Et soyez gentil, de ne pas sonner non plus",
    "type": "global"
  },
  {
    "q": "Il y a quoi après 403 ?",
    "a": "Bah, je ne sais pas, je n'ai pas trouvé...",
    "type": "dev"
  },
  {
    "q": "À quoi reconnaît-on le slip de Dark Vador ?",
    "a": "À son côté obscur.",
    "type": "limit"
  },
  {
    "q": "Les femmes ne sont pas vos objets sexuels.",
    "a": "Ce sont les miens !",
    "type": "beauf"
  },
  {
    "q": "Quand un électricien meurt…",
    "a": "Il faut mettre sa famille au courant.",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui ne cuit pas dans un légume ?",
    "a": "Le fauteuil roulant",
    "type": "dark"
  },
  {
    "q": "Comment appel t'on une gothique qui suce ?",
    "a": "Une pompe funèbre !",
    "type": "limit"
  },
  {
    "q": "Comment reconnaître un ministre qui ment ?",
    "a": "Ses lèvres bougent.",
    "type": "global"
  },
  {
    "q": "Tu n'as aucune référence...",
    "a": "Peut-être, car je suis pas à vendre !",
    "type": "global"
  },
  {
    "q": "Un mendiant demande de l'argent à un juif.",
    "a": "\"Non, torah rien !\"",
    "type": "dark"
  },
  {
    "q": "Quelle est la voiture préférée des kamikazes ?",
    "a": "La Citroën C4.",
    "type": "dark"
  },
  {
    "q": "Que dit un citron quand il braque une banque ?",
    "a": "Pas un zeste !",
    "type": "global"
  },
  {
    "q": "Pourquoi mange-t-on des escargots ?",
    "a": "On n'aime pas le fast-food.",
    "type": "global"
  },
  {
    "q": "Est-ce que tu as déjà vu un coiffeur...",
    "a": "...qui vend la mèche ?",
    "type": "global"
  },
  {
    "q": "Quel est le fruit préféré des développeurs ?",
    "a": "La pomme d'API !",
    "type": "dev"
  },
  {
    "q": "Quel est le style musical préféré des chimistes ?",
    "a": "Le blouse.",
    "type": "global"
  },
  {
    "q": "Mr et Mme Remord ont un fils, comment s'appelle-t-il ?",
    "a": "Yves",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on un covoiturage au Sénégal ?",
    "a": "Un Babacar.",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui disparaît lors des mariages ?",
    "a": "La petite Maëlys.",
    "type": "dark"
  },
  {
    "q": "La connerie se cultive.",
    "a": "J'en connais plein qui ont la main verte.",
    "type": "global"
  },
  {
    "q": "Que fait une biscotte tous les soirs ?",
    "a": "Elle va en biscothèque.",
    "type": "global"
  },
  {
    "q": "Quel est l'animal qui a le plus de dents ?",
    "a": "La petite souris !",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qu'un gendarme sur un tracteur ?",
    "a": "Un poulet fermier.",
    "type": "beauf"
  },
  {
    "q": "Un mec gifle un aveugle...",
    "a": "Tu ne l’avais pas vu venir celle-là !",
    "type": "dark"
  },
  {
    "q": "Quel est le comble pour un serveur ?",
    "a": "C'est de ne pas répondre.",
    "type": "dev"
  },
  {
    "q": "Sur ce serveur le 12 mai 2020.",
    "a": "Il ne se passa strictement rien.",
    "type": "global"
  },
  {
    "q": "Que fait un développeur quand il est triste ?",
    "a": "Il se console.",
    "type": "dev"
  },
  {
    "q": "Qu'est-ce qu'un voleur prend toujours en dernier ?",
    "a": "La fuite",
    "type": "global"
  },
  {
    "q": "Pourquoi la terre va chez le psy ?",
    "a": "Pour faire une terre-happy.",
    "type": "global"
  },
  {
    "q": "Où se retrouvent les musulmans pour danser ?",
    "a": "Au bal mosquée.",
    "type": "dark"
  },
  {
    "q": "Comment se reproduisent les hérissons ?",
    "a": "En faisant attention.",
    "type": "global"
  },
  {
    "q": "Un jour, Chuck Norris a pété un câble.",
    "a": "Ainsi est né le Wi-Fi.",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui a deux pattes et qui saigne ?",
    "a": "Un demi-chien...",
    "type": "dark"
  },
  {
    "q": "Deux Arabes sont dans une voiture, qui conduit ?",
    "a": "La police.",
    "type": "dark"
  },
  {
    "q": "Qu'est ce que du ciment dans un pot ?",
    "a": "De la confiture de mur.",
    "type": "global"
  },
  {
    "q": "Quel est le jambon que tout le monde déteste ?",
    "a": "Le sale ami.",
    "type": "global"
  },
  {
    "q": "Les blagues sur George Floyd sont...",
    "a": "... à couper le souffle.",
    "type": "dark"
  },
  {
    "q": "Que prend un développeur avant d'écrire ?",
    "a": "Il prend de la MD.",
    "type": "dev"
  },
  {
    "q": "Quel est le comble pour César ?",
    "a": "Qu'on lui raconte des salades.",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on un squelette qui parle ?",
    "a": "Un os parleur",
    "type": "global"
  },
  {
    "q": "Qu'est-ce que 4 noirs dans une voiture ?",
    "a": "Des vitres teintées",
    "type": "dark"
  },
  {
    "q": "Quel est le comble pour un avion ?",
    "a": "C'est d'avoir un anti-vol.",
    "type": "global"
  },
  {
    "q": "Chuck Norris a déjà eu Alzheimer.",
    "a": "Il s'en souvient très bien.",
    "type": "global"
  },
  {
    "q": "Pourquoi Batman est-il Mexicain ?",
    "a": "Car c'est le sombre héros !",
    "type": "global"
  },
  {
    "q": "Que met un développeur sur sa voiture en hiver ?",
    "a": "Une bash.",
    "type": "dev"
  },
  {
    "q": "Ma bite, je l'ai appelée la vie.",
    "a": "Parce que la vie est dure...",
    "type": "limit"
  },
  {
    "q": "Avec quoi fait-on sortir un bébé d'un mixeur ?",
    "a": "Une paille.",
    "type": "dark"
  },
  {
    "q": "Où vont les Juifs un lendemain de cuite ?",
    "a": "Dans le cendrier.",
    "type": "dark"
  },
  {
    "q": "J'avais une blague sur les arabes...",
    "a": "Mais ils me l’ont volé…",
    "type": "dark"
  },
  {
    "q": "Comment appelle-t-on une orgie de nains?",
    "a": "Une passe-partouze",
    "type": "beauf"
  },
  {
    "q": "Quel insecte peut changer plusieurs fois de tête ?",
    "a": "Le pou",
    "type": "global"
  },
  {
    "q": "Quel est le biscuit préféré des terroristes ?",
    "a": "Le BN Laden.",
    "type": "dark"
  },
  {
    "q": "Quel est l'animé préférée des pompiers ?",
    "a": "Hunter extincteur.",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on un jeudi vraiment nul ?",
    "a": "Une tra-jeudi",
    "type": "global"
  },
  {
    "q": "Que fais un zoophile dans un pré ?",
    "a": "Il joue à saute mouton...",
    "type": "limit"
  },
  {
    "q": "Un homme à une femme arabe :",
    "a": "\"Wow, t'es vraiment une bombe !\"",
    "type": "dark"
  },
  {
    "q": "En contrôle d'histoire : citez une lumière.",
    "a": "L'élève : EDF.",
    "type": "global"
  },
  {
    "q": "On m'a raconté une blague sur l'essence...",
    "a": "et jerricané...",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qu'une luciole qui a pris du viagra ?",
    "a": "Un néon !",
    "type": "beauf"
  },
  {
    "q": "Quels fruits retrouve t-on dans chaque maison ?",
    "a": "Les mûres",
    "type": "global"
  },
  {
    "q": "Que fait une lampe qui se fait agresser ?",
    "a": "Elle crie à LED.",
    "type": "global"
  },
  {
    "q": "À quoi sert Internet Explorer ?",
    "a": "À télécharger Google Chrome.",
    "type": "global"
  },
  {
    "q": "Quel est le comble pour une orange ?",
    "a": "Être toujours pressée.",
    "type": "global"
  },
  {
    "q": "Il était une froid, un petit glaçon",
    "a": "qui vivait avec sa mer.",
    "type": "global"
  },
  {
    "q": "Quelle est la couleur du cheval blanc d'Henri IV ?",
    "a": "Blanc",
    "type": "global"
  },
  {
    "q": "Quel est le berger le plus connu ?",
    "a": "Le seigneur des agneaux.",
    "type": "global"
  },
  {
    "q": "Que fait un nain pour se torcher?",
    "a": "Il cour dans l'herbe.....",
    "type": "limit"
  },
  {
    "q": "J'ai fait un test de QI en ligne.",
    "a": "Apparemment, j'en ai 404.",
    "type": "dev"
  },
  {
    "q": "Qu'est-ce qu'un hémiplégique tout nu ?",
    "a": "Un légume épluché !",
    "type": "dark"
  },
  {
    "q": "La Corse, c'est comme une orange",
    "a": "C'est mieux sans l'écorce.",
    "type": "global"
  },
  {
    "q": "Tu sais ce que Zeus a dis ?",
    "a": "Moi aussi j'en ai rien a foudre.",
    "type": "global"
  },
  {
    "q": "Que dit Groot à une fille qui lui plaît ?",
    "a": "Tu me branches.",
    "type": "global"
  },
  {
    "q": "Un développeur ne descend pas du métro.",
    "a": "Il libère la RAM.",
    "type": "dev"
  },
  {
    "q": "Arrêtez les blagues sur les nains.",
    "a": "Il faut grandir un peu.",
    "type": "dark"
  },
  {
    "q": "Quel est le comble pour un marin ?",
    "a": "Avoir le nez qui coule.",
    "type": "global"
  },
  {
    "q": "Que dit Ronaldo à la personne qui dit, mais non ?",
    "a": "Messi",
    "type": "global"
  },
  {
    "q": "Quelle est l'arme préférée des vegan ?",
    "a": "Le lance roquette.",
    "type": "global"
  },
  {
    "q": "Que fait un zoophile qui veut sauter ?",
    "a": "Il prend son élan.",
    "type": "limit"
  },
  {
    "q": "Que fait un nain pour se torcher?",
    "a": "Il court dans l'herbe...",
    "type": "limit"
  },
  {
    "q": "Que crie un donut sur la plage ?",
    "a": "Hey, je vais me beignet !",
    "type": "global"
  },
  {
    "q": "Que fait un développeur qui a froid ?",
    "a": "Il met une C-Sharp.",
    "type": "dev"
  },
  {
    "q": "Il n'y a pas de chauves à Ajaccio...",
    "a": "...mais à Calvi, ci.",
    "type": "global"
  },
  {
    "q": "Quel est le comble pour un Breton ?",
    "a": "Perdre son parapluie.",
    "type": "global"
  },
  {
    "q": "Quel est le comble pour une taupe ?",
    "a": "D'amuser la galerie !",
    "type": "global"
  },
  {
    "q": "Quel est le plat préféré des opticiens ?",
    "a": "Les lentilles !",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qu'une brune entre 2 blondes ?",
    "a": "Une interprète.",
    "type": "blondes"
  },
  {
    "q": "En chine, on pleure quand on meurt.",
    "a": "Et on riz cantonnais.",
    "type": "global"
  },
  {
    "q": "Quel est le jeu préféré des Portugais ?",
    "a": "Call of d'outils",
    "type": "global"
  },
  {
    "q": "Quelle est la capitale de l'île de Tamalou ?",
    "a": "Gébobola !",
    "type": "global"
  },
  {
    "q": "Quelle est la sauce préférée de Satan ?",
    "a": "La sauce Tartare",
    "type": "global"
  },
  {
    "q": "Jusqu'à combien peut-on compter avec nos doigts ?",
    "a": "1024",
    "type": "dev"
  },
  {
    "q": "Quand Chuck Norris viole la loi...",
    "a": "... elle en redemande.",
    "type": "limit"
  },
  {
    "q": "Comment appelle-t-on un avion qui rebondit ?",
    "a": "Un boing !",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on un roux dans un four ?",
    "a": "Un roux-ti.",
    "type": "beauf"
  },
  {
    "q": "Quel est le comble pour un toit ?",
    "a": "Ne pas avoir de comble.",
    "type": "global"
  },
  {
    "q": "Comment nomme-t-on la poussette des juifs ?",
    "a": "Un barbecue",
    "type": "dark"
  },
  {
    "q": "Quel président bande 2 fois le matin ?",
    "a": "Charles de Gaulle",
    "type": "beauf"
  },
  {
    "q": "Pourquoi un aveugle tutoie ?",
    "a": "Parce qu'il ne vous voit pas.",
    "type": "dark"
  },
  {
    "q": "Quel est le 2ème métier d’un développeur ?",
    "a": "CSharpentier",
    "type": "dev"
  },
  {
    "q": "Quelle est la couleur préférée des pédophiles ?",
    "a": "Violet",
    "type": "beauf"
  },
  {
    "q": "Si 1000 vaches ont le covid",
    "a": "Peut-on dire qu'il y a Milka ?",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qu'un cochon au Portugal ?",
    "a": "Un porc tout gay...",
    "type": "global"
  },
  {
    "q": "Que dit un hérisson qui se cogne à un cactus ?",
    "a": "Maman !",
    "type": "global"
  },
  {
    "q": "Chuck Norris joue au cerf-volant...",
    "a": "avec de vrais cerfs.",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on la mère du phoque ?",
    "a": "Mother phoquer",
    "type": "limit"
  },
  {
    "q": "Dans quelle ville travaillons-t-on le moins ?",
    "a": "Santa Fe",
    "type": "global"
  },
  {
    "q": "Quelle est la tarte préférée des putes ?",
    "a": "La tarte catin",
    "type": "limit"
  },
  {
    "q": "Que fait un cheval au supermarché ?",
    "a": "Il fait les courses.",
    "type": "global"
  },
  {
    "q": "Pourquoi aux Champs Élysées ?",
    "a": "Car Élise est agricultrice.",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on un chat tout-terrain ?",
    "a": "Un cat-cat",
    "type": "global"
  },
  {
    "q": "Quel animal est sourd ?",
    "a": "Le crapaud, car il fait coâ, coâ !",
    "type": "global"
  },
  {
    "q": "Quel est le fruit préféré des militaires ?",
    "a": "La grenade.",
    "type": "global"
  },
  {
    "q": "Quelles sont vos matières préférées ?",
    "a": "Maths et Dessin !",
    "type": "limit"
  },
  {
    "q": "Que faut-il pour réunir les Beatles ?",
    "a": "Encore deux morts",
    "type": "dark"
  },
  {
    "q": "J’ai une blague sur les arabes !",
    "a": "Mais ils me l’ont volé…",
    "type": "dark"
  },
  {
    "q": "Monsieur Dickinson...",
    "a": "Sortez de cet enfant tout de suite !",
    "type": "dark"
  },
  {
    "q": "Tout jeu de mots avec les saumons...",
    "a": "... est fortruite.",
    "type": "global"
  },
  {
    "q": "Que fait de l'eau énervée en URSS ?",
    "a": "Elle cri \"Staline\".",
    "type": "global"
  },
  {
    "q": "Que dit-on d'un gamer triste ?",
    "a": "On dit qu'il se console .",
    "type": "global"
  },
  {
    "q": "À l'école j'étais toujours le premier...",
    "a": "... à partir.",
    "type": "global"
  },
  {
    "q": "Quel est le bar préféré des Espagnols ?",
    "a": "Le bar Celone.",
    "type": "global"
  },
  {
    "q": "Avec quoi ramasse-t-on la papaye ?",
    "a": "Avec une foufourche.",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on homme paresseux ?",
    "a": "Un homosapionce",
    "type": "global"
  },
  {
    "q": "J'adore les cannibales.",
    "a": "Et apparemment, c'est réciproque.",
    "type": "dark"
  },
  {
    "q": "Quelle est la console préférée des chats ?",
    "a": "La PS cat.",
    "type": "dev"
  },
  {
    "q": "Comment appelle-t-on la femme du caillou ?",
    "a": "La galette",
    "type": "global"
  },
  {
    "q": "Quel est le comble pour un Espagnol ?",
    "a": "Y aller Franco !",
    "type": "dark"
  },
  {
    "q": "Quelle est la ville la plus légère en Suisse ?",
    "a": "Bulle",
    "type": "global"
  },
  {
    "q": "Quel est le parc où les gens tremblent ?",
    "a": "Le Parkinson",
    "type": "dark"
  },
  {
    "q": "Les manifestants sont en colère ...",
    "a": "ça grève les yeux.",
    "type": "global"
  },
  {
    "q": "Chuck Norris ne ment pas.",
    "a": "C'est la vérité qui se trompe.",
    "type": "global"
  },
  {
    "q": "Comment appelle-t-on un dinosaure gay ?",
    "a": "Un tripotanus",
    "type": "limit"
  },
  {
    "q": "Qu'est-ce que fait un pou dans une cloche ?",
    "a": "Pou Ding",
    "type": "global"
  },
  {
    "q": "Qu'est ce que le paradis des nécrophiles ?",
    "a": "la morgue",
    "type": "limit"
  },
  {
    "q": "Quel est l'animal totem du scrum-master ?",
    "a": "La Jiraffe",
    "type": "dev"
  },
  {
    "q": "Pourquoi je n'aime pas Marcel ?",
    "a": "Parce qu'il m’harcèle.",
    "type": "global"
  },
  {
    "q": "Quel est le prénom le plus mathématique ?",
    "a": "Vingt Cent",
    "type": "global"
  },
  {
    "q": "Quelle est la ville la plus rapide de Suisse ?",
    "a": "Nyon",
    "type": "global"
  },
  {
    "q": "Quand fête-t-on la journée des fumeurs ?",
    "a": "Le 1er juin",
    "type": "beauf"
  },
  {
    "q": "Quelles sont les lettres les moins visibles ?",
    "a": "F.A.C",
    "type": "global"
  },
  {
    "q": "Quel est le comble pour un oiseau ?",
    "a": "Avoir le vertige.",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui est jaune et qui attends ?",
    "a": "Tes dents !",
    "type": "global"
  },
  {
    "q": "Tu connais la blague de la chaise ?",
    "a": "Elle est pliante.",
    "type": "global"
  },
  {
    "q": "Que crie un Juif quand on le gaze ?",
    "a": "Vite vite l'air !",
    "type": "dark"
  },
  {
    "q": "Quel est le coquillage le moins lourd ?",
    "a": "La palourde.",
    "type": "global"
  },
  {
    "q": "On ne dit pas gaz à effet de cerf.",
    "a": "Mais Bambi a pété.",
    "type": "global"
  },
  {
    "q": "Que disent les plongeurs au nouvel an ?",
    "a": "Bonne Apnée.",
    "type": "global"
  },
  {
    "q": "Quel est le nom de ma femme de ménage ?",
    "a": "Sarah Masse.",
    "type": "dark"
  },
  {
    "q": "Que demande un hindou à la pharmacie ?",
    "a": "Un douliprane",
    "type": "global"
  },
  {
    "q": "Quel dinosaure peut aller au micro-ondes ?",
    "a": "Le Pyrex",
    "type": "dark"
  },
  {
    "q": "Quelle est la fête préféré des kamikazes ?",
    "a": "Une boum",
    "type": "dark"
  },
  {
    "q": "Qu'est-ce qui a 3 bosses ?",
    "a": "Un chameau qui s'est cogné.",
    "type": "global"
  },
  {
    "q": "Que dit un Japonais qui a loupé son car ?",
    "a": "Karaté !!",
    "type": "global"
  },
  {
    "q": "Que font 4 noirs dans une Ferrari rouge ?",
    "a": "Un KitKat",
    "type": "dark"
  },
  {
    "q": "Comment appelle-t-on un chat compressé ?",
    "a": "Un KitKat.",
    "type": "global"
  },
  {
    "q": "Comment un terroriste dit \"au revoir\" ?",
    "a": "A un de C4.",
    "type": "dark"
  },
  {
    "q": "Le lion et la lionne sont...",
    "a": "... félins pour l'autre.",
    "type": "global"
  },
  {
    "q": "Quel est le nombre préféré des moustiques ?",
    "a": "Le 100",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qu'une étoile filante ?",
    "a": "Un Juif qui court.",
    "type": "dark"
  },
  {
    "q": "Quel plat sent le cul de vache ?",
    "a": "La langue de bœuf !",
    "type": "limit"
  },
  {
    "q": "Maman, maman pourquoi tu gémis ?",
    "a": "Tais-toi et lèche !",
    "type": "limit"
  },
  {
    "q": "Qu'est-ce qu'un Juif qui court ?",
    "a": "Une étoile filante.",
    "type": "dark"
  },
  {
    "q": "Ne fais pas ton Kennedy !",
    "a": " Ne te laisse pas abattre !",
    "type": "dark"
  },
  {
    "q": "Que dit un Camerounais le 31 décembre ?",
    "a": "Bananier !",
    "type": "dark"
  },
  {
    "q": "Quel est le gâteau préféré des nuages ?",
    "a": "L'éclair !",
    "type": "global"
  },
  {
    "q": "Qu’est ce qu’un code obèse ?",
    "a": "Un code qui ne run pas.",
    "type": "dev"
  },
  {
    "q": "Que fait un poussin de 200kg ?",
    "a": "PIOUUUUU ! PIOUUUU !",
    "type": "global"
  },
  {
    "q": "Quel est le comble pour un Arabe ?",
    "a": "Se faire voler.",
    "type": "limit"
  },
  {
    "q": "De quelle couleur sont tes yeux ?",
    "a": "#1292f4 et toi ?",
    "type": "dev"
  },
  {
    "q": "Qu'est-ce qu'un cochon qui rit ?",
    "a": "Un porc tout gai.",
    "type": "beauf"
  },
  {
    "q": "Qu'est-ce qu'un Parafaitpasdebruit ?",
    "a": "Un parachute",
    "type": "global"
  },
  {
    "q": "Que regarde un juif dans le ciel ?",
    "a": "L'étoile jaune",
    "type": "dark"
  },
  {
    "q": "Quel est le plus vieil exercice ?",
    "a": "L'exo-squelette",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui fait rire un cuisinier ?",
    "a": "Une farce",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui est mieux qu'un plan A ?",
    "a": "Un plan Q",
    "type": "beauf"
  },
  {
    "q": "Que signifie Mercato ?",
    "a": "C'est une maman pratiquante.",
    "type": "global"
  },
  {
    "q": "Quel est l'animal le plus connecté ?",
    "a": "Le porc USB",
    "type": "dev"
  },
  {
    "q": "Que fait un développeur en hiver ?",
    "a": "Du saut ASCII",
    "type": "dev"
  },
  {
    "q": "Alarme qui se propage...",
    "a": "Mamadou dans les parages.",
    "type": "dark"
  },
  {
    "q": "Dieu a dit : \"Que Windows soit !\"",
    "a": "Et le bug fut.",
    "type": "dev"
  },
  {
    "q": "Que dit un squelette quand il a peur ?",
    "a": "Os court",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui est vert et qui nique ?",
    "a": "Véronique",
    "type": "limit"
  },
  {
    "q": "Quel est le dieu favori des développeurs ?",
    "a": "Tor",
    "type": "dev"
  },
  {
    "q": "Que fait un DJ djihadiste ?",
    "a": "Il fait péter le son.",
    "type": "dark"
  },
  {
    "q": "Quelle fleur pisse encore au lit ?",
    "a": "Le pissenlit",
    "type": "global"
  },
  {
    "q": "Tu as vu la femme de Ray Charles ?",
    "a": "Lui non plus",
    "type": "dark"
  },
  {
    "q": "Comment dire bonjour à un Juif ?",
    "a": "Hey ! Ça gaz ?",
    "type": "dark"
  },
  {
    "q": "Où va Messi quand il se blesse ?",
    "a": "À la pharmessi",
    "type": "global"
  },
  {
    "q": "Chuck Norris peut ressusciter...",
    "a": "Un angle mort.",
    "type": "global"
  },
  {
    "q": "Que fait un ordinateur sur un bateau?",
    "a": "Il rame.",
    "type": "dev"
  },
  {
    "q": "Qu'est-ce qu'un légume rigolo ?",
    "a": "Un chou marreur",
    "type": "dark"
  },
  {
    "q": "Que fait un sexe en cours de maths ?",
    "a": "Il sexe'",
    "type": "beauf"
  },
  {
    "q": "Quel est le plus gros ordinateur ?",
    "a": "Le Big Mac",
    "type": "global"
  },
  {
    "q": "Qu'est ce qui n'est pas un pied ?",
    "a": "Du papier.",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qu'une tranchée ?",
    "a": "Une fosse commune",
    "type": "dark"
  },
  {
    "q": "Quelle est la déesse du Wi-Fi ?",
    "a": "La déesse L.",
    "type": "dev"
  },
  {
    "q": "Qui est la sœur de Guillaume Tell ?",
    "a": "Taglia.",
    "type": "global"
  },
  {
    "q": "Quelle est la ville la plus drôle ?",
    "a": "Bourvil",
    "type": "global"
  },
  {
    "q": "Quel est le contraire d'un chat ?",
    "a": "Un pacha.",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qu'un Somalien à poil ?",
    "a": "Un Mikado",
    "type": "dark"
  },
  {
    "q": "Les blagues racistes...",
    "a": "... ne servent aryen.",
    "type": "global"
  },
  {
    "q": "De nos jours, le zip...",
    "a": "... ça devient rar...",
    "type": "dev"
  },
  {
    "q": "Quel est le métier d'un pédophile ?",
    "a": "Prêtre",
    "type": "dark"
  },
  {
    "q": "Quel est l'aliment le plus drôle ?",
    "a": "Le riz.",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qu'un Canif ?",
    "a": "C'est un p'tit fien.",
    "type": "global"
  },
  {
    "q": "À qui as-tu donné ce Tournevis ?",
    "a": "Amonbofis",
    "type": "global"
  },
  {
    "q": "Quel est l'inverse du divorce ?",
    "a": "Le partage",
    "type": "beauf"
  },
  {
    "q": "Que veut dire RATP ?",
    "a": "Reste assis, t'es payé.",
    "type": "global"
  },
  {
    "q": "Un mathématicien n'urine pas.",
    "a": "Il fait π π.",
    "type": "global"
  },
  {
    "q": "Que fait un geek quand il a peur ?",
    "a": "Il URL",
    "type": "dev"
  },
  {
    "q": "Qu'est ce que du gaz froid ?",
    "a": "Du gazpacho !",
    "type": "global"
  },
  {
    "q": "Qu'est-ce qui suit la lettre X ?",
    "a": "Hamster.",
    "type": "limit"
  },
  {
    "q": "C'est en sciant...",
    "a": "Que Léonard devint scie.",
    "type": "global"
  },
  {
    "q": "Quel est le meilleur antivol ?",
    "a": "Un jambon",
    "type": "dark"
  },
  {
    "q": "Où est fabriqué le viagra ?",
    "a": "Au Boukistan",
    "type": "limit"
  },
  {
    "q": "Quel est l'ami du feu ?",
    "a": "Le pot-au-feu !",
    "type": "global"
  },
  {
    "q": "Combien coûte un homme ?",
    "a": "Deux boules.",
    "type": "beauf"
  },
  {
    "q": "L'avortement, c'est...",
    "a": "Du spawnkill !",
    "type": "global"
  },
  {
    "q": "Fumer tue.",
    "a": "Mais moins vite que Poutine.",
    "type": "global"
  },
  {
    "q": "Un trou noir...",
    "a": "... c'est troublant !",
    "type": "global"
  },
  {
    "q": "La vitamine C...",
    "a": "Mais ne dira rien.",
    "type": "global"
  },
  {
    "q": "Où trouve-t-on du coton ?",
    "a": "Auchan.",
    "type": "global"
  },
  {
    "q": "Je m'acier ou je métal.",
    "a": "Que fer ?",
    "type": "global"
  },
  {
    "q": "J'inspire puis...",
    "a": "Shakespeare.",
    "type": "global"
  },
  {
    "q": "Que dit 0 à 8 ?",
    "a": "Belle ceinture",
    "type": "global"
  }
];