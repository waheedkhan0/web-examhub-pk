---
title: "Genetics & Molecular Biology — 25 MCQs with Explanations"
description: "25 exam-level MCQs covering DNA replication, transcription, translation, lac operon, Mendelian and non-Mendelian inheritance, linkage, PCR, CRISPR, and mutations."
subject: biology
subjectName: "Biology (MDCAT & FSc)"
topic: genetics-and-molecular-biology
topicName: "Genetics & Molecular Biology"
author: ExamHub.pk
updatedDate: "2026-12-26"
difficulty: Exam-Level
targetExams:
  - MDCAT
  - FSc
  - FPSC
  - PPSC
questions:
  - id: 1
    question: "Which enzyme resolves torsional supercoiling ahead of the advancing DNA replication fork by transiently cutting and rejoining DNA strands?"
    options:
      - "DNA ligase"
      - "Topoisomerase (DNA gyrase)"
      - "Primase"
      - "DNA polymerase I"
    answer: 1
    explanation: "As helicase unwinds the double helix, positive supercoils accumulate downstream. Topoisomerases (such as bacterial DNA gyrase) relieve this tension by introducing controlled breaks, allowing strands to swivel before resealing the phosphodiester backbone."
    keyConcept: "DNA Replication Fork Enzymes"
    examTip: "Fluoroquinolone antibiotics (e.g., ciprofloxacin) selectively inhibit bacterial DNA gyrase, blocking DNA replication."
    testedIn:
      - MDCAT
      - FSc
      - FPSC
  - id: 2
    question: "Why must the lagging strand during DNA replication be synthesized discontinuously as Okazaki fragments?"
    options:
      - "Helicase unwinds only one strand at a time"
      - "DNA ligase works solely on the leading strand"
      - "DNA polymerase can only add nucleotides to a free 3'-OH end (5'→3' synthesis)"
      - "RNA primers cannot anneal to the lagging template"
    answer: 2
    explanation: "The two DNA strands are antiparallel, yet all known DNA polymerases elongate solely in the 5'→3' direction. Therefore, the strand oriented 5'→3' away from the fork must be copied backward in short Okazaki fragments later joined by DNA ligase."
    keyConcept: "Semi-Discontinuous DNA Replication"
    examTip: "In prokaryotes Okazaki fragments are 1,000–2,000 nt long; in eukaryotes they are much shorter (~100–200 nt)."
    testedIn:
      - MDCAT
      - FSc
  - id: 3
    question: "In the Meselson-Stahl experiment using heavy nitrogen (15N) transferred to light (14N) medium, what band pattern appeared in CsCl density centrifugation after exactly one generation of E. coli replication?"
    options:
      - "One single intermediate-density (hybrid 15N/14N) band"
      - "Two equal bands: one heavy and one light"
      - "One heavy band only"
      - "Three distinct bands (heavy, hybrid, light)"
    answer: 0
    explanation: "After one round of semi-conservative replication, every daughter DNA molecule contains one conserved parental 15N strand paired with one newly synthesized 14N strand. This yielded a single hybrid band, ruling out conservative replication immediately."
    keyConcept: "Meselson-Stahl Experiment"
    examTip: "Generation 2 produced 50% hybrid (15N/14N) and 50% light (14N/14N), ruling out dispersive replication too."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 4
    question: "Which enzyme removes RNA primers on the lagging strand and replaces them with DNA nucleotides during prokaryotic DNA replication?"
    options:
      - "DNA polymerase III"
      - "DNA helicase"
      - "RNA polymerase"
      - "DNA polymerase I"
    answer: 3
    explanation: "DNA polymerase I possesses 5'→3' exonuclease activity that excises short RNA primers left by primase while simultaneously filling the gaps using its 5'→3' polymerase activity. DNA ligase then seals the final nick."
    keyConcept: "Prokaryotic DNA Polymerases"
    examTip: "DNA Pol III is the main replicative enzyme in E. coli; DNA Pol I repairs and replaces RNA primers."
    testedIn:
      - MDCAT
      - FPSC
  - id: 5
    question: "According to Chargaff's rules, if a double-stranded DNA molecule contains 22% cytosine, what percentage of the bases are adenine?"
    options:
      - "22%"
      - "28%"
      - "44%"
      - "56%"
    answer: 1
    explanation: "In double-stranded DNA, %C = %G and %A = %T. If cytosine is 22%, guanine is also 22% (sum = 44%). The remaining 56% is split equally between adenine and thymine, giving 28% adenine."
    keyConcept: "Chargaff's Base-Pairing Ratios"
    examTip: "Chargaff's rule does NOT apply to single-stranded DNA or single-stranded RNA genomes (e.g., certain bacteriophages and viruses)."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 6
    question: "What are the three universal stop (nonsense) codons in the standard nuclear genetic code that terminate translation?"
    options:
      - "AUG, UGG, and UAA"
      - "UAG, UGG, and GUA"
      - "UAA, UAG, and UGA"
      - "AAA, UUU, and GGG"
    answer: 2
    explanation: "UAA (ochre), UAG (amber), and UGA (opal) do not encode any amino acid. Instead, protein release factors recognize these codons at the ribosomal A-site and trigger hydrolysis of the completed polypeptide chain from the tRNA."
    keyConcept: "Genetic Code Stop Codons"
    examTip: "Out of 64 codons, 61 are sense codons coding for 20 amino acids and 3 are stop codons; AUG is the start codon (methionine)."
    testedIn:
      - MDCAT
      - FSc
  - id: 7
    question: "Which post-transcriptional modification adds a string of 100–250 adenine nucleotides to the 3' end of eukaryotic pre-mRNA to increase stability and aid nuclear export?"
    options:
      - "Polyadenylation (poly-A tail)"
      - "5' 7-methylguanosine capping"
      - "Intron excision by spliceosome"
      - "Aminoacyl-tRNA charging"
    answer: 0
    explanation: "Poly-A polymerase attaches a poly-A tail to the 3' end following cleavage downstream of the AAUAAA signal. Together with the 5' methylated cap, this protects mRNA from exonucleolytic degradation and promotes efficient ribosome recruitment in the cytosol."
    keyConcept: "Eukaryotic mRNA Processing"
    examTip: "Bacterial mRNAs lack 5' caps, poly-A tails, and introns, allowing coupled transcription and translation simultaneously."
    testedIn:
      - MDCAT
      - FPSC
      - PPSC
  - id: 8
    question: "Which specific term describes a single point mutation in a coding exon that changes one nucleotide without altering the encoded amino acid due to genetic code degeneracy?"
    options:
      - "Nonsense mutation"
      - "Frameshift mutation"
      - "Missense mutation"
      - "Silent mutation"
    answer: 3
    explanation: "Because multiple codons often specify the same amino acid (typically differing at the third 'wobble' position), a base substitution like GCU → GCC still codes for alanine. Therefore, the primary polypeptide sequence remains unaffected."
    keyConcept: "Point Mutation Classification"
    examTip: "Missense changes one amino acid (e.g., sickle cell HbS: Glu→Val); nonsense creates a premature stop codon."
    testedIn:
      - MDCAT
      - FSc
  - id: 9
    question: "In the E. coli lac operon, what occurs when both lactose is present (converted to allolactose) and glucose is absent (high intracellular cAMP)?"
    options:
      - "Transcription is strongly blocked by the active repressor"
      - "RNA polymerase transcribes lacZ, lacY, and lacA at maximum rate"
      - "Only lacI is expressed; structural genes stay silent"
      - "CAP dissociates from DNA preventing transcription"
    answer: 1
    explanation: "Allolactose binds and inactivates the Lac repressor, clearing the operator. Simultaneously, low glucose raises cAMP, activating the CAP-cAMP complex to bind the promoter and recruit RNA polymerase, yielding maximal transcription of lactose-metabolizing genes."
    keyConcept: "Lac Operon Dual Regulation"
    examTip: "The lac operon is an inducible operon showing both negative control (repressor) and positive control (CAP-cAMP)."
    testedIn:
      - MDCAT
      - FPSC
  - id: 10
    question: "In a classic Mendelian dihybrid cross between two heterozygotes (RrYy × RrYy) exhibiting independent assortment, what fraction of offspring show the dominant trait for the first gene and recessive trait for the second (R_yy)?"
    options:
      - "9/16"
      - "1/16"
      - "3/16"
      - "1/4"
    answer: 2
    explanation: "Using the product rule on independent monohybrid ratios: probability of dominant R_ is 3/4, and probability of homozygous recessive yy is 1/4. Multiplying (3/4) × (1/4) yields 3/16 of the F2 progeny."
    keyConcept: "Dihybrid Cross Ratios & Product Rule"
    examTip: "Standard F2 phenotypic ratio is 9:3:3:1; always multiply individual single-gene probabilities instead of drawing huge Punnett squares."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 11
    question: "What inheritance pattern explains a cross between red-flowered (RR) and white-flowered (rr) snapdragon plants (Antirrhinum majus) yielding all pink (Rr) F1 hybrids?"
    options:
      - "Incomplete dominance"
      - "Codominance"
      - "Epistasis"
      - "X-linked recessive inheritance"
    answer: 0
    explanation: "In incomplete dominance, the heterozygote displays an intermediate phenotype between both homozygotes, producing a 1:2:1 phenotypic ratio in F2. By contrast, codominance expresses both parental phenotypes fully and simultaneously (as in AB blood type)."
    keyConcept: "Incomplete Dominance vs. Codominance"
    examTip: "ABO blood groups show multiple alleles (IA, IB, i), complete dominance (IA/IB over i), AND codominance (IAIB)."
    testedIn:
      - MDCAT
      - FSc
  - id: 12
    question: "If two genes on the same chromosome show a recombination frequency of 18% in a test cross, what is the genetic map distance between them?"
    options:
      - "1.8 centimorgans"
      - "36 centimorgans"
      - "9 centimorgans"
      - "18 centimorgans (map units)"
    answer: 3
    explanation: "Alfred Sturtevant defined 1 map unit (1 centimorgan, cM) as equivalent to 1% recombinant offspring produced by crossing over between two linked loci. Therefore, 18% recombination indicates the genes are separated by 18 cM."
    keyConcept: "Gene Linkage & Map Distance"
    examTip: "Recombination frequency between two loci never exceeds 50%, because 50% equals independent assortment."
    testedIn:
      - MDCAT
      - FPSC
      - PPSC
  - id: 13
    question: "A woman who is a carrier for X-linked recessive hemophilia (XHXh) marries a normal man (XHY). What is the probability that a son born to this couple will have hemophilia?"
    options:
      - "50%"
      - "25%"
      - "0%"
      - "100%"
    answer: 0
    explanation: "Sons always inherit the Y chromosome from their father and one X chromosome from their mother. Because the mother has one XH and one Xh allele, each son has a 50% chance of inheriting Xh and expressing hemophilia."
    keyConcept: "X-Linked Recessive Pedigree Risk"
    examTip: "Read the wording carefully: probability for 'a son' is 50%, whereas probability of 'a child being an affected son' is 25%."
    testedIn:
      - MDCAT
      - FSc
  - id: 14
    question: "Which human blood group genotype can safely receive red blood cell transfusions from all ABO types (ignoring Rh factor) because it lacks anti-A and anti-B plasma antibodies?"
    options:
      - "ii (Group O)"
      - "IAIA (Group A)"
      - "IAIB (Group AB)"
      - "IBi (Group B)"
    answer: 2
    explanation: "Individuals with type AB blood express both A and B carbohydrate antigens on their red cell surfaces and therefore produce neither anti-A nor anti-B isoagglutinins in serum. This makes them universal recipients of packed RBCs."
    keyConcept: "ABO Blood Group Compatibility"
    examTip: "Group O lacks A/B antigens (universal RBC donor); Group AB lacks anti-A/B antibodies (universal RBC recipient AND universal plasma donor)."
    testedIn:
      - MDCAT
      - FPSC
  - id: 15
    question: "What fundamental characteristic of Taq DNA polymerase makes it indispensable for standard Polymerase Chain Reaction (PCR)?"
    options:
      - "It repairs mismatched RNA bases without primers"
      - "It remains thermostable during 94–95 °C DNA denaturation cycles"
      - "It unwinds double-stranded DNA at 4 °C"
      - "It synthesizes DNA in the 3'→5' direction"
    answer: 1
    explanation: "Isolated from the thermophilic bacterium Thermus aquaticus, Taq polymerase tolerates repeated heating near 95 °C needed to denature DNA strands without losing activity, enabling automated thermal cycling without adding fresh enzyme each round."
    keyConcept: "PCR & Thermostable Taq Polymerase"
    examTip: "Three PCR steps: Denaturation (~94 °C), Annealing (~50–65 °C), Extension (~72 °C). Standard Taq lacks 3'→5' proofreading."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 16
    question: "What is the exact chromosomal abnormality (karyotype) responsible for classic Down syndrome in humans?"
    options:
      - "45, XO (Monosomy X)"
      - "47, XXY (Trisomy sex chromosome)"
      - "47, +18 (Edwards syndrome)"
      - "47, +21 (Trisomy 21)"
    answer: 3
    explanation: "Classic Down syndrome results from meiotic nondisjunction leaving an extra copy of chromosome 21 (three copies total, 47 chromosomes). It causes intellectual disability, characteristic craniofacial features, hypotonia, and elevated congenital heart defect risk."
    keyConcept: "Human Chromosomal Aneuploidies"
    examTip: "Memorize key karyotypes: Down = 47, +21; Turner = 45, XO; Klinefelter = 47, XXY; Patau = 47, +13; Edwards = 47, +18."
    testedIn:
      - MDCAT
      - FPSC
  - id: 17
    question: "During eukaryotic gene expression, which complex removes non-coding introns from pre-mRNA and ligates coding exons together?"
    options:
      - "Spliceosome (snRNPs + proteins)"
      - "Proteasome"
      - "Centrosome"
      - "Peroxisome"
    answer: 0
    explanation: "The spliceosome is a dynamic ribonucleoprotein machine composed of small nuclear RNAs (snRNAs) and associated proteins. It recognizes conserved GU–AG intron splice junctions, excises lariat introns, and joins exons—enabling alternative splicing for protein diversity."
    keyConcept: "RNA Splicing & Alternative Splicing"
    examTip: "Alternative splicing lets a single human gene produce multiple distinct protein isoforms in different tissues."
    testedIn:
      - MDCAT
      - FSc
  - id: 18
    question: "Which molecular scissors are naturally found in bacteria as defense against bacteriophages and cut double-stranded DNA at specific palindromic recognition sequences?"
    options:
      - "Reverse transcriptases"
      - "Restriction endonucleases"
      - "Aminoacyl synthetases"
      - "Methyltransferases"
    answer: 1
    explanation: "Type II restriction enzymes (like EcoRI recognizing 5'-GAATTC-3') cleave both DNA strands at exact palindromic sites, leaving blunt or cohesive ('sticky') ends. Bacteria protect their own DNA from cleavage by methylating those recognition motifs."
    keyConcept: "Restriction Enzymes & Palindromes"
    examTip: "A DNA palindrome reads identically 5'→3' on both complementary strands (e.g., 5'-GAATTC-3' / 3'-CTTAAG-5')."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 19
    question: "In the Hardy-Weinberg equilibrium equation (p^2 + 2pq + q^2 = 1), if the frequency of a homozygous recessive autosomal disease in a large random-mating population is 1 in 100 (0.01), what fraction of the population are heterozygous carriers?"
    options:
      - "0.09 (9%)"
      - "0.10 (10%)"
      - "0.18 (18%)"
      - "0.81 (81%)"
    answer: 2
    explanation: "Here q^2 = 0.01, so the recessive allele frequency q = √0.01 = 0.1. Thus p = 1 − 0.1 = 0.9. Heterozygous carrier frequency is 2pq = 2 × 0.9 × 0.1 = 0.18, or 18% of the population."
    keyConcept: "Hardy-Weinberg Carrier Frequency"
    examTip: "Always solve for q first from q^2 (affected recessive individuals), then p = 1 − q, then 2pq for carriers."
    testedIn:
      - MDCAT
      - FPSC
      - PPSC
  - id: 20
    question: "Which viral enzyme enables retroviruses such as HIV to convert their single-stranded RNA genome into complementary double-stranded DNA inside a host cell?"
    options:
      - "DNA helicase"
      - "Telomerase"
      - "RNA replicase"
      - "Reverse transcriptase"
    answer: 3
    explanation: "Reverse transcriptase is an RNA-dependent DNA polymerase packaged inside retroviral virions. It synthesizes a DNA copy (cDNA) from viral RNA, degrades the RNA strand via RNase H activity, and makes double-stranded DNA for host genome integration."
    keyConcept: "Retroviral Reverse Transcription"
    examTip: "Reverse transcriptase lacks proofreading, causing high HIV mutation rates and rapid evolution of drug resistance."
    testedIn:
      - MDCAT
      - FSc
  - id: 21
    question: "Which statement accurately describes the principle behind CRISPR-Cas9 genome editing?"
    options:
      - "A guide RNA directs the Cas9 endonuclease to make a site-specific double-strand break in target DNA"
      - "Cas9 translates viral proteins directly into host ribosomes"
      - "Reverse transcriptase removes defective chromosomes by mitosis"
      - "DNA ligase randomly inserts plasmid rings into mitochondria"
    answer: 0
    explanation: "CRISPR-Cas9 pairs an engineered ~20-nucleotide guide RNA (gRNA) with the Cas9 nuclease. Once the gRNA base-pairs with a complementary target sequence adjacent to a PAM motif, Cas9 cleaves both DNA strands, triggering cellular repair or gene editing."
    keyConcept: "CRISPR-Cas9 Mechanism"
    examTip: "For Streptococcus pyogenes Cas9 (SpCas9), the required Protospacer Adjacent Motif (PAM) sequence is 5'-NGG-3'."
    testedIn:
      - MDCAT
      - FPSC
  - id: 22
    question: "Sickle cell anemia arises from a single-base substitution (GAG → GTG) in the beta-globin gene that replaces which polar amino acid with nonpolar valine?"
    options:
      - "Lysine"
      - "Glutamic acid"
      - "Asparagine"
      - "Serine"
    answer: 1
    explanation: "At position 6 of the beta-globin chain, negatively charged glutamic acid is replaced by hydrophobic valine. Under low oxygen tension, abnormal hemoglobin S polymerizes into rigid fibers, distorting red blood cells into sickled shapes that obstruct microvasculature."
    keyConcept: "Sickle Cell Molecular Basis"
    examTip: "Sickle cell trait (heterozygote) provides selective resistance against severe Plasmodium falciparum malaria (heterozygote advantage)."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 23
    question: "During gel electrophoresis of DNA fragments, why do smaller DNA fragments migrate farther toward the anode (positive electrode) than larger fragments?"
    options:
      - "Smaller fragments carry stronger positive charges"
      - "Larger fragments evaporate inside the buffer"
      - "Agarose matrix pores impose less frictional drag on shorter, negatively charged DNA molecules"
      - "The cathode actively repels only AT-rich sequences"
    answer: 2
    explanation: "Because phosphate groups give all DNA molecules a uniform negative charge-to-mass ratio, DNA moves toward the positive anode. However, the porous agarose gel acts as a molecular sieve, retarding longer molecules more strongly than compact shorter ones."
    keyConcept: "Agarose Gel Electrophoresis"
    examTip: "Migration distance is inversely proportional to log10(fragment length in base pairs)."
    testedIn:
      - MDCAT
      - FSc
  - id: 24
    question: "What phenomenon explains why two different genes located on separate chromosomes interact such that one gene's homozygous genotype masks the phenotypic expression of the other gene?"
    options:
      - "Pleiotropy"
      - "Epistasis"
      - "Polygenic inheritance"
      - "Codominance"
    answer: 1
    explanation: "Epistasis occurs when alleles at one locus mask or modify the expression of alleles at a distinct second locus (such as Bombay phenotype masking ABO blood groups, or Labrador retriever coat pigment). It modifies standard 9:3:3:1 F2 ratios."
    keyConcept: "Epistasis vs. Pleiotropy"
    examTip: "Pleiotropy = ONE gene affecting MULTIPLE traits (e.g., Marfan syndrome); Epistasis = ONE gene masking ANOTHER gene."
    testedIn:
      - MDCAT
      - FPSC
  - id: 25
    question: "Which molecular blotting technique separates DNA restriction fragments by agarose gel electrophoresis, transfers them to a membrane, and detects target sequences using a labeled probe?"
    options:
      - "Northern blotting"
      - "Western blotting"
      - "ELISA"
      - "Southern blotting"
    answer: 3
    explanation: "Developed by Edwin Southern, Southern blotting specifically detects DNA sequences. By analogy, Northern blotting detects RNA, Western blotting detects proteins using antibodies, and ELISA quantitatively assays antigens or antibodies via enzyme-linked color change."
    keyConcept: "Molecular Blotting Techniques"
    examTip: "Mnemonic 'SNOW DROP': Southern=DNA, Northern=RNA, O=O, Western=Protein."
    testedIn:
      - MDCAT
      - FPSC
      - PPSC
---
