-- Seeds de categorias padrão para a company do usuário logado (execute no contexto do usuário)
insert into categories (company_id, name, type)
select p.company_id, x.name, x.type
from profiles p
cross join (values
  ('Vendas','income'),
  ('Serviços','income'),
  ('Outras Receitas','income'),
  ('Custos Operacionais','expense'),
  ('Despesas Administrativas','expense'),
  ('Impostos','expense')
) as x(name, type)
where p.id = auth.uid();
