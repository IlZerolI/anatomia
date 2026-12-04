import type { Structure } from '@/types/anatomy'
import { belly, muscle, strap, tendon } from './muscle-builder'

/**
 * Muscles of the forearm and the hand.
 *
 * The forearm is the region where a generic body fails most obviously: the
 * elbow is a fan of tendons from the epicondyles, the wrist is a bundle of
 * parallel tendons under the retinaculum, and the thenar and hypothenar
 * eminences are visible muscle on the palm itself. Each of those is drawn here
 * rather than being left out, because they are what a user recognises when they
 * look down at their own arm.
 *
 * Landmarks used: the humeral epicondyles at x ≈ 0.156 and 0.14, the radial head
 * at (0.233, 0.165), the radial styloid at (0.264, −0.05), the ulnar head at
 * (0.238, −0.06), and the first metacarpal base at (0.286, −0.084, 0.043).
 */
export const FOREARM_MUSCLES: Structure[] = [
  muscle({
    id: 'brachioradialis',
    name: 'Brachioradialis',
    latin: 'Musculus brachioradialis',
    region: 'upper-limb',
    parentId: 'forearm-muscles',
    location:
      'The most superficial muscle of the lateral forearm, from the lateral supracondylar ridge of the humerus to the lateral side of the base of the styloid process of the radius.',
    functions: [
      'Flexes the elbow, most powerfully with the forearm in a neutral position',
      'Steadies the elbow and resists the pull of the long extensors during a strong grasp',
    ],
    description:
      'Brachioradialis forms the lateral contour of the elbow and the upper forearm. It arises from the upper two-thirds of the lateral supracondylar ridge of the humerus and from the lateral intermuscular septum, and its belly ends in a long tendon that inserts on the lateral side of the base of the radial styloid. Although it lies in the extensor compartment and is supplied by the radial nerve, it is a flexor of the elbow, not an extensor of the wrist. It is most effective at flexing when the forearm is mid-pronated, which is the position in which it is tested clinically.',
    attributes: [
      { label: 'Origin', value: 'Upper two-thirds of the lateral supracondylar ridge of the humerus and the lateral intermuscular septum' },
      { label: 'Insertion', value: 'Lateral side of the base of the styloid process of the radius' },
      { label: 'Action', value: 'Flexes the elbow, most strongly in the mid-pronated position; steadies the elbow during grasping' },
      { label: 'Innervation', value: 'Radial nerve, C5–C6, before it divides into its deep and superficial branches' },
      { label: 'Blood supply', value: 'Radial recurrent artery' },
    ],
    facts: [
      'Brachioradialis is the only muscle in the extensor compartment that flexes the elbow, and it is the muscle tested to localise a radial nerve lesion.',
      'Its tendon is the landmark for the radial artery at the wrist, which lies just medial to it.',
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'radius', kind: 'attaches-to' },
      { id: 'elbow-joint', kind: 'adjacent' },
      { id: 'biceps-brachii', kind: 'functional', note: 'Synergist in elbow flexion, especially in mid-pronation' },
    ],
    parts: [
      ...belly(
        [
          [0.19, 0.17, -0.03],
          [0.204, 0.1, -0.02],
          [0.222, 0.03, -0.006],
          [0.236, -0.02, 0.004],
        ],
        [0.019, 0.016],
        { peak: 0.38, flat: 2.4 },
      ),
      tendon(
        [
          [0.236, -0.02, 0.004],
          [0.25, -0.05, 0.012],
          [0.26, -0.07, 0.018],
        ],
        0.01,
      ),
    ],
  }),
  muscle({
    id: 'pronator-teres',
    name: 'Pronator teres',
    latin: 'Musculus pronator teres',
    region: 'upper-limb',
    parentId: 'forearm-muscles',
    location:
      'Obliquely across the front of the elbow, from the medial epicondyle and the coronoid process to the lateral surface of the radius.',
    functions: ['Pronates the forearm', 'Weakly flexes the elbow and stabilises the proximal radioulnar joint'],
    description:
      'Pronator teres has a humeral head from the medial epicondyle and an ulnar head from the medial side of the coronoid process, and the two heads form an arch under which the median nerve and the brachial artery enter the forearm. Its belly crosses the elbow obliquely and inserts on the middle of the lateral surface of the radius. It is one of the two pronators of the forearm and a weak elbow flexor. Because the median nerve passes between its heads, a hypertrophied or fibrosed pronator teres can compress the nerve and produce pronator teres syndrome.',
    attributes: [
      { label: 'Origin', value: 'Humeral head from the medial epicondyle; ulnar head from the medial side of the coronoid process' },
      { label: 'Insertion', value: 'Middle of the lateral surface of the radius' },
      { label: 'Action', value: 'Pronates the forearm and weakly flexes the elbow' },
      { label: 'Innervation', value: 'Median nerve, C6–C7' },
      { label: 'Relations', value: 'The median nerve and brachial artery pass between its two heads' },
    ],
    facts: [
      'The median nerve passes between its two heads, which makes it a site of nerve entrapment above the carpal tunnel.',
      'Its humeral head shares the common flexor origin with the flexor carpi radialis, palmaris longus and flexor carpi ulnaris.',
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'radius', kind: 'attaches-to' },
      { id: 'ulna', kind: 'attaches-to' },
      { id: 'median-nerve', kind: 'adjacent' },
      { id: 'elbow-joint', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.185, 0.15, 0.02],
          [0.202, 0.1, 0.03],
          [0.222, 0.05, 0.024],
          [0.24, 0.0, 0.016],
        ],
        [0.02, 0.014],
        { peak: 0.4, flat: 3 },
      ),
    ],
  }),
  muscle({
    id: 'flexor-carpi-radialis',
    name: 'Flexor carpi radialis',
    latin: 'Musculus flexor carpi radialis',
    region: 'upper-limb',
    parentId: 'forearm-muscles',
    location:
      'On the anterolateral forearm, from the medial epicondyle to the bases of the second and third metacarpals.',
    functions: ['Flexes the wrist and abducts the hand', 'Stabilises the wrist during a power grip'],
    description:
      'Flexor carpi radialis arises from the common flexor origin on the medial epicondyle and its belly forms the prominent tendon at the wrist on the radial side. The tendon passes through a separate compartment of the flexor retinaculum — not the carpal tunnel — and inserts on the bases of the second and third metacarpals. It is a flexor and abductor of the wrist, and it works with the extensors to stabilise the wrist in a neutral position during grasping. Its tendon is a useful surface guide to the radial artery, which lies just lateral to it.',
    attributes: [
      { label: 'Origin', value: 'Common flexor origin on the medial epicondyle of the humerus, and the antebrachial fascia' },
      { label: 'Insertion', value: 'Bases of the second and third metacarpals, with a slip to the trapezium' },
      { label: 'Action', value: 'Flexes and abducts the wrist and stabilises the wrist during grip' },
      { label: 'Innervation', value: 'Median nerve, C6–C7' },
    ],
    facts: [
      'Its tendon has its own compartment in the flexor retinaculum, so it is spared in carpal tunnel syndrome.',
      'The radial artery lies immediately lateral to its tendon at the wrist, which is why a radial pulse is taken beside it.',
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'second-metacarpal', kind: 'attaches-to' },
      { id: 'third-metacarpal', kind: 'attaches-to' },
      { id: 'median-nerve', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.188, 0.145, 0.03],
          [0.208, 0.08, 0.03],
          [0.228, 0.02, 0.022],
          [0.242, -0.02, 0.014],
        ],
        [0.016, 0.012],
        { peak: 0.4, flat: 2.4 },
      ),
      tendon(
        [
          [0.242, -0.02, 0.014],
          [0.252, -0.05, 0.022],
          [0.262, -0.07, 0.026],
        ],
        0.008,
      ),
    ],
  }),
  muscle({
    id: 'palmaris-longus',
    name: 'Palmaris longus',
    latin: 'Musculus palmaris longus',
    region: 'upper-limb',
    parentId: 'forearm-muscles',
    location:
      'A slender muscle on the front of the forearm, from the medial epicondyle through the carpal tunnel to the palmar aponeurosis.',
    functions: ['Flexes the wrist weakly', 'Tenses the palmar aponeurosis, which deepens the cup of the palm during a grip'],
    description:
      'Palmaris longus arises from the common flexor origin and ends about halfway down the forearm in a long, flat tendon that passes superficial to the flexor retinaculum and becomes the palmar aponeurosis. It is a weak wrist flexor and its main action is to tense the palmar aponeurosis, which resists shearing of the skin of the palm during a firm grasp. The muscle is absent in roughly one person in seven, which makes its tendon a convenient graft for reconstruction when it is present. It is tested by opposing the thumb and little finger while flexing the wrist.',
    attributes: [
      { label: 'Origin', value: 'Common flexor origin on the medial epicondyle of the humerus' },
      { label: 'Insertion', value: 'Palmar aponeurosis, and through it to the flexor retinaculum and the bases of the metacarpals' },
      { label: 'Action', value: 'Weakly flexes the wrist and tenses the palmar aponeurosis' },
      { label: 'Innervation', value: 'Median nerve, C7–C8' },
      { label: 'Variation', value: 'Absent in about 15% of the population, most often bilaterally' },
    ],
    facts: [
      'The tendon is a standard graft for tendon reconstruction precisely because the muscle is vestigial and its absence causes no deficit.',
      'It passes superficial to the flexor retinaculum, so it does not contribute to carpal tunnel contents.',
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'median-nerve', kind: 'adjacent' },
      { id: 'flexor-retinaculum', kind: 'adjacent' },
      { id: 'flexor-carpi-radialis', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.19, 0.145, 0.034],
          [0.204, 0.09, 0.032],
          [0.214, 0.04, 0.024],
        ],
        [0.011, 0.008],
        { peak: 0.4, flat: 2 },
      ),
      tendon(
        [
          [0.214, 0.04, 0.024],
          [0.222, -0.01, 0.026],
          [0.23, -0.06, 0.03],
        ],
        0.006,
      ),
    ],
  }),
  muscle({
    id: 'flexor-carpi-ulnaris',
    name: 'Flexor carpi ulnaris',
    latin: 'Musculus flexor carpi ulnaris',
    region: 'upper-limb',
    parentId: 'forearm-muscles',
    location:
      'On the posteromedial forearm, from the medial epicondyle and the olecranon to the pisiform, the hamate and the fifth metacarpal.',
    functions: ['Flexes and adducts the wrist', 'Stabilises the pisiform and the ulnar side of the wrist'],
    description:
      'Flexor carpi ulnaris has a humeral head from the common flexor origin and an ulnar head from the olecranon and the posterior border of the ulna, and the ulnar nerve passes between the two heads at the cubital tunnel. Its tendon inserts on the pisiform, from which it continues to the hamate and the fifth metacarpal, and it is the only flexor of the wrist supplied by the ulnar nerve. It flexes and adducts the wrist and steadies the pisiform, which is why it is the muscle whose tendon is used as a guide to the ulnar artery at the wrist.',
    attributes: [
      { label: 'Origin', value: 'Humeral head from the medial epicondyle; ulnar head from the olecranon and the posterior border of the ulna' },
      { label: 'Insertion', value: 'Pisiform, with continuations to the hamate and the base of the fifth metacarpal' },
      { label: 'Action', value: 'Flexes and adducts the wrist and stabilises the ulnar side of the wrist' },
      { label: 'Innervation', value: 'Ulnar nerve, C7–C8' },
      { label: 'Relations', value: 'The ulnar nerve passes between its two heads at the cubital tunnel' },
    ],
    facts: [
      'The ulnar nerve passes between its humeral and ulnar heads, which is the cubital tunnel, the second commonest site of nerve entrapment in the arm.',
      'It is the only wrist flexor supplied by the ulnar nerve, which is why an ulnar nerve lesion weakens ulnar deviation more than flexion.',
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'ulna', kind: 'attaches-to' },
      { id: 'pisiform', kind: 'attaches-to' },
      { id: 'fifth-metacarpal', kind: 'attaches-to' },
    ],
    parts: [
      ...belly(
        [
          [0.176, 0.15, -0.01],
          [0.19, 0.09, -0.008],
          [0.204, 0.02, 0.0],
          [0.214, -0.02, 0.006],
        ],
        [0.015, 0.012],
        { peak: 0.4, flat: 2.4 },
      ),
      tendon(
        [
          [0.214, -0.02, 0.006],
          [0.226, -0.05, 0.012],
          [0.238, -0.065, 0.018],
        ],
        0.008,
      ),
    ],
  }),
  muscle({
    id: 'flexor-digitorum-superficialis',
    name: 'Flexor digitorum superficialis',
    latin: 'Musculus flexor digitorum superficialis',
    region: 'upper-limb',
    parentId: 'forearm-muscles',
    location:
      'The largest superficial muscle of the anterior forearm, from the medial epicondyle, the coronoid process and the radius to the middle phalanges of the four fingers.',
    functions: [
      'Flexes the proximal interphalangeal joints of the fingers',
      'Flexes the metacarpophalangeal joints and assists flexion of the wrist',
    ],
    description:
      'Flexor digitorum superficialis has two heads: a humeroulnar head from the common flexor origin and the coronoid process, and a radial head from the oblique line of the radius. Its four tendons pass through the carpal tunnel in two layers and insert on the middle phalanges of the fingers, each tendon splitting to allow the deeper flexor digitorum profundus to pass through. It is the flexor of the proximal interphalangeal joints and the muscle that is tested by flexing a finger while the other fingers are held extended.',
    attributes: [
      { label: 'Origin', value: 'Humeroulnar head from the medial epicondyle and coronoid process; radial head from the oblique line of the radius' },
      { label: 'Insertion', value: 'Sides of the middle phalanges of the four fingers, after splitting to allow the profundus tendon through' },
      { label: 'Action', value: 'Flexes the proximal interphalangeal and metacarpophalangeal joints of the fingers and assists wrist flexion' },
      { label: 'Innervation', value: 'Median nerve, C8–T1' },
      { label: 'Relations', value: 'Its four tendons are the most superficial contents of the carpal tunnel' },
    ],
    facts: [
      'It is the only muscle that can flex the proximal interphalangeal joint, which is why its function is tested by holding the other fingers extended.',
      'Its tendons lie superficial to those of flexor digitorum profundus in the carpal tunnel, and both pass through the same synovial sheath.',
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'radius', kind: 'attaches-to' },
      { id: 'ulna', kind: 'attaches-to' },
      { id: 'middle-phalanx-middle', kind: 'attaches-to' },
      { id: 'median-nerve', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.19, 0.14, 0.022],
          [0.206, 0.07, 0.022],
          [0.22, 0.0, 0.018],
          [0.232, -0.04, 0.016],
        ],
        [0.022, 0.016],
        { peak: 0.42, flat: 3 },
      ),
      // The superficial slips into the fingers.
      tendon(
        [
          [0.232, -0.04, 0.016],
          [0.244, -0.07, 0.024],
          [0.256, -0.1, 0.034],
        ],
        0.011,
      ),
    ],
  }),
  muscle({
    id: 'flexor-pollicis-longus',
    name: 'Flexor pollicis longus',
    latin: 'Musculus flexor pollicis longus',
    region: 'upper-limb',
    parentId: 'forearm-muscles',
    location:
      'Deep in the anterior forearm on the radial side, from the anterior radius and interosseous membrane to the base of the distal phalanx of the thumb.',
    functions: ['Flexes the interphalangeal joint of the thumb', 'Flexes the metacarpophalangeal joint and assists opposition of the thumb'],
    description:
      'Flexor pollicis longus arises from the anterior surface of the radius and the adjacent interosseous membrane, and its tendon passes through the carpal tunnel in its own synovial sheath to insert on the base of the distal phalanx of the thumb. It is the only muscle that can flex the interphalangeal joint of the thumb, which makes it essential for a pinch grip. Its tendon is one of the structures that can be caught in a distal radius fracture, and it is tested by holding the thumb metacarpal still and flexing the tip.',
    attributes: [
      { label: 'Origin', value: 'Anterior surface of the radius and the adjacent interosseous membrane' },
      { label: 'Insertion', value: 'Base of the distal phalanx of the thumb' },
      { label: 'Action', value: 'Flexes the interphalangeal and metacarpophalangeal joints of the thumb' },
      { label: 'Innervation', value: 'Median nerve through the anterior interosseous branch, C8–T1' },
      { label: 'Relations', value: 'Its tendon occupies its own synovial sheath in the carpal tunnel' },
    ],
    facts: [
      'It is the only muscle that flexes the interphalangeal joint of the thumb, which is why it is essential for a key pinch.',
      'Anterior interosseous nerve palsy weakens it and produces the "OK sign" abnormality, in which the thumb tip cannot be opposed to the index tip.',
    ],
    relations: [
      { id: 'radius', kind: 'attaches-to' },
      { id: 'distal-phalanx-thumb', kind: 'attaches-to' },
      { id: 'median-nerve', kind: 'adjacent' },
      { id: 'pronator-teres', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.236, 0.11, 0.018],
          [0.248, 0.06, 0.018],
          [0.256, 0.02, 0.016],
          [0.262, -0.02, 0.016],
        ],
        [0.013, 0.01],
        { peak: 0.42, flat: 2.2 },
      ),
      tendon(
        [
          [0.262, -0.02, 0.016],
          [0.268, -0.05, 0.024],
          [0.276, -0.09, 0.04],
        ],
        0.007,
      ),
    ],
  }),
  muscle({
    id: 'extensor-carpi-radialis-longus',
    name: 'Extensor carpi radialis longus',
    latin: 'Musculus extensor carpi radialis longus',
    region: 'upper-limb',
    parentId: 'forearm-muscles',
    location:
      'On the lateral forearm, from the lateral supracondylar ridge of the humerus to the base of the second metacarpal.',
    functions: ['Extends and abducts the wrist', 'Stabilises the wrist during a grip, with the flexors'],
    description:
      'Extensor carpi radialis longus arises below brachioradialis from the lateral supracondylar ridge and the lateral intermuscular septum, and its tendon passes through the second extensor compartment to insert on the base of the second metacarpal. Together with extensor carpi radialis brevis it extends and abducts the wrist, and its abduction action is what allows the wrist to stay extended and radially deviated while the fingers flex in a power grip. It is supplied by the radial nerve above the elbow, unlike the brevis, which is supplied by the deep branch.',
    attributes: [
      { label: 'Origin', value: 'Lateral supracondylar ridge of the humerus and the lateral intermuscular septum' },
      { label: 'Insertion', value: 'Base of the second metacarpal' },
      { label: 'Action', value: 'Extends and abducts the wrist and stabilises the wrist during a grip' },
      { label: 'Innervation', value: 'Radial nerve, C6–C7, before it divides' },
    ],
    facts: [
      'It is supplied by the radial nerve proper while the brevis is supplied by the deep branch, which is why the two can be affected differently in a radial nerve lesion above the elbow.',
      'Its tendon is in the second dorsal compartment, the one most often involved in de Quervain tenosynovitis along with abductor pollicis longus.',
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'second-metacarpal', kind: 'attaches-to' },
      { id: 'elbow-joint', kind: 'adjacent' },
      { id: 'brachioradialis', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.196, 0.18, -0.02],
          [0.212, 0.12, -0.014],
          [0.23, 0.06, -0.004],
          [0.248, 0.0, 0.004],
        ],
        [0.014, 0.011],
        { peak: 0.4, flat: 2.4 },
      ),
      tendon(
        [
          [0.248, 0.0, 0.004],
          [0.258, -0.04, 0.014],
          [0.266, -0.07, 0.02],
        ],
        0.007,
      ),
    ],
  }),
  muscle({
    id: 'extensor-digitorum',
    name: 'Extensor digitorum',
    latin: 'Musculus extensor digitorum',
    region: 'upper-limb',
    parentId: 'forearm-muscles',
    location:
      'The main muscle of the posterior forearm, from the common extensor origin to the extensor expansions of the four fingers.',
    functions: ['Extends the fingers at the metacarpophalangeal and interphalangeal joints', 'Assists extension of the wrist'],
    description:
      'Extensor digitorum arises from the common extensor origin on the lateral epicondyle and divides into four tendons that pass through the fourth dorsal compartment and spread over the dorsum of the hand to the extensor expansions of the fingers. Each tendon gives a central slip to the middle phalanx and lateral slips to the distal phalanx, and the interossei and lumbricals complete the expansion. It is the principal extensor of the fingers, and its tendons are what can be felt moving over the back of the hand when the fingers are extended.',
    attributes: [
      { label: 'Origin', value: 'Common extensor origin on the lateral epicondyle of the humerus, and the antebrachial fascia' },
      { label: 'Insertion', value: 'Extensor expansions of the four fingers, through a central and two lateral slips' },
      { label: 'Action', value: 'Extends the fingers at the metacarpophalangeal and interphalangeal joints and assists wrist extension' },
      { label: 'Innervation', value: 'Posterior interosseous branch of the radial nerve, C7–C8' },
    ],
    facts: [
      'Its central slip inserts on the middle phalanx while the lateral slips insert on the distal phalanx, which is why a cut central slip produces a boutonnière deformity.',
      'The juncturae tendinum connect adjacent extensor tendons on the dorsum of the hand, allowing a single tendon to extend more than one finger.',
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'middle-phalanx-index', kind: 'attaches-to' },
      { id: 'distal-phalanx-middle', kind: 'attaches-to' },
      { id: 'extensor-carpi-radialis-longus', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.19, 0.16, -0.026],
          [0.206, 0.1, -0.02],
          [0.224, 0.03, -0.01],
          [0.24, -0.02, -0.002],
        ],
        [0.021, 0.014],
        { peak: 0.42, flat: 3 },
      ),
      tendon(
        [
          [0.24, -0.02, -0.002],
          [0.252, -0.06, 0.008],
          [0.264, -0.09, 0.022],
        ],
        0.01,
      ),
    ],
  }),
  muscle({
    id: 'extensor-carpi-ulnaris',
    name: 'Extensor carpi ulnaris',
    latin: 'Musculus extensor carpi ulnaris',
    region: 'upper-limb',
    parentId: 'forearm-muscles',
    location:
      'Along the ulnar border of the posterior forearm, from the lateral epicondyle and the ulna to the base of the fifth metacarpal.',
    functions: ['Extends and adducts the wrist', 'Stabilises the distal radioulnar joint during pronation and supination'],
    description:
      'Extensor carpi ulnaris arises from the common extensor origin and from the posterior border of the ulna, and its tendon runs in the sixth dorsal compartment in a groove on the back of the ulnar head before inserting on the base of the fifth metacarpal. It extends and adducts the wrist, and because its tendon is bound to the ulnar head by a subsheath it also stabilises the distal radioulnar joint. Its subsheath can rupture after a wrist injury, allowing the tendon to snap over the ulnar head — the "snapping ECU" syndrome.',
    attributes: [
      { label: 'Origin', value: 'Common extensor origin on the lateral epicondyle and the posterior border of the ulna' },
      { label: 'Insertion', value: 'Base of the fifth metacarpal' },
      { label: 'Action', value: 'Extends and adducts the wrist and stabilises the distal radioulnar joint' },
      { label: 'Innervation', value: 'Posterior interosseous branch of the radial nerve, C7–C8' },
      { label: 'Relations', value: 'Its tendon occupies the sixth dorsal compartment, bound to the ulnar head by a subsheath' },
    ],
    facts: [
      'Its subsheath is the structure that holds the tendon in the ulnar groove; when it ruptures the tendon snaps over the ulnar head.',
      'Ulnar-sided wrist pain in a racquet sport is often tenosynovitis of this tendon rather than a triangular fibrocartilage tear.',
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'ulna', kind: 'attaches-to' },
      { id: 'fifth-metacarpal', kind: 'attaches-to' },
      { id: 'extensor-digitorum', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.184, 0.15, -0.03],
          [0.198, 0.09, -0.026],
          [0.214, 0.03, -0.016],
          [0.228, -0.02, -0.006],
        ],
        [0.014, 0.011],
        { peak: 0.42, flat: 2.4 },
      ),
      tendon(
        [
          [0.228, -0.02, -0.006],
          [0.238, -0.05, 0.0],
          [0.246, -0.08, 0.008],
        ],
        0.007,
      ),
    ],
  }),
  muscle({
    id: 'supinator',
    name: 'Supinator',
    latin: 'Musculus supinator',
    region: 'upper-limb',
    parentId: 'forearm-muscles',
    location:
      'Wrapped around the upper radius below the elbow, from the lateral epicondyle and the ulna to the proximal third of the radius.',
    functions: ['Supinates the forearm', 'Stabilises the proximal radioulnar joint'],
    description:
      'Supinator has a superficial and a deep head that together form a muscular sling around the proximal radius. It arises from the lateral epicondyle, the lateral collateral ligament and the annular ligament, and from the supinator crest of the ulna, and inserts on the lateral surface of the radius above and below the oblique line. It is the prime supinator when the elbow is extended and the forearm is unresisted, while biceps brachii takes over under load. The deep branch of the radial nerve passes between its two heads, which is where it becomes the posterior interosseous nerve.',
    attributes: [
      { label: 'Origin', value: 'Lateral epicondyle, lateral collateral and annular ligaments, and the supinator crest of the ulna' },
      { label: 'Insertion', value: 'Lateral surface of the proximal radius above and below the oblique line' },
      { label: 'Action', value: 'Supinates the forearm and stabilises the proximal radioulnar joint' },
      { label: 'Innervation', value: 'Deep branch of the radial nerve, C6–C7' },
      { label: 'Relations', value: 'The deep branch of the radial nerve passes between its superficial and deep heads' },
    ],
    facts: [
      'The deep branch of the radial nerve enters the supinator and becomes the posterior interosseous nerve within it, which is why a supinator entrapment causes finger drop without wrist drop.',
      'It is the prime supinator with the elbow extended; biceps brachii takes over when the elbow is flexed and the movement is resisted.',
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'radius', kind: 'attaches-to' },
      { id: 'ulna', kind: 'attaches-to' },
      { id: 'elbow-joint', kind: 'adjacent' },
    ],
    parts: [
      ...strap(
        [
          [0.212, 0.15, -0.008],
          [0.228, 0.13, 0.006],
          [0.24, 0.11, 0.016],
        ],
        [0.016, 0.012],
        3.4,
      ),
    ],
  }),
  muscle({
    id: 'abductor-pollicis-brevis',
    name: 'Abductor pollicis brevis',
    latin: 'Musculus abductor pollicis brevis',
    region: 'upper-limb',
    parentId: 'forearm-muscles',
    location:
      'The most superficial muscle of the thenar eminence, from the flexor retinaculum and the scaphoid and trapezium to the base of the proximal phalanx of the thumb.',
    functions: ['Abducts the thumb at the carpometacarpal joint', 'Assists opposition of the thumb and stabilises the first metacarpal'],
    description:
      'Abductor pollicis brevis forms the rounded thenar eminence on the radial side of the palm. It arises from the flexor retinaculum, the tubercle of the scaphoid and the ridge of the trapezium, and inserts on the lateral side of the base of the proximal phalanx of the thumb, with a slip into the extensor expansion. It abducts the thumb and is the muscle that lifts the thumb away from the palm in a flat hand. It is supplied by the recurrent branch of the median nerve, which is the branch most often injured in carpal tunnel release.',
    attributes: [
      { label: 'Origin', value: 'Flexor retinaculum, tubercle of the scaphoid and the ridge of the trapezium' },
      { label: 'Insertion', value: 'Lateral side of the base of the proximal phalanx of the thumb, with a slip into the extensor expansion' },
      { label: 'Action', value: 'Abducts the thumb and assists opposition' },
      { label: 'Innervation', value: 'Recurrent branch of the median nerve, C8–T1' },
    ],
    facts: [
      'It is the most superficial thenar muscle, so wasting of the thenar eminence in carpal tunnel syndrome is visible as flattening of this contour.',
      'The recurrent branch of the median nerve runs just deep to it, which is why the branch is at risk during a carpal tunnel release.',
    ],
    relations: [
      { id: 'scaphoid', kind: 'attaches-to' },
      { id: 'trapezium', kind: 'attaches-to' },
      { id: 'proximal-phalanx-thumb', kind: 'attaches-to' },
      { id: 'flexor-retinaculum', kind: 'attaches-to' },
      { id: 'median-nerve', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.266, -0.03, 0.03],
          [0.276, -0.05, 0.039],
          [0.286, -0.07, 0.045],
        ],
        [0.014, 0.011],
        { peak: 0.45, flat: 2.6 },
      ),
    ],
  }),
  muscle({
    id: 'opponens-pollicis',
    name: 'Opponens pollicis',
    latin: 'Musculus opponens pollicis',
    region: 'upper-limb',
    parentId: 'forearm-muscles',
    location:
      'Deep to abductor pollicis brevis in the thenar eminence, from the trapezium and flexor retinaculum to the whole length of the first metacarpal.',
    functions: [
      'Opposes the thumb, bringing its pad to face the pads of the fingers',
      'Rotates and flexes the first metacarpal at the carpometacarpal joint',
    ],
    description:
      'Opponens pollicis is a broad, deep thenar muscle that arises from the ridge of the trapezium and the flexor retinaculum and inserts along the whole length of the lateral border of the first metacarpal. Its action is opposition: it rotates the first metacarpal so that the pad of the thumb faces the pads of the fingers, which is the movement that underlies all precision grips. It is the deepest of the thenar muscles and is supplied, like them, by the recurrent branch of the median nerve. Its loss in median nerve palsy abolishes the ability to oppose the thumb.',
    attributes: [
      { label: 'Origin', value: 'Ridge of the trapezium and the flexor retinaculum' },
      { label: 'Insertion', value: 'Whole length of the lateral border of the first metacarpal' },
      { label: 'Action', value: 'Opposes the thumb by rotating and flexing the first metacarpal' },
      { label: 'Innervation', value: 'Recurrent branch of the median nerve, C8–T1' },
    ],
    facts: [
      'Opposition is the movement that distinguishes the human hand from that of other primates, and opponens pollicis is the muscle that produces it.',
      'Because it is the deepest thenar muscle, it is the last to show wasting in a compressive median neuropathy.',
    ],
    relations: [
      { id: 'trapezium', kind: 'attaches-to' },
      { id: 'first-metacarpal', kind: 'attaches-to' },
      { id: 'flexor-retinaculum', kind: 'attaches-to' },
      { id: 'median-nerve', kind: 'adjacent' },
    ],
    parts: [
      ...strap(
        [
          [0.276, -0.045, 0.038],
          [0.282, -0.065, 0.044],
          [0.288, -0.085, 0.046],
        ],
        [0.011, 0.009],
        3,
      ),
    ],
  }),
  muscle({
    id: 'abductor-digit-minimi',
    name: 'Abductor digiti minimi',
    latin: 'Musculus abductor digiti minimi',
    region: 'upper-limb',
    parentId: 'forearm-muscles',
    location:
      'The most superficial muscle of the hypothenar eminence, from the pisiform and the flexor retinaculum to the base of the proximal phalanx of the little finger.',
    functions: ['Abducts the little finger and assists its flexion', 'Deepens the ulnar side of the palm during a grip'],
    description:
      'Abductor digiti minimi arises from the pisiform and the tendon of flexor carpi ulnaris, and from the flexor retinaculum, and inserts on the ulnar side of the base of the proximal phalanx of the little finger. It forms the ulnar contour of the palm and is the little finger\'s counterpart of abductor pollicis brevis. It is supplied by the deep branch of the ulnar nerve, which is why it wastes in an ulnar neuropathy at the elbow, and its contraction produces the ulnar side of the palmar cup that lets the hand hold a ball.',
    attributes: [
      { label: 'Origin', value: 'Pisiform, the tendon of flexor carpi ulnaris and the flexor retinaculum' },
      { label: 'Insertion', value: 'Ulnar side of the base of the proximal phalanx of the little finger' },
      { label: 'Action', value: 'Abducts the little finger and assists its flexion' },
      { label: 'Innervation', value: 'Deep branch of the ulnar nerve, C8–T1' },
    ],
    facts: [
      'Wasting of the hypothenar eminence in ulnar neuropathy flattens the ulnar border of the palm, which is easiest to see with the hand laid flat.',
      'It shares its origin with the pisiform, so pisiform movement in wrist flexion also moves the muscle.',
    ],
    relations: [
      { id: 'pisiform', kind: 'attaches-to' },
      { id: 'proximal-phalanx-little', kind: 'attaches-to' },
      { id: 'flexor-retinaculum', kind: 'attaches-to' },
      { id: 'flexor-carpi-ulnaris', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.242, -0.045, 0.026],
          [0.238, -0.07, 0.03],
          [0.236, -0.095, 0.034],
        ],
        [0.012, 0.01],
        { peak: 0.45, flat: 2.6 },
      ),
    ],
  }),
]
