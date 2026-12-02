using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    public class BuggyController : BaseApiController
    {
        [HttpGet("auth")]
        public IActionResult getAuth()
        {
            return Unauthorized();
        }

        [HttpGet("not-found")]
        public IActionResult nonFound()
        {
            return NotFound();
        }

        [HttpGet("server-error")]
        public IActionResult GetServerError()
        {
            throw new Exception("This is a server error");
        }

        [HttpGet("bad-request")]
        public IActionResult GetBadRequst()
        {
            return BadRequest("This is a bad request");
        }

        
    }
}
