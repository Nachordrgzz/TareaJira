pipeline {
  agent any

  triggers {
    pollSCM('H/2 * * * *')
  }

  stages {
    stage('Instalar dependencias') {
      steps {
        bat 'npm ci'
      }
    }

    stage('Lint') {
      steps {
        bat 'npm run lint'
      }
    }

    stage('Tests') {
      steps {
        bat 'npm test'
      }
    }

    stage('Build') {
      steps {
        bat 'npm run build'
      }
    }

    stage('Deploy Firebase') {
      when {
        branch 'main'
      }
      steps {
        bat 'npx firebase-tools deploy --only hosting --token %FIREBASE_TOKEN%'
      }
    }
  }
}
