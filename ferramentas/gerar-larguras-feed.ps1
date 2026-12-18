# T-240 - Gera sofas-larguras.json a partir do feed publico (1 leitura) + sofas-mapa.json. PowerShell 5.1 ou 7. Somente ASCII.
# Uso: gerar-larguras-feed.ps1 -Mapa sofas-mapa.json [-Feed arquivo.xml] [-Saida sofas-larguras.json]
# Sem -Feed, baixa o feed facebookdpa. Formato: "CODIGO":[preco do anuncio,[[cm,menor preco,"linha/tamanho"],...],[idem, so couro]]
param([string]$Mapa='sofas-mapa.json',[string]$Feed='',[string]$Saida='sofas-larguras.json',[double]$MinimoParte=0.9)
$ErrorActionPreference='Stop'; $ProgressPreference='SilentlyContinue'; $ci=[Globalization.CultureInfo]::InvariantCulture
function P($x){ $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($x) }
function T($d){ ([decimal]$d).ToString('0.##',$ci) }
$tmp=''; if(-not $Feed){ $tmp=[IO.Path]::GetTempFileName(); Invoke-WebRequest 'https://sanfranciscocenter.painel.magazord.com.br/feed/?operation=facebookdpa' -UseBasicParsing -TimeoutSec 300 -OutFile $tmp; $Feed=$tmp }
$map=ConvertFrom-Json ([IO.File]::ReadAllText((P $Mapa))); $quer=@{}; foreach($p in $map.PSObject.Properties){ foreach($f in $p.Value){ $quer[[string]$f[0]]=1 } }
$pr=@{}; $lg=@{}; $id=''; $fim=$false
foreach($l in [IO.File]::ReadLines((P $Feed),[Text.Encoding]::UTF8)){
  if($l.Contains('<g:id>')){ $id=if($l -match '<g:id>([^<]+)</g:id>' -and $quer.ContainsKey($Matches[1])){ $Matches[1] }else{ '' } }
  elseif($id -and $l.Contains('<g:title>')){ if($l -match ' - (\d{2,3})( cm)? x ' -or $l -match ' - (\d{2,3}) cm de largura'){ $lg[$id]=[int]$Matches[1] } }
  elseif($id -and $l -match '<g:(sale_)?price>\s*([\d.]+) BRL'){ $v=[decimal]::Parse($Matches[2],$ci); if($v -gt 0 -and (-not $pr.ContainsKey($id) -or $v -lt $pr[$id])){ $pr[$id]=$v } }
  elseif($l.Contains('</rss>')){ $fim=$true } }
if($tmp){ Remove-Item $tmp }
if(-not $fim){ throw 'feed incompleto: nada foi gravado' }
function Faixas($fs){ $m=@{}; foreach($f in $fs){ $c=[string]$f[0]; $w=if($lg.ContainsKey($c)){ $lg[$c] }else{ [int]$f[1] }; $v=$pr[$c]
    if(-not $m.ContainsKey($w) -or $v -lt $m[$w].v){ $m[$w]=@{v=$v;h=[string]$f[2]} } }
  '['+((@($m.Keys | Sort-Object) | ForEach-Object { '[{0},{1},"{2}"]' -f $_,(T $m[$_].v),$m[$_].h }) -join ',')+']' }
$li=@(); $n=0; $fora=@()
foreach($p in $map.PSObject.Properties){ $n++; $fs=@($p.Value | Where-Object { $pr.ContainsKey([string]$_[0]) }); if(-not $fs.Count){ $fora+=$p.Name; continue }
  $an=($fs | ForEach-Object { $pr[[string]$_[0]] } | Measure-Object -Minimum).Minimum
  $li+=('"{0}":[{1},{2},{3}]' -f $p.Name,(T $an),(Faixas $fs),(Faixas @($fs | Where-Object { $_[3] -eq 1 }))) }
"tabela: $($li.Count) de $n sofas; sem preco no feed: $($fora -join ', ')"
if($li.Count -lt $n*$MinimoParte){ throw 'sofas demais sem preco no feed: nada foi gravado' }
[IO.File]::WriteAllText((P $Saida),'{"em":"'+[DateTime]::UtcNow.ToString("yyyy-MM-dd'T'HH:mm:ss'Z'")+'","itens":{'+($li -join ',')+'}}',(New-Object Text.UTF8Encoding $false))
