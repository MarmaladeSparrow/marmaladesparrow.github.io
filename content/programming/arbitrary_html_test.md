+++
title = "Rendering arbitrary HTML"
date = 2026-12-26
+++

Consider this a super-secret WIP transfer thing from my [old website](https://marmaladesparrow.neocities.org). Don't worry about it :3


<hr/>
<hr/>

 <div id='heading'>
            <h1>Incorrect Quotes Generator</h1>
        </div>

   <hr />
        <hr />
        
   <div class = 'grid'>
            <div class = 'input_name' id = inputA>
            <p><strong>Character A</strong></p>
            <input type = 'text' id=CharaA  enabled = true onfocus="ClearInput('CharaA')">
            <select id = "charaA_pronoun" class = 'input_pronoun'>
                <option>he/him</option>
                <option>she/her</option>
                <option selected= 'selected'>they/them</option>
            </select>

   </div>
            <div class = 'input_name' id = inputB>
            <p><strong>Character B</strong></p>
            <input type = 'text' id=CharaB  disabled = true onfocus="ClearInput('CharaB')">
            <select id = "charaB_pronoun" class = 'input_pronoun'>
                    <option>he/him</option>
                    <option>she/her</option>
                    <option selected= 'selected'>they/them</option>
            </select>
            
   </div>
            <div class = 'input_name' id = inputC>
            <p><strong>Character C</strong></p>
            <input type = 'text' id=CharaC  disabled = true onfocus="ClearInput('CharaC')">
            <select id = "charaC_pronoun" class = 'input_pronoun'>
                    <option>he/him</option>
                    <option>she/her</option>
                    <option selected= 'selected'>they/them</option>
            </select>

   </div>
            <div class = 'input_name' id = inputD>
            <p><strong>Character D</strong></p>
            <input type = 'text' id=CharaD  disabled = true onfocus="ClearInput('CharaD')">
            <select id = "charaD_pronoun" class = 'input_pronoun'>
                    <option>he/him</option>
                    <option>she/her</option>
                    <option selected= 'selected'>they/them</option>
            </select>

   </div>
            <div class = 'input_name' id = inputE>
            <p><strong>Character E</strong></p>
            <input type = 'text' id=CharaE  disabled = true onfocus="ClearInput('CharaE')">
            <select id = "charaE_pronoun" class = 'input_pronoun'>
                    <option>he/him</option>
                    <option>she/her</option>
                    <option selected= 'selected'>they/them</option>
            </select>

   </div>
            <div class = 'input_name' id = inputF>
            <p><strong>Character F</strong></p>
            <input type = 'text' id=CharaF  disabled = true onfocus="ClearInput('CharaF')">
            <select id = "charaF_pronoun" class = 'input_pronoun'>
                    <option>he/him</option>
                    <option>she/her</option>
                    <option selected= 'selected'>they/them</option>
            </select>
                
   </div>
    </div>

   <div id= 'config_top'>
                <label for= 'numChar'><strong>Number of Characters: </strong></label>
                <select name= 'numChar' id = 'num_Chara' onchange="ChangeNumCharacters()">
                    <option>One</option>
                    <option>Two</option>
                    <option>Three</option>
                    <option>Four</option>
                    <option>Five</option>
                    <option>Six</option>
                </select>

   <button type="button">Edit Relationships (WIP)</button>
                
                
   </div>

   
  

   <div id = 'config'>
            <input type="checkbox" id = 'shipping'>
            <label for="vehicle1"> Include Shipping Quotes</label>
            <input type="checkbox" id = 'less'>
            <label for="less"> Include Quotes for fewer characters</label>
        </div>

   <button type="button" id= 'quote_button' onclick="GenerateQuote()"><strong>Generate Quote</strong></button>

   <div id = 'prompt_box'>
            
   </div>
        
   <div id = 'credit'>
   </div>
