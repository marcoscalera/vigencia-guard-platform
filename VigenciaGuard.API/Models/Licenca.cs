namespace VigenciaGuard.API.Models
{
    public class Licenca
    {
        public int Id { get; set; }
        public string Nome { get; set; } = string.Empty;
        public DateTime DataVencimento { get; set; }

        public bool EstaValida()
        {
            return DataVencimento.Date >= DateTime.Now.Date;
        }
    }
}