// Source - https://stackoverflow.com/q/54708626
// Posted by EMILO, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-13, License - CC BY-SA 4.0

var nameList = [
  "Aarav Sharma",
  "Vivaan Patel",
  "Arjun Mehta",
  "Rohan Verma",
  "Ishaan Kapoor",
  "Ananya Desai",
  "Priya Shah",
  "Aditi Malhotra",
  "Neha Joshi",
  "Kavya Iyer",
  "Rahul Nair",
  "Sneha Kulkarni",
  "Aditya Rao",
  "Meera Reddy",
  "Kabir Singh",
  "Diya Choudhary",
  "Reyansh Gupta",
  "Sana Khan",
  "Dev Malhotra",
  "Ira Mishra"
];
export function generateRandomName() {
    return nameList[Math.floor(Math.random() * nameList.length)];
};


// Source - https://stackoverflow.com/a/1349426
// Posted by csharptest.net, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-13, License - CC BY-SA 4.0

// export function makeRandomMessage(length) {
//     var result           = '';
//     var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
//     var charactersLength = characters.length;
//     for ( var i = 0; i < length; i++ ) {
//         result += characters.charAt(Math.floor(Math.random() * charactersLength));
//     }
//     return result;
// }

const MESSAGES = [
  "This part is so helpful!",
  "Anyone else taking notes right now?",
  "That example was 🔥",
  "Love how clearly this is explained.",
  "Can you share the repo link?",
  "Waiting for the next live already.",
  "This is better than most paid courses.",
  "Dark mode tutorial when?",
  "I finally understand this concept.",
  "Please do a video on performance next.",
];

export const makeRandomMessage = () => MESSAGES[Math.floor(Math.random() * MESSAGES.length)];