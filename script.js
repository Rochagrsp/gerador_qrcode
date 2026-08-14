//camelcase 
function gerarQRCode(){
    let texto = document.getElementById("texto").value;
    let qrcode = document.getElementById("qrcode");

    qrcode.innerHTML = ""

    if(texto==""){
        alert("Digite um Texto ou Link")
        return;
    }
    new QRCode(qrcode,{
        text:texto,
        width:200,
        height:200

    }

    )
    document.getElementById=("gerarQRCode").innerText=
        "Qr Code gerado!"

}

