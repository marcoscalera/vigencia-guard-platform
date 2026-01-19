using Xunit; 
using VigenciaGuard.API.Models;

namespace VigenciaGuard.Tests
{
    public class LicencaTeste
    {
        [Fact]
        public void Deve_Retornar_Erro_Quando_Licenca_Estiver_Vencida()
        {
            // 1 arrange
            var licenca = new Licenca();
            licenca.Nome = "Licença Cetesb Antiga";
            licenca.DataVencimento = DateTime.Now.AddDays(-1); 

            // 2 act
            var resultado = licenca.EstaValida();

            // 3 assert
            Assert.False(resultado, "A licença deveria ser considerada inválida, mas passou.");
        }

        [Fact]
        public void Deve_Retornar_Sucesso_Quando_Licenca_Estiver_No_Prazo()
        {
            // 1 arrange
            var licenca = new Licenca();
            licenca.Nome = "Licença Nova";
            licenca.DataVencimento = DateTime.Now.AddDays(1);

            // 2 act
            var resultado = licenca.EstaValida();

            // 3 assert
            Assert.True(resultado, "A licença deveria ser válida.");
        }
    }
}