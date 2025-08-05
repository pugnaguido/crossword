            let arrWords = new Array("JavaScript", "Life", "HTML", "Cascading", "Style");

            function buildCrossword(rows, cols){
                // shortcut.nickname to the HTML table
                let table = document.getElementById("tblPuzzle");

                //loop to create the rows that our table will need.
                for (let i = 0; i < rows; i++){
                    //create a table row html element that we can add the columns/tds to
                    let row = document.createElement("tr");
                    //nested loop to ccreate the columns
                    for (let j = 0; j < cols; j++){
                        //create a table data html element that we can add to the row
                        let col = document.createElement("td");
                        //radd the new td to the current trow
                        row.appendChild(col);
                    }
                    //need to add the row to the table
                    table.appendChild(row);
                }   
            }

            buildCrossword(10, 10);

            function buildWords(startingRow, startingColumn, wordIndex, direction, table, showAnswer, clueNumber){
                let word = arrWords[wordIndex];

                for (let i=0; i<word.length; i++){
                    let rowIndex = 0;
                    let colIndex = 0;

                    //this will allow us to stay on teh same row for th wwhole word
                    //we will move over 1 column each time the loop runs
                    if(direction == "across"){
                        rowIndex=startingRow;
                        colIndex = startingColumn + i;
                    }
                    else{
                         rowIndex=startingRow + i;
                        colIndex = startingColumn;
                    }

                    //create a shortcut to the current row
                    let tr = table.rows[rowIndex];
                    //create a shortcut to teh current column
                    let td = tr.cells[colIndex];

                    if (i == 0){
                        let number = document.createElement("span");
                        number.textContent= clueNumber;
                        number.className = "clue-number";
                        td.appendChild(number);
                    }
                    //add a 2 charafchter texbox to each square where our letters will be put
                    //check and make sure there isnt already a text input stored
                    if (!td.querySelector("input")){
                         //create a new input
                        let input = document.createElement("input");
                        //specify that this input is a text input
                        input.setAttribute("type", "text");
                        //limit teh user to type in one charachter
                        input.setAttribute("maxlength", "1");
                        if (showAnswer){
                            input.value = word[i].toUpperCase();
                        }

                        td.appendChild(input);

                    }
                    else{
                        let existingInput = td.getElementsByTagName("input")[0];
                        //show teh answer in the textbox
                        if (showAnswer){
                            existingInput.value = word[i].toUpperCase();
                        }
                    }


                }
            }
            //"JavaScript", "Life", "HTML", "Cascading", "Style"
            let table = document.getElementById("tblPuzzle")
            buildWords(1, 0, 0, "across", table, false, 1)
            buildWords(6, 0, 1, "across", table, false, 2) //life
            buildWords(0, 9, 2, "down", table, false, 1) //HTML
            buildWords(0, 1, 3, "down", table, false, 2) //Cascading
            buildWords(1, 4, 4, "down", table, false, 3) //Style

            function revealAnswers(){
                 buildWords(1, 0, 0, "across", table, true, 1)
            buildWords(6, 0, 1, "across", table, true, 2) //life
            buildWords(0, 9, 2, "down", table, true, 1) //HTML
            buildWords(0, 1, 3, "down", table, true, 2) //Cascading
            buildWords(1, 4, 4, "down", table, true, 3) //Style

            }