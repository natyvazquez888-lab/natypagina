using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using MySql.Data.MySqlClient;

namespace natypagina.Pages
{
    public class IndexModel : PageModel
    {
        [BindProperty] public string? nombre { get; set; }
        [BindProperty] public string? apellido { get; set; }
        [BindProperty] public string? direccion { get; set; }

        public string mensaje = "";

        public void OnPost()
        {
            string connectionString = "server=localhost;port=3306;database=prueba;user=root;password=2512";

            try
            {
                using (MySqlConnection conn = new MySqlConnection(connectionString))
                {
                    conn.Open();

                    string query = @"INSERT INTO persona (nombre, apellido, direccion)
                                     VALUES (@nombre, @apellido, @direccion)";

                    using (MySqlCommand cmd = new MySqlCommand(query, conn))
                    {
                        cmd.Parameters.AddWithValue("@nombre", nombre);
                        cmd.Parameters.AddWithValue("@apellido", apellido);
                        cmd.Parameters.AddWithValue("@direccion", direccion);

                        cmd.ExecuteNonQuery();
                        mensaje = "Registro exitoso";

                        // ✅ Limpiar campos después del registro
                        nombre = "";
                        apellido = "";
                        direccion = "";
                    }
                }
            }
            catch (Exception ex)
            {
                mensaje = "Error al registrar: " + ex.Message;
            }
        }
    }
}
