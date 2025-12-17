export interface Question {
  target: number;
  options: Option[];
  correctIndex: number;
}

export interface Option {
  expression: string;
  result: number;
  difference: number;
}

export type Grade = 3 | 4 | 5 | 6;

/**
 * Generates a question for the Closest Value game
 * @param grade - Grade level (3-6)
 * @param seed - Optional seed for deterministic generation
 */
export function generateQuestion(grade: Grade, seed?: number): Question {
  const random = seed !== undefined ? seededRandom(seed) : Math.random;
  
  let target: number;
  let options: Option[];
  
  if (grade <= 4) {
    // Grades 3-4: Addition/subtraction and small multiplication; results 20-200
    target = Math.floor(random() * 181) + 20; // 20-200
    options = generateOptionsForGrade34(target, random);
  } else {
    // Grades 5-6: Multiplication/division; results 50-500
    target = Math.floor(random() * 451) + 50; // 50-500
    options = generateOptionsForGrade56(target, random);
  }
  
  // Find the correct answer (closest to target)
  const differences = options.map(opt => Math.abs(opt.result - target));
  const correctIndex = differences.indexOf(Math.min(...differences));
  
  // Ensure exactly one is closest (handle ties by adjusting)
  const minDiff = differences[correctIndex];
  const ties = differences.filter(d => d === minDiff).length;
  if (ties > 1) {
    // If there's a tie, adjust one option slightly
    const tiedIndices = differences
      .map((d, i) => d === minDiff ? i : -1)
      .filter(i => i !== -1);
    const adjustIndex = tiedIndices[0] === correctIndex ? tiedIndices[1] : tiedIndices[0];
    options[adjustIndex].result += 1;
    options[adjustIndex].difference = Math.abs(options[adjustIndex].result - target);
  }
  
  // Update differences
  options.forEach(opt => {
    opt.difference = Math.abs(opt.result - target);
  });
  
  return {
    target,
    options,
    correctIndex,
  };
}

function generateOptionsForGrade34(target: number, random: () => number): Option[] {
  const options: Option[] = [];
  const usedResults = new Set<number>();
  
  // Generate 4 unique options
  while (options.length < 4) {
    const type = Math.floor(random() * 3); // 0: addition, 1: subtraction, 2: multiplication
    
    let expression: string;
    let result: number;
    
    if (type === 0) {
      // Addition
      const a = Math.floor(random() * 100) + 10;
      const b = Math.floor(random() * 100) + 10;
      result = a + b;
      expression = `${a} + ${b}`;
    } else if (type === 1) {
      // Subtraction
      const a = Math.floor(random() * 150) + 50;
      const b = Math.floor(random() * 100) + 10;
      result = a - b;
      expression = `${a} - ${b}`;
    } else {
      // Small multiplication
      const a = Math.floor(random() * 12) + 2;
      const b = Math.floor(random() * 12) + 2;
      result = a * b;
      expression = `${a} × ${b}`;
    }
    
    // Ensure result is in valid range and not duplicate
    if (result >= 20 && result <= 200 && !usedResults.has(result)) {
      const difference = Math.abs(result - target);
      // Ensure distractors are plausible (difference within 5-40)
      if (difference <= 40 || options.length === 0) {
        usedResults.add(result);
        options.push({ expression, result, difference });
      }
    }
  }
  
  // Ensure at least one option is close to target
  const closest = options.reduce((min, opt, idx) => 
    opt.difference < min.difference ? { ...opt, index: idx } : min,
    { ...options[0], difference: Infinity, index: 0 }
  );
  
  // If no option is close enough, replace one with a closer one
  if (closest.difference > 30) {
    const replaceIndex = Math.floor(random() * 4);
    const offset = Math.floor(random() * 20) + 5; // 5-24 difference
    const sign = random() < 0.5 ? 1 : -1;
    const newResult = target + (sign * offset);
    
    if (newResult >= 20 && newResult <= 200 && !usedResults.has(newResult)) {
      const a = Math.floor(newResult / 2);
      const b = newResult - a;
      options[replaceIndex] = {
        expression: `${a} + ${b}`,
        result: newResult,
        difference: offset,
      };
    }
  }
  
  return options;
}

function generateOptionsForGrade56(target: number, random: () => number): Option[] {
  const options: Option[] = [];
  const usedResults = new Set<number>();
  
  // Generate 4 unique options
  while (options.length < 4) {
    const type = Math.floor(random() * 4); // 0: addition, 1: subtraction, 2: multiplication, 3: division
    
    let expression: string;
    let result: number;
    
    if (type === 0) {
      // Addition
      const a = Math.floor(random() * 300) + 50;
      const b = Math.floor(random() * 300) + 50;
      result = a + b;
      expression = `${a} + ${b}`;
    } else if (type === 1) {
      // Subtraction
      const a = Math.floor(random() * 400) + 100;
      const b = Math.floor(random() * 300) + 50;
      result = a - b;
      expression = `${a} - ${b}`;
    } else if (type === 2) {
      // Multiplication
      const a = Math.floor(random() * 20) + 5;
      const b = Math.floor(random() * 20) + 5;
      result = a * b;
      expression = `${a} × ${b}`;
    } else {
      // Division
      const b = Math.floor(random() * 15) + 3;
      const quotient = Math.floor(random() * 30) + 5;
      const a = b * quotient;
      result = quotient;
      expression = `${a} ÷ ${b}`;
    }
    
    // Ensure result is in valid range and not duplicate
    if (result >= 50 && result <= 500 && !usedResults.has(result)) {
      const difference = Math.abs(result - target);
      // Ensure distractors are plausible (difference within 10-50)
      if (difference <= 50 || options.length === 0) {
        usedResults.add(result);
        options.push({ expression, result, difference });
      }
    }
  }
  
  // Ensure at least one option is close to target
  const closest = options.reduce((min, opt, idx) => 
    opt.difference < min.difference ? { ...opt, index: idx } : min,
    { ...options[0], difference: Infinity, index: 0 }
  );
  
  // If no option is close enough, replace one with a closer one
  if (closest.difference > 40) {
    const replaceIndex = Math.floor(random() * 4);
    const offset = Math.floor(random() * 30) + 10; // 10-39 difference
    const sign = random() < 0.5 ? 1 : -1;
    const newResult = target + (sign * offset);
    
    if (newResult >= 50 && newResult <= 500 && !usedResults.has(newResult)) {
      const a = Math.floor(newResult / 2);
      const b = newResult - a;
      options[replaceIndex] = {
        expression: `${a} + ${b}`,
        result: newResult,
        difference: offset,
      };
    }
  }
  
  return options;
}

/**
 * Simple seeded random number generator
 */
function seededRandom(seed: number): () => number {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

/**
 * Generate a full set of questions for a game run
 */
export function generateQuestionSet(grade: Grade, count: number = 10): Question[] {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    questions.push(generateQuestion(grade, Date.now() + i));
  }
  return questions;
}

