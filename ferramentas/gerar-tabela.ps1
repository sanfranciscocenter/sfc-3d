# T-239 - Gera a tabela "menor preco em couro" lendo SO as paginas publicas do site (categoria 196 e cada produto).
# Roda no Windows PowerShell 5.1 e no PowerShell 7 (GitHub Actions). Nao usa painel nem senha. Somente ASCII.
# Uso: gerar-tabela.ps1 [-Saida couro-precos.json] [-Script sfc-t239-couro.html] [-Minimo 60]
#   -Script: alem do JSON, troca a tabela embutida dentro do script do site (entre /*TAB*/ e /*FIM-TAB*/).
param([string]$Saida='couro-precos.json',[string]$Script='',[int]$Minimo=60,[int]$Pausa=400,[string]$Lista='/sofas?categoria=196&ordem=nomeasc',[string]$Relatorio='')
$ErrorActionPreference='Stop'; $ProgressPreference='SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12
$B='https://www.sanfranciscocenter.com.br'; $ci=[Globalization.CultureInfo]::InvariantCulture
Add-Type -AssemblyName System.Net.Http
$h=New-Object System.Net.Http.HttpClientHandler; $h.AutomaticDecompression=[Net.DecompressionMethods]::GZip
$cli=New-Object System.Net.Http.HttpClient($h); $cli.Timeout=[TimeSpan]::FromSeconds(60)
$cli.DefaultRequestHeaders.Add('User-Agent','Mozilla/5.0 (Windows NT 10.0; Win64; x64) sfc-tabela-couro')
function Baixa($u){ for($t=1;$t -le 3;$t++){ try{ Start-Sleep -Milliseconds $Pausa; return [Text.Encoding]::UTF8.GetString($cli.GetByteArrayAsync($u).Result) }catch{ if($t -eq 3){ throw "falha em $u" }; Start-Sleep -Seconds (5*$t) } } }
function N($x){ if($null -eq $x -or "$x" -eq ''){ return $null }; [decimal]::Parse([string]([Convert]::ToString($x,$ci)),[Globalization.NumberStyles]::Float,$ci) }
function T($d){ ([decimal]$d).ToString('0.##',$ci) }
# 1) produtos da categoria (paginas ?p=N ate acabar)
$prod=[ordered]@{}; $total=0
for($p=1;$p -le 12;$p++){
  $x=Baixa ("$B$Lista&p=$p"); if($x -match 'registros-numero">\s*(\d+)'){ $total=[int]$Matches[1] }
  $m=[regex]::Match($x,'(?m)^\s*itens: (\[.*\]),?\s*\}?,?\s*$'); if(-not $m.Success){ break }
  $it=ConvertFrom-Json $m.Groups[1].Value; $novo=0
  foreach($i in $it){ if(-not $prod.Contains([string]$i.codigo)){ $prod[[string]$i.codigo]=$i; $novo++ } }
  if($novo -eq 0 -or $prod.Count -ge $total){ break }
}
Write-Output ("categoria: {0} anunciados, {1} lidos" -f $total,$prod.Count)
if($prod.Count -ne $total){ throw 'lista da categoria incompleta: nada foi gravado' }
# 2) menor filho em couro de cada produto
$linhas=@(); $fora=@(); $rel=@()
foreach($c in $prod.Keys){ $i=$prod[$c]
  try{
    $x=Baixa ($B+$i.link); $m=[regex]::Match($x,'(?m)^\s*produto: (\{"produto_id".*\}),\s*$'); if(-not $m.Success){ throw 'pagina sem dados' }
    $o=ConvertFrom-Json $m.Groups[1].Value
    if($o.codigo -ne $c){ throw "codigo da pagina $($o.codigo)" }
    $fs=@($o.derivacoes | Where-Object { $_.ativo -ne $false -and $_.iteder_nome -match '^Couro' -and $_.iteder_nome -notmatch 'sint|ecol' -and (N $_.valor) -gt 0 -and $_.valor_cartao -and (N $_.qtde_estoque) -gt 0 })
    if(-not $fs.Count){ throw 'sem filho em couro' }
    $f=@($fs | Sort-Object @{e={N $_.valor}},@{e={[int]$_.iteder2_ordem}})[0]
    if($f.valor_de -and (N $f.valor_de) -gt (N $f.valor)){ throw 'couro em promocao (de/por): cartao fica como esta' }
    $k=$f.valor_cartao[5]; if((N $k.valor) -ne (N $f.valor)){ throw 'valor no cartao difere do valor' }
    $hash=[string]$f.iteder_id; if($f.iteder2_id){ $hash+='/'+$f.iteder2_id }
    $linhas+=('"{0}":[{1},{2},{3},{4},{5},"{6}"]' -f $c,(T (N $o.valor)),(T (N $f.valor)),(T (N $f.valor_pix)),$k.parcelas,(T ([math]::Round((N $k.valorParcela),2))),$hash)
    $rel+=[pscustomobject]@{codigo=$c;marca=$i.marca;link=$i.link;anuncio=(T (N $o.valor));lista=(T (N $i.valor));couro=(T (N $f.valor));pix=(T (N $f.valor_pix));parcelas=$k.parcelas;parcela=(T ([math]::Round((N $k.valorParcela),2)));filho=$f.codigo;derivacao=$f.derivacao_nome;hash=$hash}
  }catch{ $fora+=("{0}: {1}" -f $c,$_.Exception.Message) }
}
Write-Output ("tabela: {0} produtos; fora: {1}" -f $linhas.Count,$fora.Count); $fora | ForEach-Object { Write-Output "  fora $_" }
if($linhas.Count -lt $Minimo){ throw "so $($linhas.Count) produtos (minimo $Minimo): nada foi gravado" }
$json='{"em":"'+[DateTime]::UtcNow.ToString("yyyy-MM-dd'T'HH:mm:ss'Z'")+'","itens":{'+($linhas -join ',')+'}}'
$u8=New-Object Text.UTF8Encoding $false
[IO.File]::WriteAllText($ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($Saida),$json,$u8)
if($Relatorio){ $rel | Export-Csv $Relatorio -NoTypeInformation -Delimiter ';' -Encoding UTF8 }
if($Script){ $s=[IO.File]::ReadAllText($Script); $a=$s.IndexOf('/*TAB*/'); $z=$s.IndexOf('/*FIM-TAB*/'); if($a -lt 0 -or $z -lt $a){ throw 'marcadores nao achados no script' }
  [IO.File]::WriteAllText($Script,$s.Substring(0,$a+7)+$json+$s.Substring($z),$u8); Write-Output "tabela embutida trocada em $Script" }
