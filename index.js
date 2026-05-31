
//DOM Stuff
let journalLog = document.getElementById("journal-log");
let entryTitle = document.getElementById("entry-title");
let entryText = document.getElementById("entry-text");
const submit = document.getElementById("entry-submit");
let newTopic = document.getElementById("new-topic");
let topicList = document.getElementById("topic-list");
const wrapper = document.getElementById("wrapper");
const defaultEntry = document.getElementById("default-entry")
let entries = [];

//Date Handler. Changes with clock.
entryTitle.placeholder = new Date().toLocaleDateString();

//Pull stuff from the server
async function loadData(){
    const response = await fetch(`server/logbook.json`);
    if(!response.ok){
        console.warn("No Data Found")
        return;
    }
    const text = await response.text();
    const objects = text
    .split(`\n`)
    .filter(line => line.trim())
    .map(line => JSON.parse(line))
    
    entries = objects;
//Recreate Logbook from existing data
    entries.forEach(entry=>{
        let newJournalEntry = document.createElement("div");
        let newOption = document.createElement("option")
        //Entry List
        newJournalEntry.innerText = entry.title;
        newJournalEntry.dataset.entryId = entry.entryID;
        journalLog.appendChild(newJournalEntry)

        //Topic List
        newOption.innerText = entry.topic;
        topicList.appendChild(newOption);
    })

    console.log("Logs Retrieved", entries)
}
loadData();

//Entry Builder; Title, Text, Topic, ID, Date
class Entry{
    constructor(title, content, topic, entryID, currentDate){
        this.title = title;
        this.content = content;
        this.topic = topic;
        this.entryID = entryID;
        this.currentDate = new Date().toLocaleDateString();
    }
}
//Input Field Reset
function resetFields(){
    entryTitle.value="";
    entryText.value="";
    newTopic.value="";
}

//Reset input fields on refresh
document.addEventListener("DOMContentLoaded",()=>{
    if(wrapper){
        resetFields();
    }
})

//On Submit
document.addEventListener("click", (e)=>{
    if (e.target.id == "entry-submit"){
        //Pull Raw Data
        let newEntry = new Entry (entryTitle.value, entryText.value, newTopic.value, entries.length)
        
        
        entries.push(newEntry);
        console.log(entries);
        //Append to Topic Options
        let newOption = document.createElement("option")
        newOption.innerText = newTopic.value;
        topicList.appendChild(newOption);
        
        //Add to Entry List
        let newJournalEntry = document.createElement("div");
        newJournalEntry.innerText = entryTitle.value;
        newJournalEntry.dataset.entryId = newEntry.entryID;
        journalLog.appendChild(newJournalEntry)
        
        //POST to Server
        fetch('http://localhost:3000', {
            method: 'POST',
            headers: {"Content-Type":'application/json'},
            body: JSON.stringify(newEntry)
        })
        .then(response =>{
            if (response.ok){
                console.log("New Log Saved!")
            }
        })
        .catch(err =>{
            console.error("POST failed", err)
        })

        resetFields();
    }
})

//Fill in inputs with existing data
journalLog.addEventListener("click", (e)=>{
    const clicked = e.target.closest("[data-entry-id]")
    if (!clicked) return;
    console.log(clicked);
    const id = Number(clicked.dataset.entryId);
    const entry = entries.find(en => en.entryID === id);
    if (!entry) return;

    entryTitle.value = entry.title;
    entryText.value = entry.content;
    newTopic.value = entry.topic;
})

//Pick an Existing Topic
topicList.addEventListener("click", (e)=>{
    if (e.target.tagName === "OPTION"){
        newTopic.value = e.target.value
    }
})

//New Entry from Scratch
journalLog.addEventListener("click", (e)=>{
    if (e.target.id == "default-entry"){
        resetFields();
    }
})

