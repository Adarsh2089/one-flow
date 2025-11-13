import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useAuth } from './AuthContext.jsx';
import {
  projectsService,
  tasksService,
  usersService,
  productsService,
  partnersService,
  salesOrdersService,
  purchaseOrdersService,
  invoicesService,
  vendorBillsService,
  expensesService,
  timeEntriesService
} from '../services/firestore';

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [partners, setPartners] = useState([]);
  const [salesOrders, setSalesOrders] = useState([]);
  const [purchaseOrders, setPurchaseOrders] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [vendorBills, setVendorBills] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const computeProgress = useCallback((projectsList, tasksList) => {
    return projectsList.map(p => {
      const pts = tasksList.filter(t => t.projectId === p.id);
      if (!pts.length) return p.status === 'Completed' ? { ...p, progress: 100 } : { ...p, progress: p.progress || 0 };
      const done = pts.filter(t => t.status === 'Done').length;
      const computed = Math.round((done / pts.length) * 100);
      return { ...p, progress: p.status === 'Completed' ? 100 : computed };
    });
  }, []);

  const refresh = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const [usersData, projectsData, tasksData, productsData, partnersData, 
             salesOrdersData, purchaseOrdersData, invoicesData, vendorBillsData, expensesData] = 
        await Promise.all([
          usersService.getAll(),
          projectsService.getAll(),
          tasksService.getAll(),
          productsService.getAll(),
          partnersService.getAll(),
          salesOrdersService.getAll(),
          purchaseOrdersService.getAll(),
          invoicesService.getAll(),
          vendorBillsService.getAll(),
          expensesService.getAll()
        ]);

      setUsers(usersData);
      setTasks(tasksData);
      setProjects(computeProgress(projectsData, tasksData));
      setProducts(productsData);
      setPartners(partnersData);
      setSalesOrders(salesOrdersData);
      setPurchaseOrders(purchaseOrdersData);
      setInvoices(invoicesData);
      setVendorBills(vendorBillsData);
      setExpenses(expensesData);
    } catch (e) {
      console.error('Error fetching data:', e);
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [user, computeProgress]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Helper functions
  const getProjectById = (id) => projects.find(p => p.id === id);
  const getTasksByProjectId = (projectId) => tasks.filter(t => t.projectId === projectId);
  const getPartnerName = (id) => partners.find(p => p.id === id)?.name || '';
  const getPartnerByRole = (role) => partners.filter(p => p.role === role);

  // CRUD operations for Projects
  const upsertProject = async (project) => {
    try {
      if (project.id) {
        const updated = await projectsService.update(project.id, project);
        setProjects(prev => computeProgress(prev.map(p => p.id === updated.id ? { ...p, ...updated } : p), tasks));
      } else {
        const created = await projectsService.create({ ...project, manager_id: user?.id });
        setProjects(prev => computeProgress([...prev, created], tasks));
      }
    } catch (e) {
      console.error('Error upserting project:', e);
      throw e;
    }
  };

  const deleteProject = async (id) => {
    try {
      await projectsService.delete(id);
      setProjects(prev => prev.filter(p => p.id !== id));
      setTasks(prev => prev.filter(t => t.projectId !== id));
    } catch (e) {
      console.error('Error deleting project:', e);
      throw e;
    }
  };

  // CRUD operations for Tasks
  const upsertTask = async (task) => {
    try {
      if (task.id) {
        const updated = await tasksService.update(task.id, task);
        setTasks(prev => prev.map(t => t.id === updated.id ? { ...t, ...updated } : t));
        setProjects(prev => computeProgress(prev, tasks));
      } else {
        const created = await tasksService.create({ ...task, created_by: user?.id });
        setTasks(prev => [...prev, created]);
        setProjects(prev => computeProgress(prev, tasks));
      }
    } catch (e) {
      console.error('Error upserting task:', e);
      throw e;
    }
  };

  const deleteTask = async (id) => {
    try {
      await tasksService.delete(id);
      setTasks(prev => prev.filter(t => t.id !== id));
      setProjects(prev => computeProgress(prev, tasks));
    } catch (e) {
      console.error('Error deleting task:', e);
      throw e;
    }
  };

  // CRUD operations for Products
  const upsertProduct = async (product) => {
    try {
      if (product.id) {
        const updated = await productsService.update(product.id, product);
        setProducts(prev => prev.map(p => p.id === updated.id ? { ...p, ...updated } : p));
      } else {
        const created = await productsService.create(product);
        setProducts(prev => [...prev, created]);
      }
    } catch (e) {
      console.error('Error upserting product:', e);
      throw e;
    }
  };

  const deleteProduct = async (id) => {
    try {
      await productsService.delete(id);
      setProducts(prev => prev.filter(p => p.id !== id));
    } catch (e) {
      console.error('Error deleting product:', e);
      throw e;
    }
  };

  // CRUD operations for Partners
  const upsertPartner = async (partner) => {
    try {
      if (partner.id) {
        const updated = await partnersService.update(partner.id, partner);
        setPartners(prev => prev.map(p => p.id === updated.id ? { ...p, ...updated } : p));
      } else {
        const created = await partnersService.create(partner);
        setPartners(prev => [...prev, created]);
      }
    } catch (e) {
      console.error('Error upserting partner:', e);
      throw e;
    }
  };

  const deletePartner = async (id) => {
    try {
      await partnersService.delete(id);
      setPartners(prev => prev.filter(p => p.id !== id));
    } catch (e) {
      console.error('Error deleting partner:', e);
      throw e;
    }
  };

  // CRUD operations for Sales Orders
  const upsertSalesOrder = async (salesOrder) => {
    try {
      if (salesOrder.id) {
        const updated = await salesOrdersService.update(salesOrder.id, salesOrder);
        setSalesOrders(prev => prev.map(so => so.id === updated.id ? { ...so, ...updated } : so));
      } else {
        const created = await salesOrdersService.create(salesOrder);
        setSalesOrders(prev => [...prev, created]);
      }
    } catch (e) {
      console.error('Error upserting sales order:', e);
      throw e;
    }
  };

  const deleteSalesOrder = async (id) => {
    try {
      await salesOrdersService.delete(id);
      setSalesOrders(prev => prev.filter(so => so.id !== id));
    } catch (e) {
      console.error('Error deleting sales order:', e);
      throw e;
    }
  };

  // CRUD operations for Purchase Orders
  const upsertPurchaseOrder = async (purchaseOrder) => {
    try {
      if (purchaseOrder.id) {
        const updated = await purchaseOrdersService.update(purchaseOrder.id, purchaseOrder);
        setPurchaseOrders(prev => prev.map(po => po.id === updated.id ? { ...po, ...updated } : po));
      } else {
        const created = await purchaseOrdersService.create(purchaseOrder);
        setPurchaseOrders(prev => [...prev, created]);
      }
    } catch (e) {
      console.error('Error upserting purchase order:', e);
      throw e;
    }
  };

  const deletePurchaseOrder = async (id) => {
    try {
      await purchaseOrdersService.delete(id);
      setPurchaseOrders(prev => prev.filter(po => po.id !== id));
    } catch (e) {
      console.error('Error deleting purchase order:', e);
      throw e;
    }
  };

  // CRUD operations for Invoices
  const upsertInvoice = async (invoice) => {
    try {
      if (invoice.id) {
        const updated = await invoicesService.update(invoice.id, invoice);
        setInvoices(prev => prev.map(inv => inv.id === updated.id ? { ...inv, ...updated } : inv));
      } else {
        const created = await invoicesService.create(invoice);
        setInvoices(prev => [...prev, created]);
      }
    } catch (e) {
      console.error('Error upserting invoice:', e);
      throw e;
    }
  };

  const deleteInvoice = async (id) => {
    try {
      await invoicesService.delete(id);
      setInvoices(prev => prev.filter(inv => inv.id !== id));
    } catch (e) {
      console.error('Error deleting invoice:', e);
      throw e;
    }
  };

  // CRUD operations for Vendor Bills
  const upsertVendorBill = async (vendorBill) => {
    try {
      if (vendorBill.id) {
        const updated = await vendorBillsService.update(vendorBill.id, vendorBill);
        setVendorBills(prev => prev.map(vb => vb.id === updated.id ? { ...vb, ...updated } : vb));
      } else {
        const created = await vendorBillsService.create(vendorBill);
        setVendorBills(prev => [...prev, created]);
      }
    } catch (e) {
      console.error('Error upserting vendor bill:', e);
      throw e;
    }
  };

  const deleteVendorBill = async (id) => {
    try {
      await vendorBillsService.delete(id);
      setVendorBills(prev => prev.filter(vb => vb.id !== id));
    } catch (e) {
      console.error('Error deleting vendor bill:', e);
      throw e;
    }
  };

  // CRUD operations for Expenses
  const upsertExpense = async (expense) => {
    try {
      if (expense.id) {
        const updated = await expensesService.update(expense.id, expense);
        setExpenses(prev => prev.map(e => e.id === updated.id ? { ...e, ...updated } : e));
      } else {
        const created = await expensesService.create({ ...expense, user_id: user?.id });
        setExpenses(prev => [...prev, created]);
      }
    } catch (e) {
      console.error('Error upserting expense:', e);
      throw e;
    }
  };

  const deleteExpense = async (id) => {
    try {
      await expensesService.delete(id);
      setExpenses(prev => prev.filter(e => e.id !== id));
    } catch (e) {
      console.error('Error deleting expense:', e);
      throw e;
    }
  };

  const value = {
    projects,
    tasks,
    users,
    products,
    partners,
    salesOrders,
    purchaseOrders,
    invoices,
    vendorBills,
    expenses,
    loading,
    error,
    refresh,
    getProjectById,
    getTasksByProjectId,
    getPartnerName,
    getPartnerByRole,
    upsertProject,
    deleteProject,
    upsertTask,
    deleteTask,
    upsertProduct,
    deleteProduct,
    upsertPartner,
    deletePartner,
    upsertSalesOrder,
    deleteSalesOrder,
    upsertPurchaseOrder,
    deletePurchaseOrder,
    upsertInvoice,
    deleteInvoice,
    upsertVendorBill,
    deleteVendorBill,
    upsertExpense,
    deleteExpense
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => useContext(DataContext);
