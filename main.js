function checkClassification() {
    var consumption = Number(document.getElementById("consumption").value);
    
        if (consumption >= 0 && consumption <= 100) {
            window.alert("Lifeline Consumer: Discounted electricity rates.");
        }
        
        else if (consumption >= 101 && consumption <= 200) {
            window.alert("Low Consumption: Normal residential rate.");
        }

        else if (consumption >= 201 && consumption <= 300) {
            window.alert("Average Consumption: Typical electricity usage.");
        }

        else if (consumption >= 301 && consumption <= 500) {
            window.alert("High Consumption: Higher electricity usage.");
        }

        else {
            window.alert("Very High Consumption: Heavy electricity users.");
        }
}