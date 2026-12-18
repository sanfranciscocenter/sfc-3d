# T-239 - Gera couro-precos.json com os precos do feed publico de produtos (uma leitura) e o mapa fixo couro-mapa.json.
# Produto com filho que nao esta no mapa, sem couro no feed ou em promocao (de/por) fica fora: o cartao volta ao normal. Somente ASCII.
param([string]$Saida='couro-precos.json',[string]$Mapa='ferramentas/couro-mapa.json',[string]$Feed='',[int]$Minimo=60)
$ErrorActionPreference='Stop'; $ProgressPreference='SilentlyContinue'; $ci=[Globalization.CultureInfo]::InvariantCulture
$Cam=$ExecutionContext.SessionState.Path
if(-not $Feed){ $Feed=Join-Path ([IO.Path]::GetTempPath()) 'sfc-feed.xml'
  for($t=1;$t -le 3;$t++){ try{ Invoke-WebRequest 'https://sanfranciscocenter.painel.magazord.com.br/feed/?operation=facebookdpa' -UseBasicParsing -TimeoutSec 240 -OutFile $Feed; break }catch{ if($t -eq 3){ throw }; Start-Sleep -Seconds (20*$t) } } }
$x=[IO.File]::ReadAllText($Feed); if($x -notmatch '</rss>\s*$'){ throw 'feed incompleto: nada foi gravado' }
$map=ConvertFrom-Json ([IO.File]::ReadAllText($Cam.GetUnresolvedProviderPathFromPSPath($Mapa)))
$prods=@{}; foreach($q in $map.PSObject.Properties){ $prods[$q.Name]=$q.Value }
function V($s,$tag){ $m=[regex]::Match($s,"<g:$tag>\s*([0-9.]+)\s*BRL"); if($m.Success){ [decimal]::Parse($m.Groups[1].Value,$ci) } }
function T($d){ ([decimal]$d).ToString('0.##',$ci) }
$g=@{}
foreach($m in [regex]::Matches($x,'(?s)<item>.*?</item>')){ $s=$m.Value; $k=[regex]::Match($s,'<g:item_group_id>\s*(.*?)\s*</g').Groups[1].Value
  if(-not $prods.ContainsKey($k)){ continue }
  $id=[regex]::Match($s,'<g:id>\s*(.*?)\s*</g').Groups[1].Value; if($id -cmatch '-[A-Z][a-z]+$'){ continue } # agrupador da linha (ex.: KF-ALVA-Couro), nao e tamanho
  $v=V $s 'price'; $pr=V $s 'sale_price'
  if(-not $g.ContainsKey($k)){ $g[$k]=@{} }; $g[$k][$id]=@{v=$v;promo=($null -ne $pr -and $pr -lt $v);ok=($s -match '<g:availability>\s*in.stock')} }
$l=@(); $fora=@()
foreach($k in ($prods.Keys | Sort-Object)){ $f=$g[$k]; if(-not $f){ $fora+="${k}: fora do feed"; continue }
  $ids=@($prods[$k].c | ForEach-Object { $_[0] })+@($prods[$k].t); $novo=@($f.Keys | Where-Object { $ids -notcontains $_ })
  if($novo.Count){ $fora+="${k}: filho fora do mapa ($($novo -join ', '))"; continue }
  if(@($f.Values | Where-Object { $_.promo -or -not $_.v }).Count){ $fora+="${k}: promocao ou sem preco"; continue }
  $co=$null; foreach($c in $prods[$k].c){ $y=$f[[string]$c[0]]; if($y -and $y.ok -and ($null -eq $co -or $y.v -lt $co.v)){ $co=@{v=$y.v;h=$c[1]} } }
  if(-not $co){ $fora+="${k}: sem couro no feed"; continue }
  $min=($f.Values | ForEach-Object { $_.v } | Measure-Object -Minimum).Minimum
  $l+=('"{0}":[{1},{2},{3},12,{4},"{5}"]' -f $k,(T $min),(T $co.v),(T ([math]::Round($co.v*0.85,2))),(T ([math]::Round($co.v/12,2))),$co.h) }
"tabela: $($l.Count) produtos; fora: $($fora.Count)"; $fora
if($l.Count -lt $Minimo){ throw "so $($l.Count) produtos (minimo $Minimo): nada foi gravado" }
[IO.File]::WriteAllText($Cam.GetUnresolvedProviderPathFromPSPath($Saida),'{"em":"'+[DateTime]::UtcNow.ToString("yyyy-MM-dd'T'HH:mm:ss'Z'")+'","itens":{'+($l -join ',')+'}}',(New-Object Text.UTF8Encoding $false))