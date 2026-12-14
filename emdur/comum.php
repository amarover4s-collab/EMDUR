<?php
ini_set('display_errors','0');
date_default_timezone_set('America/Porto_Velho');
$c=require __DIR__.'/config.php';
$db=new PDO("mysql:host={$c['host']};dbname={$c['base']};charset=utf8mb4",$c['usuario'],$c['senha'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,PDO::ATTR_EMULATE_PREPARES=>false]);
function q($sql,...$args){global $db;$s=$db->prepare($sql);$s->execute($args);return $s;}
function row($sql,...$args){return q($sql,...$args)->fetch();}
function agora(){return date('Y-m-d H:i:s');}
