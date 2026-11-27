export const globalService = (model) => {

  const getAll = () => {
    return model.findMany();
  };

  const getById = (id) => {
    return model.findUnique({
      where: { id: Number(id) }
    });
  };

  const create = (data) => {
    return model.create({ data });
  };

  const update = (id, data) => {
    return model.update({
      where: { id: Number(id) },
      data
    });
  };

  const Delete = (id) => {
    return model.delete({
      where: { id: Number(id) }
    });
  };

  return { getAll, getById, create, update, Delete };
};