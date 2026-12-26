"use strict";
//NOTE: I switch between camelCase and SnakeCase like a complete sinner in this code- I'm unwilling to fix it but I'm so sorry

// Global Variables Based on Interactions with Screen

let num_char = 1;
let shipping = false;
let unlimit = true;

let character_list = [];
let quote_list = [];
let no_ship_list = [];
let quotesJSON;
let genderJSON;

// Asynchronous Programming scares me - but this appears to work, if import starts taking too long I'll add a like indicator of when the program is ready to run

let FetchQuotes = function(){
    return fetch('../../code/quotes.json').then((response)=> { return response.json()});
}
let FetchGender = function(){
  return fetch('../../code/gender.json').then((response)=> {return response.json()});
}

FetchQuotes().then(function(result) {
  quotesJSON = result;
});

FetchGender().then(function(result){
  genderJSON = result;
});


// Classes - yeah yeah I know JS isn't OOP but shhh I'm adapting this from an OOP program nd I'm not redoing the logic

class Pronoun{
    constructor(nom, acc, gen, terms){
        this.text = nom + "/" + acc;
        this.nom = nom;
        this.acc = acc;
        this.gen = gen;
        this.terms = terms;
    }
}

let masc = new Pronoun("he", "him", "his", "masc");
let fem = new Pronoun("she", "her", "her", "fem");
let neu = new Pronoun("they", "them", "their", "neu");
let pronoun_list = new Array(masc, fem, neu);

class Character{
    constructor(name, pronoun){
        this.name = name;
        this.pronoun = pronoun;
    }
}

// Document Elements
let char_select = document.getElementById("num_Chara");
let prompt_box = document.getElementById('prompt_box');

let charaA_Name = document.getElementById("CharaA");
let charaB_Name = document.getElementById("CharaB");
let charaC_Name = document.getElementById("CharaC");
let charaD_Name = document.getElementById("CharaD");
let charaE_Name = document.getElementById("CharaE");
let charaF_Name = document.getElementById("CharaF");

let charaA_Pro_Inp = document.getElementById("charaA_pronoun");
let charaB_Pro_Inp = document.getElementById("charaB_pronoun");
let charaC_Pro_Inp = document.getElementById("charaC_pronoun");
let charaD_Pro_Inp = document.getElementById("charaD_pronoun");
let charaE_Pro_Inp = document.getElementById("charaE_pronoun");
let charaF_Pro_Inp = document.getElementById("charaF_pronoun");

let ship_checkbox = document.getElementById("shipping");
let limit_checkbox = document.getElementById("less");


// Test JSON

let JSONtest =
    ' {"Quotes_1": [' +
        '{ "lines" : ["[Chara0]: I\'ll brb. I have to go put tiny wizard hats on bees."],' + 
           '"tags" : []},' + 

        '{ "lines" : ["[Chara0]: If I\'m really as evil as you say I am, then have the gods strike me down where I stand.",' +
                 '"*Lightning strikes [0acc]*",' +
                 '"[Chara0]: Ha! Nice try, jackass! Next time, give it your A-game!"],' +
                 '"tags" : []}' +
    '],' +
    
    '"Quotes_2":[' +
            '{"lines" : ["[Chara0]: What do you have planned for the future?",' +
                       '"[Chara1]: lunch.",' +
                       '"[Chara0]: I meant long term.",' +
                       '"[Chara1]: dinner."],' +
            '"tags" : []' +
        '},' +

        '{' +
            '"lines" : ["[Chara0]: What is toothpaste, if not bone soap?",' +
                       '"[Chara1]: Existence is a prison and being your {romance_casual} is maximum security."],' +
            '"tags" : ["Shipping","Romance 0-1"]' +
        '}' +
    ']}';

// FUNCTIONS

// UI INTERACTION

let ClearInput = function(element_name){
    document.getElementById(element_name).value = "";
};

let ChangeNumCharacters = function(){
    num_char = char_select.selectedIndex + 1;

    if(num_char == 6){
        charaF_Name.disabled = false;
    }
    else{
        charaF_Name.disabled = true;
    }
    if(num_char >= 5){
        charaE_Name.disabled = false;
    }
    else{
        charaE_Name.disabled = true;
    }
    if(num_char >= 4){
        charaD_Name.disabled = false;
    }
    else{
        charaD_Name.disabled = true;
    }
    if(num_char >= 3){
        charaC_Name.disabled = false;
    }
    else{
        charaC_Name.disabled = true;
    }
    if(num_char >= 2){
        charaB_Name.disabled = false;
    }
    else{
        charaB_Name.disabled = true;
    }
};

