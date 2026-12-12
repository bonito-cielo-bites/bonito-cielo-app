# Dependencias entre unidades

Esta vista describe solo la topología. El orden de construcción lo decide Delivery Planning.

## Grafo de dependencias

```mermaid
graph TD
  U2[u2-ci-pipeline] --> U1[u1-amplify-hosting]
  U3[u3-docker]
```

Texto: U2 depende de U1. U3 no depende de ninguna unidad ni de ella depende ninguna otra.

## Puntos de integración

- U2 ejecuta el código de Terraform que entrega U1 y usa el bucket de estado que crea el paso de arranque de U1.
- U3 no tiene punto de integración con las otras unidades en este MVP, porque Amplify no usa la imagen. [Q3]

## Oportunidades de desarrollo en paralelo

- U3 puede construirse en paralelo con U1 y con U2. [Q3]
- U1 es la unidad inicial: puede correr sin las demás y ejercita el recorrido completo (construir, aplicar y cargar la URL). U2 se agrega encima cuando U1 ya funciona.

```yaml
units:
  - name: u1-amplify-hosting
    kind: packaging
    depends_on: []
  - name: u2-ci-pipeline
    kind: packaging
    depends_on: [u1-amplify-hosting]
  - name: u3-docker
    kind: service
    depends_on: []
```
