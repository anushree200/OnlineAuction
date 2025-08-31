package routes

import (
	"auction-backend/controller"
	"github.com/gin-gonic/gin"
)

func SetupRoutes(r *gin.Engine) {
	auth := r.Group("/auth")
	{
		auth.POST("/signup", controller.Signup)
		auth.POST("/login", controller.Login)
	}

	r.GET("/protected", func(c *gin.Context) {
		c.JSON(200, gin.H{
			"data": "You are in protected route",
		})
	})
}
