<?php

namespace PHP\OOP;
class Manager {
    public string $name;
    function __construct(?string $name){
        $this->name = $name;
    }
    function great(?string $name): void {
        if($name != null){
            echo "hello $name, my name is $this->name";
        } else {
            echo "Hello $this->name, nice to meet u";
        }
    }
}

class ViceManager extends Manager {

}
?>