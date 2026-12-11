const tf = (question, answer) => ({ question, type: `tf`, options: [`True`, `False`], answer: [answer] });
const mc = (question, options, answer) => ({ question, type: `mc`, options, answer: [answer] });
const multi = (question, options, answer) => ({ question, type: `multi`, options, answer });

//const withImage = (question, src, alt) => ({ ...question, media: { type: `image`, src, alt } });
//const withAudio = (question, src) => ({ ...question, media: { type: `audio`, src } });

const easy = question => ({ ...question, difficulty: `easy` });
const medium = question => ({ ...question, difficulty: `medium` });
const hard = question => ({ ...question, difficulty: `hard` });