let AddPronoun = function(nom, acc, gen, terms){
    let pronoun = new Pronoun(nom, acc, gen, terms);
    pronoun_list.push(pronoun);
    let optA = new Option(pronoun.text);
    let optB = new Option(pronoun.text);
    let optC = new Option(pronoun.text);
    let optD = new Option(pronoun.text);
    let optE = new Option(pronoun.text);
    let optF = new Option(pronoun.text);

    charaA_Pro_Inp.add(optA, undefined);
    charaB_Pro_Inp.add(optB, undefined);
    charaC_Pro_Inp.add(optC, undefined);
    charaD_Pro_Inp.add(optD, undefined);
    charaE_Pro_Inp.add(optE, undefined);
    charaF_Pro_Inp.add(optF, undefined);
};

//CHARACTER CREATION FUNCTIONS

let CreateCharacters = function(){
    character_list = [];
    for(let i = 1; i <= num_char; i++){
        let chara = new Character(GetName(i), GetPronoun(i));
        character_list.push(chara);
    }
};

let GetName = function(n){
    switch(n){
        case 1:
            if(charaA_Name.value == ""){
                return "Character A";
            }
            return charaA_Name.value;
        case 2:
            if(charaB_Name.value == ""){
                return "Character B";
            }
            return charaB_Name.value;
        case 3:
            if(charaC_Name.value == ""){
                return "Character C";
            }  
            return charaC_Name.value;
        case 4:
            if(charaD_Name.value == ""){
                return "Character D";
            }  
            return charaD_Name.value;
        case 5:
            if(charaE_Name.value == ""){
                return "Character E";
            }  
            return charaE_Name.value;
        case 6:
            if(charaF_Name.value == ""){
                return "Character F";
            }     
            return charaF_Name.value;
    }
};

let GetPronoun = function(n){
    switch(n){
        case 1:
        return ConvertToPronoun(charaA_Pro_Inp.options[charaA_Pro_Inp.selectedIndex].text);
        case 2:
        return ConvertToPronoun(charaB_Pro_Inp.options[charaB_Pro_Inp.selectedIndex].text);
        case 3:
        return ConvertToPronoun(charaC_Pro_Inp.options[charaC_Pro_Inp.selectedIndex].text);
        case 4:
        return ConvertToPronoun(charaD_Pro_Inp.options[charaD_Pro_Inp.selectedIndex].text);
        case 5:
        return ConvertToPronoun(charaE_Pro_Inp.options[charaE_Pro_Inp.selectedIndex].text);
        case 6:
        return ConvertToPronoun(charaF_Pro_Inp.options[charaF_Pro_Inp.selectedIndex].text);
    }
};

let ConvertToPronoun = function(s){
    for(let i = 0; i <= pronoun_list.length; i++){
        if(s == pronoun_list[i].text){
            return pronoun_list[i];
        }
    }
};

// QUOTE GENERATION

