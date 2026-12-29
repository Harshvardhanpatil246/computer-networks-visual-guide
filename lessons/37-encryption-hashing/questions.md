# Lesson 37 Question Bank: Encryption & Hashing basics

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 62 questions.

## A. Core questions: asked again and again

Ordered by how many opened pages asked them. "Symmetric vs asymmetric" was on more pages than any other question on this topic. Practise these out loud.

**Q1.** What is the difference between symmetric and asymmetric encryption?  
<sub>✅ Seen in a prep list · Source: Cognizant GenC page, placementpreparation.io (Topic 8: Advanced Technical Questions, Q1: "Explain the differences between symmetric and asymmetric encryption algorithms."); GeeksforGeeks Networking Interview Questions (Q58: "What are Symmetric and Asymmetric Encryption?"); Simplilearn Cyber Security (beginner: "What is the difference between symmetric and asymmetric encryption?"); Edureka Cybersecurity ("What is the difference between Symmetric and Asymmetric encryption?"); Guru99 Cyber Security (Q26: "Explain the difference between asymmetric and symmetric encryption."); PyNet Labs Cyber Security (Q2); tpointtech (Q10); Tutorialspoint Network Security ("How is symmetric and asymmetric encryption different?"); Final Round AI Cryptography (Q2) and Network Security (Q1) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#symvsasym)</sub>

