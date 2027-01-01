# Pako Backend

API responsável pelas regras de negócio, persistência de dados e comunicação entre os canais do Pako.

## Tecnologias iniciais

- Python 3.14
- FastAPI
- Uvicorn

## Arquitetura

O backend utiliza uma arquitetura de monólito modular, na qual uma única aplicação concentra os módulos de negócio, organizados por responsabilidade.

Os módulos serão adicionados progressivamente, conforme o desenvolvimento das funcionalidades.

## Estrutura inicial

- `app/`: pacote principal da aplicação.
- `app/main.py`: ponto de entrada da API.
- `requirements.txt`: dependências e suas versões.
- `.gitignore`: arquivos excluídos do versionamento.

## Execução local

Criar o ambiente virtual:

```bash
python3 -m venv .venv
```

Ativar o ambiente virtual (Bash/Zsh):

```bash
source .venv/bin/activate
```

Instalar as dependências:

```bash
python -m pip install -r requirements.txt
```

Executar a aplicação:

```bash
python -m uvicorn app.main:app --reload
```

## Endereços locais

- API: http://localhost:8000
- Swagger: http://localhost:8000/docs
- Verificação de funcionamento: http://localhost:8000/health
