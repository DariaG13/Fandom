<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <title>Losowanie do loterii</title>
    <link href="style.css" rel="stylesheet">
    <script src="script.js" defer></script>
</head>
<body>
    <div id="main">
        <div id="container">
            <div id="arrow"></div>
            <div id="wheel">
            </div>
        </div>
        <div id="list">
            <h2>Nagrody</h2>

            <ul id="nagrody-lista" class="without-dots">
            </ul>

            <div id="guzik">LOSUJ NAGRODY</div>

            <h2>Lista losów</h2>
            <?php
            $plik=fopen("losy.txt", "r");
            $losy="[";
            $row=0;
            while (($data = fgetcsv($plik, 1000, ",")) !== FALSE) {
                if ($row!==0) {
                    $sep=",";
                } else {
                    $sep="";
                }
                $losy.=$sep."[\"".$data[0]."\",\"".$data[1]."\"]";
                $row++;
            }
            $losy.="]";
            fclose($plik);

            echo "<script>
                let losy=$losy;
            </script>";
            ?>
        
            <ul id="losy-lista" class="without-dots">
            </ul>
        </div>
    </div>
</body>
</html>