workspace "SeeQLancer" "A system for running SQLancer to test DBMSs and viewing its results" {

    !identifiers hierarchical

    model {
        # People
        user = person "User" "Requests new SQLancer tests and views results of all runs"

        # SeeQLancer System
        seeqlancer = softwareSystem "SeeQLancer" "Manages SQLancer runs to test DBMSs and stores results" {
            frontend = container "Frontend" "Initiates new SQLancer tests and displays results of all runs" "React + Next.js"
            server = container "Server" "Handles test requests, manages SQLancer execution, processes results, and serves data to frontend" "Spring + Hibernate" {
                controller = component "Controllers" "Handles HTTP requests from frontend for test initiation and results" "Spring MVC"
                service = component "Services" "Processes test requests, SQLancer results, and coordinates data storage" "Spring Services"
                repository = component "Repositories" "Manages database access for SQLancer results" "Spring Data + Hibernate"
            }
            database = container "Database" "Stores SQLancer run results and bug reports" "PostgreSQL"
        }

        # External Systems
        sqlancer = softwareSystem "SQLancer" "Tests DBMSs and reports bugs" "Java"

        # Context Diagram Relationships
        user -> seeqlancer "Requests tests and views all SQLancer run results"
        seeqlancer -> sqlancer "Spawns to test DBMSs"

        # Container Diagram Relationships
        user -> seeqlancer.frontend "Initiates tests and views results via browser"
        seeqlancer.frontend -> seeqlancer.server "Sends HTTP REST requests for test initiation and results"
        seeqlancer.server -> seeqlancer.database "Stores and retrieves results"
        seeqlancer.server -> sqlancer "Spawns process to test DBMSs"
        sqlancer -> seeqlancer.server "Reports bugs"

        # Component Diagram Relationships (inside Server)
        seeqlancer.frontend -> seeqlancer.server.controller "Sends HTTP requests for test initiation and results"
        seeqlancer.server.controller -> seeqlancer.server.service "Processes test and result requests"
        seeqlancer.server.service -> seeqlancer.server.repository "Stores or retrieves data"
        seeqlancer.server.repository -> seeqlancer.database "Manages results and bug data"
    }

    views {
        # Context Diagram
        systemContext seeqlancer "ContextDiagram" "High-level view of SeeQLancer system" {
            include *
            autoLayout lr
        }

        # Container Diagram
        container seeqlancer "ContainerDiagram" "Breakdown of SeeQLancer system" {
            include *
            autoLayout lr
        }

        # Component Diagram for Server
        component seeqlancer.server "ServerComponentDiagram" "Internal structure of the Server" {
            include *
            autoLayout lr
        }

        # Styling (Navy blue and blue shades)
        styles {
            element "Person" {
                shape Person
                background #001F3F
                color #FFFFFF
            }
            element "Software System" {
                background #004080
                color #FFFFFF
            }
            element "Container" {
                background #0066CC
                color #FFFFFF
            }
            element "Component" {
                background #99CCFF
                color #000000
            }
            element "Database" {
                shape Cylinder
                background #0066CC
                color #FFFFFF
            }
        }
    }
}