**Q2.** What are encryption and decryption? Why is encryption important on a network?  
<sub>✅ Seen in a prep list · Source: Guru99 Networking (Q82: "What is the importance of Encryption on a network?"); SoftwareTestingHelp (Q50: "What is the use of encryption and decryption?"); Simplilearn Cyber Security ("Define the terms Encryption and Decryption."); Edureka Cybersecurity ("What exactly are encryption and decryption?"); Guru99 Cyber Security (Q49: "What is Data Encryption? Why it is important in network security?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#basics)</sub>

**Q3.** What is cryptography, and what does it protect?  
<sub>✅ Seen in a prep list · Source: Edureka Cybersecurity ("What is Cryptography?"); Guru99 Cyber Security (Q4: "Define Cryptography."); PyNet Labs Cyber Security (Q1: "What is Cryptography?"); tpointtech (Q8: "What is Cryptography?"); The Forage ("What is cryptography?"); Final Round AI Cryptography (Q1: "What is cryptography, and why is it important in modern computing?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#basics)</sub>

**Q4.** What is salting? How should a website store passwords?  
<sub>✅ Seen in a prep list · Source: Edureka Cybersecurity (Q33: "What are salted hashes?"); Guru99 Cyber Security (Q33: "Define the process of salting. What is the use of salting?"); PyNet Labs Cyber Security (Q14: "What are salted hashes?"); Final Round AI Cryptography (Q19: "Explain the concept of salting in password hashing." and Q20 bcrypt); Tutorialspoint Network Security ("What is the salting process?"); The Forage ("What about hashing and salting?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#passwords)</sub>

**Q5.** How is hashing different from encryption? Where does encoding fit in?  
<sub>✅ Seen in a prep list · Source: Edureka Cybersecurity ("How is Encryption different from Hashing?"); tpointtech (Q12: "What is the difference between Encryption and Hashing?"); The Forage ("How are hashing and encrypting different?"); Final Round AI Cryptography (Q5: "What is a hash function, and how is it different from encryption?"); CodeSignal interview lesson ("What is the difference between hashing and encryption?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#compare)</sub>

**Q6.** What is the RSA algorithm?  
<sub>✅ Seen in a prep list · Source: Guru99 Networking (Q98: "What is the RSA algorithm?"); Edureka Networking (Q46: "Explain the RSA algorithm briefly."); Final Round AI Cryptography (Q3: "Can you describe how the RSA algorithm works?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#asymmetric)</sub>

**Q7.** What is a digital signature, and what does it prove?  
<sub>✅ Seen in a prep list · Source: Simplilearn Cyber Security (beginner: "Explain the concept of a digital signature."); Edureka Cybersecurity ("What is the concept of digital signature?"); Final Round AI Cryptography (Q7: "Explain the concept of digital signatures and their purpose.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#signatures)</sub>

**Q8.** What are common hashing algorithms? Are MD5 and SHA-1 still safe?  
<sub>✅ Seen in a prep list · Source: tpointtech (Q14: "What are some common Hashing functions/algorithms?"); Final Round AI Cryptography (Q21: "What are the security implications of using outdated cryptographic algorithms?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hashing)</sub>

**Q9.** What is Diffie-Hellman key exchange? How is it different from RSA?  
<sub>✅ Seen in a prep list · Source: Guru99 Cyber Security (Q50: "Explain the main difference between Diffie-Hellman and RSA."); Final Round AI Cryptography (Q10: "Describe the Diffie-Hellman key exchange method.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hybrid)</sub>

## B. Basics, symmetric and asymmetric

Know these definitions exactly; the follow-ups build on them.

**Q10.** Define plaintext, ciphertext, cipher and key.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#basics)</sub>

**Q11.** What is the CIA triad? Which parts does cryptography help with?  
<sub>✅ Seen in a prep list · Source: Edureka Cybersecurity ("Explain CIA triad."); Guru99 Cyber Security (Q6: "What is CIA?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#basics)</sub>

**Q12.** Give some examples of symmetric encryption algorithms. Which one is the standard today?  
<sub>✅ Seen in a prep list · Source: Guru99 Cyber Security (Q55: "Give some examples of a symmetric encryption algorithm."; Q79: "Name common encryption tools.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#symmetric)</sub>

**Q13.** What is AES? Give its block size and key sizes.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#symmetric)</sub>

**Q14.** What is the key distribution (key-sharing) problem in symmetric encryption?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#symmetric)</sub>

**Q15.** What is the difference between a block cipher and a stream cipher?  
<sub>✅ Seen in a prep list · Source: Guru99 Cyber Security (Q54: "Explain the difference between stream cipher and block cipher."); Final Round AI Cryptography (Q17: "What is the difference between block ciphers and stream ciphers?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#symmetric)</sub>

**Q16.** If asymmetric encryption solves key sharing, why don't we encrypt all data with it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#asymmetric)</sub>

**Q17.** Is asymmetric encryption more secure than symmetric encryption?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#symvsasym)</sub>

## C. Key exchange, hashing, passwords, encoding, certificates

The "how does it really work" questions.

**Q18.** Why does HTTPS (TLS) use both asymmetric and symmetric cryptography?  
<sub>✅ Seen in a prep list · Source: underratedcoder Networks (company table, Tier-1 product & cloud practice task: "compare symmetric vs asymmetric in TLS handshake aloud"); Edureka Cybersecurity and tpointtech (tables: asymmetric is "most often used for securely exchanging secret keys") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hybrid)</sub>

**Q19.** How can two people agree on a secret key over a public network without ever sending it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hybrid)</sub>

**Q20.** What is forward secrecy?  
<sub>✅ Seen in a prep list · Source: Guru99 Cyber Security (Q52: "Define Forward Secrecy.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hybrid)</sub>

**Q21.** What is a cryptographic hash function? List its properties.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hashing)</sub>

**Q22.** What is the avalanche effect? Give an example.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hashing)</sub>

**Q23.** What is a hash collision, and why does it make MD5 and SHA-1 unsafe?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hashing)</sub>

**Q24.** When would you use hashing instead of encryption, and vice versa?  
<sub>✅ Seen in a prep list · Source: CodeSignal interview lesson ("Can you provide use cases where hashing would be more appropriate than encryption, and vice versa?"); tpointtech (Q15: "What is the main purpose of Hashing?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#compare)</sub>

**Q25.** How does a server check your password at login if it only stores a hash? And why must the hash be slow?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#passwords)</sub>

**Q26.** What is a rainbow table, and how does a salt defeat it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#passwords)</sub>

**Q27.** What is Base64? Is it encryption?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#compare)</sub>

**Q28.** What is PKI, and what is a digital certificate?  
<sub>✅ Seen in a prep list · Source: Simplilearn Cyber Security (intermediate: "Explain the concept of Public Key Infrastructure (PKI)."); Edureka Cybersecurity ("What are the concepts of PKI?"); Final Round AI Cryptography (Q13: "Explain the concept of public key infrastructure (PKI).") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#signatures)</sub>

## D. Scenarios: "Which tool would you use?"

Name the tool and give one reason. Interviewers care about the reason.

**Q29.** You must send a confidential 2 GB file to a colleague over the internet. How would you encrypt it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hybrid)</sub>

**Q30.** How can a phone be sure an app update really came from the company and was not modified?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#signatures)</sub>

**Q31.** You downloaded a large installer and the website shows its SHA-256 value. What do you do, and what is the limit of this check?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#passwords)</sub>

**Q32.** You need to put a small image inside a JSON message or an email. Which of the three would you use?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#compare)</sub>

**Q33.** A payment gateway calls your server's webhook URL. How can your server check the call really came from the gateway?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hmac)</sub>

**Q34.** A teammate stored an API key in a config file as Base64 "for security". What is wrong?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#compare)</sub>

**Q35.** A website's "Forgot password" feature emails you your old password. What does that tell you?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#passwords)</sub>

## E. Follow-up questions interviewers ask

These come right after the core questions. Short, confident answers.

**Q36.** Riya wants to send Ravi a secret, and also sign it. Which keys does she use?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#signatures)</sub>

**Q37.** Can a hash be decrypted?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hashing)</sub>

**Q38.** Why not encrypt passwords instead of hashing them?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#passwords)</sub>

**Q39.** How is a cryptographic hash different from a checksum or CRC (Lesson 19)?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hmac)</sub>

**Q40.** HMAC vs digital signature: what is the difference?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hmac)</sub>

**Q41.** Is a JWT login token encrypted?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#compare)</sub>

## F. MCQs

Placement-test and bank-exam style. Several are from Testbook's cryptography MCQ page and the memory-based IBPS SO IT 2025 paper.

**Q42.** In asymmetric encryption, which key is used to encrypt the message before sending?  
<sub>✅ Seen in a prep list · Source: IBPS SO IT Officer Mains 2025 memory-based paper, Adda247 (Q14: "In Asymmetric Encryption, which key is used to encrypt the message before sending?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#asymmetric)</sub>

- (a) Sender's private key
- (b) Receiver's public key
- (c) Sender's public key
- (d) Receiver's private key

**Q43.** Which standard is used for digital certificates in a public key infrastructure?  
<sub>✅ Seen in a prep list · Source: IBPS SO IT Officer Mains 2025 memory-based paper, Adda247 (Q13); Testbook Cryptography MCQs ("Which of the following defines format for Public Key Infrastructure?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#signatures)</sub>

- (a) SHA-256
- (b) X.509
- (c) TLS 1.2
- (d) AES

**Q44.** Which of the following is mainly used for non-repudiation?  
<sub>✅ Seen in a prep list · Source: IBPS SO IT Officer Mains 2025 memory-based paper, Adda247 (Q39: "Which of the following is mainly used for non-repudiation in cybersecurity?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#signatures)</sub>

- (a) Firewall
- (b) Encryption
- (c) Digital signature
- (d) Hash function

**Q45.** Which of the following does NOT use a key?  
<sub>✅ Seen in a prep list · Source: Testbook Cryptography MCQs ("Which of the following does not use key(s)?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hashing)</sub>

- (a) Symmetric ciphers
- (b) Generation of a message digest (hash)
- (c) Generation of a message authentication code (MAC)
- (d) Key exchange algorithms

**Q46.** Symmetric encryption is also known as:  
<sub>✅ Seen in a prep list · Source: Testbook Cryptography MCQs ("Symmetric encryption is also known as:") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#symmetric)</sub>

- (a) Public-key encryption
- (b) Asymmetric encryption
- (c) Conventional encryption
- (d) Hybrid encryption

**Q47.** A digital signature cannot provide ______ for the message.  
<sub>✅ Seen in a prep list · Source: Testbook Cryptography MCQs ("Digital signature cannot provide _______ for the message.") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#signatures)</sub>

- (a) Authentication
- (b) Non-repudiation
- (c) Confidentiality
- (d) Integrity

**Q48.** What is the output size of SHA-256?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hashing)</sub>

- (a) 128 bits
- (b) 160 bits
- (c) 256 bits
- (d) It depends on the input size

**Q49.** Which of these lets two parties agree on a shared secret key over a public channel without sending the key?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hybrid)</sub>

- (a) AES
- (b) SHA-256
- (c) Diffie-Hellman
- (d) Base64

**Q50.** What is the best way to store user passwords?  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#passwords)</sub>

- (a) Encrypt them with AES
- (b) Hash them with MD5
- (c) Hash them with a unique salt using Argon2id or bcrypt
- (d) Encode them with Base64

## G. GATE / Govt numericals and facts

Read once. Not in the GATE CS 2026 syllabus; useful for IBPS SO and old papers.

**Q51.** In an RSA cryptosystem, a participant A uses two prime numbers p = 13 and q = 17 to generate her public and private keys. If the public key of A is 35, what is the private key of A?  
<sub>🎯 GATE / Govt · Source: GATE CSE 2017 Set 1, Q44 (GATE Overflow, tagged out-of-gatecse-syllabus) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#gate)</sub>

**Q52.** An RSA system uses p = 11 and q = 13. If the private key is d = 7, which can be the public key e?  
<sub>🎯 GATE / Govt · Source: Testbook Cryptography MCQs ("An RSA crypto system selects two primes p=11 and q=13. If the private key is d=7, which of the following can be the value of the public key 'e'?") · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#gate)</sub>

- (a) 103
- (b) 143
- (c) 21
- (d) 19

**Q53.** A and B use Diffie-Hellman with modulus 7 and primitive root 3. A chooses 2 and B chooses 5 as secrets. Their shared key is:  
<sub>🎯 GATE / Govt · Source: GATE IT 2005, Q79 (GATE Overflow, tagged out-of-gatecse-syllabus) · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#gate)</sub>

- (a) 3
- (b) 4
- (c) 5
- (d) 6

**Q54.** 100 employees must each be able to talk privately with every other. How many keys are needed with symmetric encryption, and with asymmetric encryption? How many keys does a 56-bit key space have?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#gate)</sub>

**Q55.** Give the block size, key size and number of rounds of DES and AES.  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#gate)</sub>

## H. True or False: common misconceptions

These catch the most common mistakes.

**Q56.** Base64 is a form of encryption.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#compare)</sub>

- True / False

**Q57.** The same input always produces the same SHA-256 hash.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hashing)</sub>

- True / False

**Q58.** In symmetric encryption, the sender and the receiver use different keys.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#symmetric)</sub>

- True / False

**Q59.** A digital signature keeps the content of the message secret.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#signatures)</sub>

- True / False

**Q60.** MD5 is still safe to use for digital signatures.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hashing)</sub>

- True / False

**Q61.** A password salt must be kept secret, just like the password.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#passwords)</sub>

- True / False

**Q62.** HTTPS uses both asymmetric and symmetric cryptography.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/computer-networks-visual-guide/lessons/37-encryption-hashing/#hybrid)</sub>

- True / False
