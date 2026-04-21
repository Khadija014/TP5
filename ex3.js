
function lancerQuiz(){

    let QUESTIONS = [
        ["Quelle est la capitale du Japon?", "Tokyo"],
        ["11*11 ?", "121"],
        ["la solution de l'équation : 2x-4=0?", "2"],
        ["Quelle est le plus grand continent ?", "L'asie"],
        ["Quel est le pH d'un élément neutre ?", "7"],
    ];
    
    let score = 0;

    for (let i = 0; i < 5; i++) {

        let question = QUESTIONS[i][0];
        let correctanswer = QUESTIONS[i][1];
        let useranswer = prompt(question);

        if (useranswer === correctanswer) {
            alert("Réponse juste");
            score++;
        } else {
            alert("Réponse fausse");
        }
    }

    alert("Vous avez répondu correctement à "
        + score + " questions sur 5");
}