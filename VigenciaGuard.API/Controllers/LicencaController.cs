using Microsoft.AspNetCore.Mvc;
using VigenciaGuard.API.Models;

namespace VigenciaGuard.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LicencaController : ControllerBase
    {
        [HttpPost("validar")]
        public IActionResult ValidarLicenca([FromBody] Licenca licenca)
        {
            if (licenca.EstaValida())
            {
                return Ok(new { mensagem = "Licença Válida! Pode prosseguir.", status = "APROVADO" });
            }
            else
            {
                return BadRequest(new { mensagem = "Licença Vencida! Operação bloqueada.", status = "REJEITADO" });
            }
        }
    }
}