let FormatText = function(text){
    for(let i = 0; i < character_list.length; i++){
        text = text.replaceAll(`[Chara${i}]`,character_list[i].name);
        text = text.replaceAll(`[${i}nom]`,character_list[i].pronoun.nom);
        text = text.replaceAll(`[${i}acc]`,character_list[i].pronoun.acc);
        text = text.replaceAll(`[${i}gen]`,character_list[i].pronoun.gen);
    }

    const bold_regex = /[^:]*:/;
    const preColon = text.match(bold_regex);
    if(preColon != null){
        text = text.replace(preColon[0], '<strong>' + preColon[0] + '</strong>');
    }

    const emph_regex = /[*][^*]*[*]/g;
    const asterisks = text.match(emph_regex);
    if(asterisks != null){
      for(let i = 0; i < asterisks.length; i++){
          text = text.replace(asterisks[i], '<em>' + asterisks[i] + '</em>');
      }
    }
      
    const gender_regex = /[{][^}]*_[0-5][}]/g;
    const gender = text.match(gender_regex);
    if(gender != null){
      for(let i = 0; i < gender.length; i++){
        let chara_num = gender[i].substring(gender[i].length - 2, gender[i].length - 1);
        let substr = gender[i].substring(1, (gender[i].length - 3))
        let term = character_list[chara_num].pronoun.terms;
        if(term == 'masc'){
          text = text.replace(gender[i], genderJSON[substr].masc);
        }
        else if(term == 'fem'){
          text = text.replace(gender[i], genderJSON[substr].fem);
        }
        else{
          text = text.replace(gender[i], genderJSON[substr].neu);
        }
      }
    }
    
    const grammar = text.match(/[(][^)]*_[0-5][)]/g);  //fixes verb grammar
    if(grammar != null){
      for(let i = 0; i < grammar.length; i++){
        let chara_num = grammar[i].substring(grammar[i].length - 2, grammar[i].length - 1);
        let substr = grammar[i].substring(1, (grammar[i].length - 3));
        let term = character_list[chara_num].pronoun.terms;
        if(term == 'neu'){
            text = text.replace(grammar[i],"");
        }
        else{
            text = text.replace(grammar[i], substr);
        }
      }
    }
    
    const upper = text.match(/UP%_[\S]*/g);
    const capitalise = text.match(/CAP%_[\S]*/g);
    if(upper!=null){
      for(let i = 0; i < upper.length; i++){
        let substr = upper[i].substring(4, upper[i].length);
        text = text.replace(upper[i], substr.toUpperCase());
      }
    }
    if(capitalise != null){
      for(let i = 0; i < capitalise.length; i++){
        let substr = capitalise[i].substring(5, capitalise[i].length);
        let str = substr.charAt(0).toUpperCase() + substr.slice(1);
        text = text.replace(capitalise[i], str); 
      }
    }
  
    return text;
};

let GenerateQuote = function(){
    //OFFLINE DEBUG const quotes = JSON.parse(JSONtest);
  
    quote_list = [];
    no_ship_list = [];

    //First Clear Prompt Box
    while (prompt_box.firstChild) {
        prompt_box.removeChild(prompt_box.lastChild);
    }
    num_char = char_select.selectedIndex + 1; //Sets num_char to correct value in case of reload issues

    //Generate Character Objects
    CreateCharacters();
    shuffle(character_list); //TODO: might have to change this once i add relationship checks but for now we're just copying python program verbatim

    if(limit_checkbox.checked == true){
        let r = Math.floor((Math.random() * num_char) + 1);
        SelectQuotesList(r);
    }
    else{
        SelectQuotesList(num_char);
    }

    function SelectQuotesList(i){
        switch(i){
            case 1:
            quote_list = quotesJSON.Quotes_1; 
            break;
            case 2:
            quote_list = quotesJSON.Quotes_2;
            break;
            case 3:
            quote_list = quotesJSON.Quotes_3;
            break;
            case 4:
            quote_list = quotesJSON.Quotes_4;
            break;
            case 5:
            quote_list = quotesJSON.Quotes_5;
            break;
            case 6:
            quote_list = quotesJSON.Quotes_6;
            break;
        }
    }
    
    if(ship_checkbox.checked == false){
        for(let i = 0; i < quote_list.length; i++){
            var check = quote_list[i].tags.includes("Shipping");
            if(!check){
                no_ship_list.push(quote_list[i]);
            }
        }
        SelectQuote(no_ship_list);
    }
    else{
      SelectQuote(quote_list);
    }

    //Then randomly Choose a Quote Within that list to display
    function SelectQuote(list){
      let r = Math.floor(Math.random() * list.length);
      let quote = list[r].lines;
      quote.forEach(PrintEachLine);

      function PrintEachLine(item){
          let p = document.createElement('p');
          let formatted = FormatText(item);
          p.innerHTML = formatted;
          prompt_box.appendChild(p);
      }
    }
};

// Credit to coolaj86 on StackOverflow for this shuffle code
function shuffle(array) {
    let currentIndex = array.length,  randomIndex;
  
    // While there remain elements to shuffle.
    while (currentIndex != 0) {
  
      // Pick a remaining element.
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
  
      // And swap it with the current element.
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex], array[currentIndex]];
    }
  
    return array;
  }