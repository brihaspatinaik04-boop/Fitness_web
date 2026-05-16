'use strict';

/**
 * data/workouts.js
 * Shared by M1 (routes) and M3 (frontend calorie / workout tracker).
 * Export: WORKOUT_DATA — array of 8 workout plan objects.
 * Each plan has a 5-day schedule with exercises.
 */

const WORKOUT_DATA = [
  // ─────────────────────────────────────────────────────────────────
  // 1 · Upper Body Strength
  // ─────────────────────────────────────────────────────────────────
  {
    id: 1,
    name: 'Upper Body Strength',
    duration: 45,           // minutes
    difficulty: 'Intermediate',
    kcal: 320,
    category: 'Strength',
    schedule: [
      {
        day: 1,
        exercises: [
          { name: 'Bench Press',        sets: 4, reps: 8  },
          { name: 'Overhead Press',     sets: 3, reps: 10 },
          { name: 'Incline DB Press',   sets: 3, reps: 10 },
          { name: 'Tricep Dips',        sets: 3, reps: 12 },
        ],
      },
      {
        day: 2,
        exercises: [
          { name: 'Pull-ups',           sets: 4, reps: 8  },
          { name: 'Barbell Row',        sets: 4, reps: 8  },
          { name: 'Face Pulls',         sets: 3, reps: 15 },
          { name: 'Bicep Curls',        sets: 3, reps: 12 },
        ],
      },
      {
        day: 3,
        exercises: [
          { name: 'Push-ups',           sets: 4, reps: 15 },
          { name: 'Lateral Raises',     sets: 3, reps: 12 },
          { name: 'Cable Fly',          sets: 3, reps: 12 },
          { name: 'Hammer Curls',       sets: 3, reps: 12 },
        ],
      },
      {
        day: 4,
        exercises: [
          { name: 'Arnold Press',       sets: 4, reps: 10 },
          { name: 'Lat Pulldown',       sets: 4, reps: 10 },
          { name: 'Chest Dips',         sets: 3, reps: 10 },
          { name: 'Tricep Pushdown',    sets: 3, reps: 15 },
        ],
      },
      {
        day: 5,
        exercises: [
          { name: 'DB Shoulder Press',  sets: 3, reps: 10 },
          { name: 'Seated Cable Row',   sets: 3, reps: 12 },
          { name: 'Incline Curl',       sets: 3, reps: 10 },
          { name: 'Skull Crushers',     sets: 3, reps: 12 },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // 2 · HIIT Fat Burn
  // ─────────────────────────────────────────────────────────────────
  {
    id: 2,
    name: 'HIIT Fat Burn',
    duration: 30,
    difficulty: 'Advanced',
    kcal: 450,
    category: 'HIIT',
    schedule: [
      {
        day: 1,
        exercises: [
          { name: 'Burpees',            sets: 4, reps: 15 },
          { name: 'Jump Squats',        sets: 4, reps: 15 },
          { name: 'Mountain Climbers',  sets: 4, reps: 20 },
          { name: 'High Knees',         sets: 4, reps: 30 },
        ],
      },
      {
        day: 2,
        exercises: [
          { name: 'Box Jumps',          sets: 4, reps: 10 },
          { name: 'Jump Lunges',        sets: 4, reps: 12 },
          { name: 'Plank Jacks',        sets: 4, reps: 20 },
          { name: 'Tuck Jumps',         sets: 4, reps: 10 },
        ],
      },
      {
        day: 3,
        exercises: [
          { name: 'Sprint in Place',    sets: 5, reps: 20 },
          { name: 'Push-up Burpees',    sets: 4, reps: 10 },
          { name: 'Lateral Hops',       sets: 4, reps: 16 },
          { name: 'Squat Jacks',        sets: 4, reps: 15 },
        ],
      },
      {
        day: 4,
        exercises: [
          { name: 'Skater Jumps',       sets: 4, reps: 12 },
          { name: 'Explosive Push-ups', sets: 4, reps: 10 },
          { name: 'Bear Crawl',         sets: 3, reps: 10 },
          { name: 'Broad Jumps',        sets: 4, reps: 8  },
        ],
      },
      {
        day: 5,
        exercises: [
          { name: 'Tabata Squats',      sets: 8, reps: 20 },
          { name: 'Tabata Push-ups',    sets: 8, reps: 15 },
          { name: 'Tabata Burpees',     sets: 8, reps: 10 },
          { name: 'Tabata Plank',       sets: 8, reps: 1  },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // 3 · Beginner Full Body
  // ─────────────────────────────────────────────────────────────────
  {
    id: 3,
    name: 'Beginner Full Body',
    duration: 40,
    difficulty: 'Beginner',
    kcal: 280,
    category: 'Strength',
    schedule: [
      {
        day: 1,
        exercises: [
          { name: 'Bodyweight Squats',  sets: 3, reps: 12 },
          { name: 'Push-ups',           sets: 3, reps: 8  },
          { name: 'Glute Bridges',      sets: 3, reps: 15 },
          { name: 'Plank',              sets: 3, reps: 1  },
        ],
      },
      {
        day: 2,
        exercises: [
          { name: 'Reverse Lunges',     sets: 3, reps: 10 },
          { name: 'Incline Push-ups',   sets: 3, reps: 10 },
          { name: 'Superman Hold',      sets: 3, reps: 12 },
          { name: 'Side Plank',         sets: 3, reps: 1  },
        ],
      },
      {
        day: 3,
        exercises: [
          { name: 'Wall Sit',           sets: 3, reps: 1  },
          { name: 'Knee Push-ups',      sets: 3, reps: 12 },
          { name: 'Bird Dog',           sets: 3, reps: 10 },
          { name: 'Dead Bug',           sets: 3, reps: 10 },
        ],
      },
      {
        day: 4,
        exercises: [
          { name: 'Step-ups',           sets: 3, reps: 12 },
          { name: 'Tricep Dips (chair)',sets: 3, reps: 10 },
          { name: 'Hip Hinge Drill',    sets: 3, reps: 10 },
          { name: 'Mountain Climbers',  sets: 3, reps: 10 },
        ],
      },
      {
        day: 5,
        exercises: [
          { name: 'Squat + Press',      sets: 3, reps: 10 },
          { name: 'Renegade Row',       sets: 3, reps: 8  },
          { name: 'Calf Raises',        sets: 3, reps: 20 },
          { name: 'Bicycle Crunch',     sets: 3, reps: 12 },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // 4 · Yoga & Mobility
  // ─────────────────────────────────────────────────────────────────
  {
    id: 4,
    name: 'Yoga & Mobility',
    duration: 60,
    difficulty: 'Beginner',
    kcal: 180,
    category: 'Yoga',
    schedule: [
      {
        day: 1,
        exercises: [
          { name: 'Sun Salutation A',   sets: 5, reps: 1  },
          { name: 'Warrior I',          sets: 3, reps: 1  },
          { name: 'Warrior II',         sets: 3, reps: 1  },
          { name: 'Child\'s Pose',      sets: 2, reps: 1  },
        ],
      },
      {
        day: 2,
        exercises: [
          { name: 'Pigeon Pose',        sets: 2, reps: 1  },
          { name: 'Lizard Pose',        sets: 2, reps: 1  },
          { name: 'Seated Forward Fold',sets: 3, reps: 1  },
          { name: 'Supine Twist',       sets: 2, reps: 1  },
        ],
      },
      {
        day: 3,
        exercises: [
          { name: 'Cat-Cow',            sets: 3, reps: 10 },
          { name: 'Thread the Needle',  sets: 3, reps: 5  },
          { name: 'Thoracic Extension', sets: 3, reps: 8  },
          { name: 'Wall Slides',        sets: 3, reps: 12 },
        ],
      },
      {
        day: 4,
        exercises: [
          { name: 'Tree Pose',          sets: 3, reps: 1  },
          { name: 'Eagle Pose',         sets: 2, reps: 1  },
          { name: 'Warrior III',        sets: 3, reps: 1  },
          { name: 'Mountain Pose',      sets: 2, reps: 1  },
        ],
      },
      {
        day: 5,
        exercises: [
          { name: 'Legs Up the Wall',   sets: 1, reps: 1  },
          { name: 'Savasana',           sets: 1, reps: 1  },
          { name: 'Yin Hip Stretch',    sets: 2, reps: 1  },
          { name: 'Reclined Butterfly', sets: 2, reps: 1  },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // 5 · Leg Day Power
  // ─────────────────────────────────────────────────────────────────
  {
    id: 5,
    name: 'Leg Day Power',
    duration: 50,
    difficulty: 'Advanced',
    kcal: 400,
    category: 'Strength',
    schedule: [
      {
        day: 1,
        exercises: [
          { name: 'Back Squat',         sets: 5, reps: 5  },
          { name: 'Romanian Deadlift',  sets: 4, reps: 8  },
          { name: 'Leg Press',          sets: 3, reps: 10 },
          { name: 'Leg Extension',      sets: 3, reps: 12 },
        ],
      },
      {
        day: 2,
        exercises: [
          { name: 'Front Squat',        sets: 4, reps: 6  },
          { name: 'Walking Lunges',     sets: 3, reps: 12 },
          { name: 'Leg Curl',           sets: 4, reps: 10 },
          { name: 'Calf Raises',        sets: 4, reps: 15 },
        ],
      },
      {
        day: 3,
        exercises: [
          { name: 'Bulgarian Split Squat', sets: 4, reps: 8 },
          { name: 'Sumo Deadlift',      sets: 4, reps: 6  },
          { name: 'Hack Squat',         sets: 3, reps: 10 },
          { name: 'Nordic Curl',        sets: 3, reps: 6  },
        ],
      },
      {
        day: 4,
        exercises: [
          { name: 'Goblet Squat',       sets: 4, reps: 10 },
          { name: 'Box Step-up',        sets: 3, reps: 12 },
          { name: 'Glute Ham Raise',    sets: 3, reps: 8  },
          { name: 'Seated Calf Raise',  sets: 4, reps: 15 },
        ],
      },
      {
        day: 5,
        exercises: [
          { name: 'Squat 1-RM Attempt', sets: 3, reps: 3  },
          { name: 'Pause Squat',        sets: 4, reps: 5  },
          { name: 'Leg Press Drop Set', sets: 3, reps: 20 },
          { name: 'Tibialis Raise',     sets: 3, reps: 15 },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // 6 · Core Crusher
  // ─────────────────────────────────────────────────────────────────
  {
    id: 6,
    name: 'Core Crusher',
    duration: 25,
    difficulty: 'Intermediate',
    kcal: 220,
    category: 'Strength',
    schedule: [
      {
        day: 1,
        exercises: [
          { name: 'Plank',              sets: 4, reps: 1  },
          { name: 'Hollow Body Hold',   sets: 3, reps: 1  },
          { name: 'Dead Bug',           sets: 3, reps: 12 },
          { name: 'Pallof Press',       sets: 3, reps: 12 },
        ],
      },
      {
        day: 2,
        exercises: [
          { name: 'Hanging Leg Raise',  sets: 4, reps: 12 },
          { name: 'Cable Crunch',       sets: 4, reps: 15 },
          { name: 'Ab Wheel Rollout',   sets: 3, reps: 10 },
          { name: 'Toe Touches',        sets: 3, reps: 15 },
        ],
      },
      {
        day: 3,
        exercises: [
          { name: 'Side Plank',         sets: 3, reps: 1  },
          { name: 'Russian Twist',      sets: 3, reps: 20 },
          { name: 'Copenhagen Plank',   sets: 3, reps: 1  },
          { name: 'Windshield Wipers',  sets: 3, reps: 10 },
        ],
      },
      {
        day: 4,
        exercises: [
          { name: 'Dragon Flag',        sets: 3, reps: 5  },
          { name: 'L-sit Hold',         sets: 4, reps: 1  },
          { name: 'V-ups',              sets: 4, reps: 12 },
          { name: 'Reverse Crunch',     sets: 4, reps: 15 },
        ],
      },
      {
        day: 5,
        exercises: [
          { name: 'Medicine Ball Slam', sets: 4, reps: 10 },
          { name: 'Landmine Rotation',  sets: 3, reps: 12 },
          { name: 'Farmer\'s Carry',    sets: 4, reps: 1  },
          { name: 'Plank Shoulder Tap', sets: 3, reps: 20 },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // 7 · Cardio Blast
  // ─────────────────────────────────────────────────────────────────
  {
    id: 7,
    name: 'Cardio Blast',
    duration: 35,
    difficulty: 'Intermediate',
    kcal: 370,
    category: 'Cardio',
    schedule: [
      {
        day: 1,
        exercises: [
          { name: 'Jumping Jacks',      sets: 4, reps: 30 },
          { name: 'High Knees',         sets: 4, reps: 30 },
          { name: 'Butt Kicks',         sets: 4, reps: 30 },
          { name: 'Jump Rope',          sets: 4, reps: 1  },
        ],
      },
      {
        day: 2,
        exercises: [
          { name: 'Stair Climbs',       sets: 5, reps: 1  },
          { name: 'Lateral Shuffles',   sets: 4, reps: 20 },
          { name: 'Power Skip',         sets: 4, reps: 20 },
          { name: 'Sprint in Place',    sets: 5, reps: 1  },
        ],
      },
      {
        day: 3,
        exercises: [
          { name: 'Cycling (bike)',      sets: 1, reps: 1  },
          { name: 'Rowing Machine',     sets: 4, reps: 1  },
          { name: 'Elliptical Strides', sets: 3, reps: 1  },
          { name: 'Jump Squats',        sets: 3, reps: 15 },
        ],
      },
      {
        day: 4,
        exercises: [
          { name: 'AMRAP Burpees',      sets: 3, reps: 10 },
          { name: 'Box Step-ups',       sets: 3, reps: 15 },
          { name: 'Speed Skaters',      sets: 4, reps: 15 },
          { name: 'Plank Jacks',        sets: 3, reps: 20 },
        ],
      },
      {
        day: 5,
        exercises: [
          { name: 'Treadmill Run',      sets: 1, reps: 1  },
          { name: 'Hill Sprints',       sets: 6, reps: 1  },
          { name: 'Walking Cool-down',  sets: 1, reps: 1  },
          { name: 'Stretch Routine',    sets: 1, reps: 1  },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // 8 · Active Recovery
  // ─────────────────────────────────────────────────────────────────
  {
    id: 8,
    name: 'Active Recovery',
    duration: 30,
    difficulty: 'Beginner',
    kcal: 120,
    category: 'Recovery',
    schedule: [
      {
        day: 1,
        exercises: [
          { name: 'Light Walk',         sets: 1, reps: 1  },
          { name: 'Hip Flexor Stretch', sets: 2, reps: 1  },
          { name: 'Calf Stretch',       sets: 2, reps: 1  },
          { name: 'Chest Opener',       sets: 2, reps: 1  },
        ],
      },
      {
        day: 2,
        exercises: [
          { name: 'Foam Roll Quads',    sets: 2, reps: 1  },
          { name: 'Foam Roll IT Band',  sets: 2, reps: 1  },
          { name: 'Foam Roll Upper Back', sets: 2, reps: 1 },
          { name: 'Seated Hamstring Stretch', sets: 2, reps: 1 },
        ],
      },
      {
        day: 3,
        exercises: [
          { name: 'Swimming / Aqua Walk', sets: 1, reps: 1 },
          { name: 'Shoulder Circles',   sets: 3, reps: 10 },
          { name: 'Ankle Rotations',    sets: 3, reps: 10 },
          { name: 'Neck Rolls',         sets: 3, reps: 5  },
        ],
      },
      {
        day: 4,
        exercises: [
          { name: 'Yin Yoga Flow',      sets: 1, reps: 1  },
          { name: 'Breathing Exercises',sets: 3, reps: 1  },
          { name: 'Gentle Twist',       sets: 2, reps: 1  },
          { name: 'Legs Up the Wall',   sets: 1, reps: 1  },
        ],
      },
      {
        day: 5,
        exercises: [
          { name: 'Easy Bike Ride',     sets: 1, reps: 1  },
          { name: 'Full Body Stretch',  sets: 1, reps: 1  },
          { name: 'Meditation',         sets: 1, reps: 1  },
          { name: 'Savasana',           sets: 1, reps: 1  },
        ],
      },
    ],
  },
];

module.exports = { WORKOUT_DATA };
