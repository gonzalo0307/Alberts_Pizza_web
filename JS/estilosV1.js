// Codigo JavaScript

const ScriptUrl = 'https://script.google.com/macros/s/AKfycbzNEInse7vH8n626mDnqWTAW5j_tETf7_CUzQ213okYzo-L1BtK4whpkZ5UvRwbLSuUzw/exec';

const DatosProductos = {
    'Pepperoni': { nombre: "Pepperoni Premium", precioBase: 25, img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800" },
    'Hawaiana': { nombre: "Hawaiana Real", precioBase: 28, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800" },
    'Margarita': { nombre: "Margarita DOC", precioBase: 24, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800" },
    'Bbq': { nombre: "Pollo BBQ", precioBase: 30, img: "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?q=80&w=800" },
    'Carnivora': { nombre: "Carnivora Total", precioBase: 35, img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=800" },
    'Vegetariana': { nombre: "Huerto Fresco", precioBase: 26, img: "https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?q=80&w=800" },
    'Quesos': { nombre: "Cuatro Quesos", precioBase: 32, img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=800" },
    'Americana': { nombre: "Americana", precioBase: 24, img: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=800" },
    'Picante': { nombre: "Hot Spicy", precioBase: 29, img: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=800" }
};

let CarritoCompras = [];
let ProductoActual = null;
let CantidadActual = 1;
let PrecioTotalActual = 0;

function AbrirModal(IdProducto) {
    const Datos = DatosProductos[IdProducto];
    if(!Datos) return;

    ProductoActual = { ...Datos, id: IdProducto };
    CantidadActual = 1;

    document.getElementById('TituloModal').innerText = Datos.nombre;
    document.getElementById('ImagenModal').src = Datos.img;
    document.getElementById('CantidadNumero').innerText = 1;
    
    document.getElementById('FormularioPersonalizacion').reset();
    
    CalcularTotalModal();
    document.getElementById('ModalProducto').style.display = 'flex';
}

function CerrarModal() {
    document.getElementById('ModalProducto').style.display = 'none';
}

function CalcularTotalModal() {
    if(!ProductoActual) return;

    let Total = ProductoActual.precioBase;

    const Tamano = document.querySelector('input[name="Tamano"]:checked');
    if (Tamano) Total += parseFloat(Tamano.getAttribute('data-precio'));

    const Extras = document.querySelectorAll('input[type="checkbox"]:checked');
    Extras.forEach(Chk => {
        Total += parseFloat(Chk.getAttribute('data-precio'));
    });

    Total = Total * CantidadActual;
    PrecioTotalActual = Total;

    document.getElementById('PrecioTotalModal').innerText = `S/ ${Total.toFixed(2)}`;
}

document.getElementById('FormularioPersonalizacion').addEventListener('change', CalcularTotalModal);

function CambiarCantidad(N) {
    if (CantidadActual + N > 0) {
        CantidadActual += N;
        document.getElementById('CantidadNumero').innerText = CantidadActual;
        CalcularTotalModal();
    }
}

function AgregarAlCarrito() {
    const Tamano = document.querySelector('input[name="Tamano"]:checked').value;
    const Masa = document.getElementById('SelectMasa').value;
    const BebidaRegalo = document.querySelector('input[name="BebidaRegalo"]:checked').value;
    
    let ExtrasNombres = [];
    document.querySelectorAll('input[type="checkbox"]:checked').forEach(E => {
        ExtrasNombres.push(E.value);
    });

    CarritoCompras.push({
        producto: ProductoActual.nombre,
        tamano: Tamano,
        masa: Masa,
        bebidaRegalo: BebidaRegalo,
        extras: ExtrasNombres,
        cantidad: CantidadActual,
        precioTotal: PrecioTotalActual
    });

    ActualizarInterfazCarrito();
    CerrarModal();
    AlternarCarrito();
}

function AlternarCarrito() {
    document.getElementById('BarraLateral').classList.toggle('Activo');
}

function ActualizarInterfazCarrito() {
    const Lista = document.getElementById('ListaItems');
    const Contador = document.getElementById('ContadorCarrito');
    const TotalDisplay = document.getElementById('CarritoTotal');
    
    Lista.innerHTML = '';
    let TotalGlobal = 0;

    if(CarritoCompras.length === 0) {
        Lista.innerHTML = '<p class="CarritoVacio">Carrito vacio.</p>';
    } else {
        CarritoCompras.forEach((Item, I) => {
            TotalGlobal += Item.precioTotal;
            const Div = document.createElement('div');
            Div.style.borderBottom = "1px solid #eee";
            Div.style.padding = "10px 0";
            Div.innerHTML = `
                <div style="display:flex; justify-content:space-between;">
                    <strong>${Item.producto} (x${Item.cantidad})</strong>
                    <span>S/ ${Item.precioTotal.toFixed(2)}</span>
                </div>
                <small>${Item.tamano} | ${Item.masa}</small><br>
                <small style="color:green; font-weight:bold;">Regalo: ${Item.bebidaRegalo}</small><br>
                <small style="color:#666">+ ${Item.extras.join(', ') || 'Sin extras'}</small>
                <br>
                <a href="#" onclick="EliminarItem(${I})" style="color:red; font-size:12px;">Eliminar</a>
            `;
            Lista.appendChild(Div);
        });
    }

    Contador.innerText = CarritoCompras.length;
    TotalDisplay.innerText = `S/ ${TotalGlobal.toFixed(2)}`;
}

function EliminarItem(I) {
    CarritoCompras.splice(I, 1);
    ActualizarInterfazCarrito();
}

function CargarHorarios() {
    const Select = document.getElementById('HoraEntrega');
    Select.innerHTML = '';
    for(let I=10; I<22; I++) {
        const HoraInicio = (I > 12 ? (I-12) + " PM" : I + " AM");
        const HoraFin = ((I+1) > 12 ? ((I+1)-12) + " PM" : (I+1) + " AM");
        
        const Opcion = document.createElement('option');
        Opcion.value = `${HoraInicio} - ${HoraFin}`;
        Opcion.text = `${HoraInicio} - ${HoraFin}`;
        Select.appendChild(Opcion);
    }
}


const FechaInput = document.getElementById('FechaEntrega');


const FechaManana = new Date();

FechaManana.setDate(FechaManana.getDate() + 1);


const Minimo = FechaManana.toISOString().split('T')[0];
FechaInput.setAttribute('min', Minimo);

FechaInput.addEventListener('input', function(E) {
    const Dia = new Date(this.value).getUTCDay();
    if(Dia === 0) { 
        alert("Lo sentimos, no atendemos los domingos.");
        this.value = ''; 
    }
});

function IrAlCheckout() {
    if(CarritoCompras.length === 0) return alert("Carrito vacio");
    AlternarCarrito();
    CargarHorarios();
    document.getElementById('SeccionCheckout').style.display = 'flex';
}

function CerrarCheckout() {
    document.getElementById('SeccionCheckout').style.display = 'none';
}

function AbrirTerminos(E) {
    E.preventDefault();
    document.getElementById('ModalTerminos').style.display = 'flex';
}

function CerrarTerminos() {
    document.getElementById('ModalTerminos').style.display = 'none';
}

// === LÓGICA DE ENVÍO ===
document.getElementById('FormularioFinal').addEventListener('submit', (E) => {
    E.preventDefault();
    

    const Dni = document.getElementById('DniCliente').value;
    if(Dni.length !== 8) {
        alert("Por favor ingrese un DNI valido de 8 digitos.");
        return;
    }


    const Telefono = document.querySelector('input[placeholder="Telefono"]').value;
    if(Telefono.length !== 9 || Telefono.charAt(0) !== '9') {
        alert("Por favor ingrese un numero de celular valido Ej '9## ### ###'.");
        return;
    }

    let PedidoResumen = "";
    let TotalPagar = 0;
    
    CarritoCompras.forEach(Item => {
        PedidoResumen += `• ${Item.cantidad}x ${Item.producto} (${Item.tamano}, ${Item.masa}) - Extras: ${Item.extras.join(', ')} | `;
        TotalPagar += Item.precioTotal;
    });

    let FormDataEnvio = new FormData();
    

    FormDataEnvio.append('Nombre Completo', document.querySelector('input[placeholder="Nombre completo"]').value);
    FormDataEnvio.append('DNI', Dni);
    FormDataEnvio.append('Correo electronico', document.querySelector('input[placeholder="Correo Electronico"]').value);
    FormDataEnvio.append('Telefono', Telefono);
    FormDataEnvio.append('Direccion', document.querySelector('input[placeholder="Direccion exacta"]').value);
    FormDataEnvio.append('Fecha Entrega', document.getElementById('FechaEntrega').value);
    FormDataEnvio.append('Hora Entrega', document.getElementById('HoraEntrega').value);
    FormDataEnvio.append('Detalle Pedido', PedidoResumen);
    FormDataEnvio.append('Total a Pagar', "S/ " + TotalPagar.toFixed(2));

    const BotonEnviar = document.querySelector('.BotonConfirmar');
    const TextoOriginal = BotonEnviar.innerText;
    BotonEnviar.innerText = "Enviando pedido...";
    BotonEnviar.disabled = true;

    fetch(ScriptUrl, { method: 'POST', body: FormDataEnvio })
        .then(Response => {
            if (Response.ok) {
                alert("Pedido Agendado! Gracias por su preferencia");
                document.getElementById('FormularioFinal').reset();
                CerrarCheckout();
                CarritoCompras = [];
                ActualizarInterfazCarrito();
            } else {
                throw new Error('Error en la respuesta del servidor');
            }
        })
        .catch(Error => {
            alert("Hubo un error al guardar. Verifica tu conexión.");
            console.error('Error!', Error.message);
        })
        .finally(() => {
            BotonEnviar.innerText = TextoOriginal;
            BotonEnviar.disabled = false;
        });
});