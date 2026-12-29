plugins { id("org.jetbrains.kotlin.multiplatform") }

kotlin {
    // La JVM serve solo ai test, che leggono le registrazioni.
    jvm {
        testRuns.all {
            executionTask.configure {
                val takes = rootProject.layout.projectDirectory.dir("registrazioni")
                inputs.dir(takes).withPathSensitivity(PathSensitivity.RELATIVE)
                systemProperty("registrazioni", takes.asFile.path)
                testLogging.showStandardStreams = true
            }
        }
    }
    js {
        outputModuleName = "ascolto"
        browser()
        useEsModules()
        binaries.executable()
    }
    sourceSets { commonTest.dependencies { implementation(kotlin("test")) } }
}

/** Mette in docs/ascolto l'ascolto compilato, che GitHub Pages pubblica insieme alla pagina. */
tasks.register<Sync>("pubblica") {
    from(tasks.named("compileProductionExecutableKotlinJs")) { include("**/*.mjs") }
    into(rootProject.layout.projectDirectory.dir("docs/ascolto"))
}
